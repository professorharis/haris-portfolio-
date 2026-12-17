"use client";

import { useEffect, useRef, useState } from "react";
import {
  ChevronLeft, ChevronRight, Minus, Plus, Download,
  Maximize2, Minimize2, X
} from "lucide-react";

// Document payload passed into the modal
export type ViewerDoc = {
  title: string;
  subtitle?: string;
  src: string;
  allowDownload: boolean;
};

type ZoomMode = "auto" | "fit" | "0.5" | "0.75" | "1" | "1.25" | "1.5" | "2";
const ZOOM_STEPS: ZoomMode[] = ["0.5", "0.75", "1", "1.25", "1.5", "2"];

// Minimal PDF.js type definitions
interface PdfJsPage {
  getViewport: (opts: { scale: number }) => { width: number; height: number };
  render: (opts: { canvasContext: CanvasRenderingContext2D; viewport: { width: number; height: number } }) => {
    promise: Promise<void>;
    cancel: () => void;
  };
}
interface PdfJsDocument {
  numPages: number;
  getPage: (num: number) => Promise<PdfJsPage>;
  destroy?: () => void;
}
interface PdfJsLib {
  GlobalWorkerOptions: { workerSrc: string };
  getDocument: (src: string) => { promise: Promise<PdfJsDocument> };
}

// Dynamically load PDF.js from CDN on demand
function loadPdfJs(): Promise<PdfJsLib> {
  const win = window as unknown as { pdfjsLib?: PdfJsLib };
  if (win.pdfjsLib) return Promise.resolve(win.pdfjsLib);
  return new Promise((resolve, reject) => {
    const existing = document.querySelector<HTMLScriptElement>('script[data-pdfjs="true"]');
    if (existing) {
      existing.addEventListener("load", () => (win.pdfjsLib ? resolve(win.pdfjsLib) : reject(new Error("PDF.js missing"))));
      existing.addEventListener("error", () => reject(new Error("Failed to load PDF.js")));
      return;
    }
    const script = document.createElement("script");
    script.src = "https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.min.js";
    script.async = true;
    script.dataset.pdfjs = "true";
    script.onload = () => {
      if (!win.pdfjsLib) return reject(new Error("PDF.js missing"));
      win.pdfjsLib.GlobalWorkerOptions.workerSrc = "https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js";
      resolve(win.pdfjsLib);
    };
    script.onerror = () => reject(new Error("Failed to load PDF.js"));
    document.head.appendChild(script);
  });
}

// Renders a single PDF page onto a high-DPI canvas
function PdfPageCanvas({
  pdfDoc,
  pageNum,
  scale,
  protectedView,
}: {
  pdfDoc: PdfJsDocument;
  pageNum: number;
  scale: number;
  protectedView: boolean;
}) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    let cancelled = false;
    let renderTask: { cancel: () => void; promise: Promise<void> } | null = null;

    async function renderPage() {
      try {
        const page = await pdfDoc.getPage(pageNum);
        if (cancelled) return;
        const dpr = Math.min(window.devicePixelRatio || 1, 2);
        const viewport = page.getViewport({ scale });
        const canvas = canvasRef.current;
        if (!canvas) return;
        const ctx = canvas.getContext("2d");
        if (!ctx) return;

        canvas.width = Math.floor(viewport.width * dpr);
        canvas.height = Math.floor(viewport.height * dpr);
        canvas.style.width = `${Math.floor(viewport.width)}px`;
        canvas.style.height = `${Math.floor(viewport.height)}px`;

        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        renderTask = page.render({ canvasContext: ctx, viewport });
        await renderTask.promise;
      } catch {
        // Ignore cancelled render tasks
      }
    }

    renderPage();
    return () => {
      cancelled = true;
      renderTask?.cancel();
    };
  }, [pdfDoc, pageNum, scale]);

  return (
    <canvas
      ref={canvasRef}
      onContextMenu={protectedView ? (e) => e.preventDefault() : undefined}
      className={`block bg-white shadow-[0_2px_10px_rgba(0,0,0,0.22)] ${protectedView ? "pointer-events-none select-none" : ""}`}
    />
  );
}

// Full-screen PDF Viewer Modal (supports downloadable Project PDFs & view-only Certificates)
export default function DocumentViewerModal({ doc, onClose }: { doc: ViewerDoc; onClose: () => void }) {
  const [pdfDoc, setPdfDoc] = useState<PdfJsDocument | null>(null);
  const [numPages, setNumPages] = useState(1);
  const [currentPage, setCurrentPage] = useState(1);
  const [pageInput, setPageInput] = useState("1");
  const [zoomMode, setZoomMode] = useState<ZoomMode>("auto");
  const [baseSize, setBaseSize] = useState<{ w: number; h: number }>({ w: 612, h: 792 });
  const [boxSize, setBoxSize] = useState<{ w: number; h: number }>({ w: 1200, h: 800 });
  const [loading, setLoading] = useState(true);
  const [pdfFailed, setPdfFailed] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(true);

  const scrollRef = useRef<HTMLDivElement | null>(null);
  const pageRefs = useRef<(HTMLDivElement | null)[]>([]);

  // Lock background page scroll while modal is open
  useEffect(() => {
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, []);

  // Keep page input synced with current page
  useEffect(() => {
    setPageInput(String(currentPage));
  }, [currentPage]);

  // Block Save (Ctrl+S) and Print (Ctrl+P) shortcuts on view-only documents
  useEffect(() => {
    if (doc.allowDownload) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && (e.key.toLowerCase() === "s" || e.key.toLowerCase() === "p")) {
        e.preventDefault();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [doc.allowDownload]);

  // Observe viewport size for Automatic Zoom and Page Fit calculations
  useEffect(() => {
    const el = scrollRef.current;
    if (!el) return;
    const update = () => setBoxSize({ w: el.clientWidth, h: el.clientHeight });
    update();
    const ro = new ResizeObserver(update);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  // Load PDF document
  useEffect(() => {
    let active = true;
    let loadedDoc: PdfJsDocument | null = null;
    setCurrentPage(1);
    setPageInput("1");
    setPdfDoc(null);
    setPdfFailed(false);
    setLoading(true);

    loadPdfJs()
      .then((lib) => lib.getDocument(doc.src).promise)
      .then(async (pdf) => {
        if (!active) {
          pdf.destroy?.();
          return;
        }
        loadedDoc = pdf;
        const p1 = await pdf.getPage(1);
        if (!active) return;
        const vp = p1.getViewport({ scale: 1 });
        setBaseSize({ w: vp.width, h: vp.height });
        setNumPages(pdf.numPages);
        setPdfDoc(pdf);
        setLoading(false);
      })
      .catch(() => {
        if (!active) return;
        setPdfFailed(true);
        setLoading(false);
      });

    return () => {
      active = false;
      loadedDoc?.destroy?.();
    };
  }, [doc.src]);

  const computeScale = () => {
    const isMobile = boxSize.w < 640;
    if (zoomMode === "auto") {
      if (isMobile) return Math.min(1.45, Math.max(0.1, (boxSize.w - 16) / baseSize.w));
      return Math.min(1.45, Math.max(0.45, (boxSize.w - 64) / baseSize.w));
    }
    if (zoomMode === "fit") {
      if (isMobile) return Math.max(0.1, Math.min((boxSize.w - 16) / baseSize.w, (boxSize.h - 16) / baseSize.h));
      return Math.max(0.35, Math.min((boxSize.w - 48) / baseSize.w, (boxSize.h - 40) / baseSize.h));
    }
    return parseFloat(zoomMode);
  };

  const scale = computeScale();

  const goToPage = (target: number) => {
    const clamped = Math.max(1, Math.min(numPages, target));
    setCurrentPage(clamped);
    pageRefs.current[clamped - 1]?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const handleScroll = () => {
    const container = scrollRef.current;
    if (!container || numPages <= 1) return;
    const mid = container.scrollTop + container.clientHeight * 0.35;
    let best = 1;
    let minDist = Infinity;
    pageRefs.current.forEach((el, idx) => {
      if (!el) return;
      const dist = Math.abs(el.offsetTop - mid);
      if (dist < minDist) {
        minDist = dist;
        best = idx + 1;
      }
    });
    if (best !== currentPage) setCurrentPage(best);
  };

  const stepZoom = (dir: -1 | 1) => {
    if (dir > 0) {
      const next = ZOOM_STEPS.find((z) => parseFloat(z) > scale + 0.05) ?? "2";
      setZoomMode(next);
    } else {
      const prev = [...ZOOM_STEPS].reverse().find((z) => parseFloat(z) < scale - 0.05) ?? "0.5";
      setZoomMode(prev);
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={doc.title}
      className={`fixed inset-0 z-[80] flex items-center justify-center bg-black/75 p-0 ${isFullscreen ? "" : "sm:p-5"}`}
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        onContextMenu={!doc.allowDownload ? (e) => e.preventDefault() : undefined}
        onDragStart={!doc.allowDownload ? (e) => e.preventDefault() : undefined}
        className={`flex h-[100dvh] w-full flex-col overflow-hidden rounded-none bg-slate-200 shadow-2xl ${
          isFullscreen ? "sm:h-screen sm:w-screen" : "sm:h-[92vh] sm:max-w-6xl sm:rounded-md"
        } ${!doc.allowDownload ? "select-none [-webkit-touch-callout:none]" : ""}`}
      >
        {/* Header */}
        <div className="flex flex-wrap items-center gap-x-3 gap-y-2 border-b border-slate-200/80 bg-white shadow-[0_1px_3px_rgba(15,23,42,0.04)] pb-2 pl-[max(0.75rem,env(safe-area-inset-left))] pr-[max(0.75rem,env(safe-area-inset-right))] pt-[max(0.5rem,env(safe-area-inset-top))] text-slate-700">
          {/* Title */}
          <div className="order-1 flex min-w-0 flex-1 basis-0 items-center gap-2.5">
            <svg aria-hidden="true" viewBox="0 0 36 42" className="hidden h-10 w-auto shrink-0 min-[400px]:block">
              <path d="M6 1h17l12 12v23a5 5 0 0 1-5 5H6a5 5 0 0 1-5-5V6a5 5 0 0 1 5-5Z" fill="#fff" stroke="#e2e8f0" strokeWidth="1.5" />
              <path d="M23 1v8a4 4 0 0 0 4 4h8" fill="#f8fafc" stroke="#e2e8f0" strokeWidth="1.5" strokeLinejoin="round" />
              <rect x="6" y="22" width="24" height="13" rx="3.5" fill="#e8434a" />
              <text x="18" y="31.6" textAnchor="middle" fontSize="8.5" fontWeight="700" letterSpacing="0.6" fill="#fff" fontFamily="ui-sans-serif, system-ui, sans-serif">PDF</text>
            </svg>
            <div className="min-w-0">
              <h2 className="truncate text-sm font-semibold tracking-tight text-slate-900">{doc.title}</h2>
              <p className="truncate text-[11px] text-slate-500">
                {doc.subtitle}
              </p>
            </div>
          </div>

          {/* Page + Zoom controls: second row below lg */}
          <div className="order-3 flex w-full items-center justify-center gap-2 lg:order-2 lg:w-auto">
            <div className="flex items-center rounded-full border border-slate-200 bg-slate-50 p-0.5">
              <button type="button" onClick={() => goToPage(currentPage - 1)} disabled={currentPage <= 1} aria-label="Previous page" className="flex h-9 w-8 cursor-pointer items-center justify-center rounded-full hover:bg-slate-200/70 disabled:cursor-not-allowed disabled:opacity-35 sm:w-9">
                <ChevronLeft size={17} />
              </button>
              <input
                type="text"
                inputMode="numeric"
                aria-label="Current page"
                value={pageInput}
                onChange={(e) => setPageInput(e.target.value.replace(/\D/g, ""))}
                onKeyDown={(e) => {
                  if (e.key === "Enter") {
                    const n = parseInt(pageInput, 10);
                    if (!Number.isNaN(n)) goToPage(n);
                  }
                }}
                onBlur={() => {
                  const n = parseInt(pageInput, 10);
                  if (!Number.isNaN(n)) goToPage(n);
                  else setPageInput(String(currentPage));
                }}
                className="h-8 w-8 rounded-full border border-slate-200 bg-white text-center text-base font-semibold text-slate-900 shadow-sm outline-none focus:ring-2 focus:ring-[#e8434a] sm:text-xs"
              />
              <span className="whitespace-nowrap pl-1.5 text-xs text-slate-500">/ {numPages}</span>
              <button type="button" onClick={() => goToPage(currentPage + 1)} disabled={currentPage >= numPages} aria-label="Next page" className="flex h-9 w-8 cursor-pointer items-center justify-center rounded-full hover:bg-slate-200/70 disabled:cursor-not-allowed disabled:opacity-35 sm:w-9">
                <ChevronRight size={17} />
              </button>
            </div>

            <div className="flex min-w-0 items-center rounded-full border border-slate-200 bg-slate-50 p-0.5">
              <button type="button" onClick={() => stepZoom(-1)} aria-label="Zoom out" className="flex h-9 w-8 shrink-0 cursor-pointer items-center justify-center rounded-full hover:bg-slate-200/70 sm:w-9">
                <Minus size={16} />
              </button>
              <select
                aria-label="Zoom level"
                value={zoomMode}
                onChange={(e) => setZoomMode(e.target.value as ZoomMode)}
                className="h-8 w-[5.5rem] min-w-0 cursor-pointer text-ellipsis rounded-full bg-transparent px-1 text-center text-base font-medium outline-none [&>option]:bg-white [&>option]:text-slate-800 sm:w-28 sm:text-xs"
              >
                <option value="auto">Auto</option>
                <option value="fit">Fit page</option>
                <option value="0.5">50%</option>
                <option value="0.75">75%</option>
                <option value="1">100%</option>
                <option value="1.25">125%</option>
                <option value="1.5">150%</option>
                <option value="2">200%</option>
              </select>
              <button type="button" onClick={() => stepZoom(1)} aria-label="Zoom in" className="flex h-9 w-8 shrink-0 cursor-pointer items-center justify-center rounded-full hover:bg-slate-200/70 sm:w-9">
                <Plus size={16} />
              </button>
            </div>
          </div>

          {/* Actions */}
          <div className="order-2 flex shrink-0 items-center justify-end gap-2 lg:order-3 lg:flex-1 lg:basis-0">
            {doc.allowDownload && (
              <a href={doc.src} download aria-label="Download" className="inline-flex h-10 w-10 items-center justify-center gap-2 rounded-full bg-[#e8434a] text-xs font-semibold text-white shadow-sm transition hover:bg-[#c9333a] sm:w-auto sm:px-4">
                <Download size={16} />
                <span className="hidden sm:inline">Download</span>
              </a>
            )}
            <button type="button" onClick={() => setIsFullscreen((f) => !f)} aria-label={isFullscreen ? "Exit fullscreen" : "Fullscreen"} className="hidden h-10 w-10 cursor-pointer items-center justify-center rounded-full text-slate-600 transition hover:bg-slate-100 sm:flex">
              {isFullscreen ? <Minimize2 size={16} /> : <Maximize2 size={16} />}
            </button>
            <button type="button" onClick={onClose} aria-label="Close viewer" className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full text-slate-600 transition hover:bg-red-50 hover:text-[#e8434a]">
              <X size={18} />
            </button>
          </div>
        </div>

        {/* Document Canvas Viewport */}
        <div ref={scrollRef} onScroll={handleScroll} className="relative flex-1 overflow-auto overscroll-contain bg-slate-200 px-2 pb-[max(0.5rem,env(safe-area-inset-bottom))] pt-2 sm:px-6 sm:py-6">
          {loading ? (
            <div className="flex h-full items-center justify-center">
              <div className="rounded bg-white/95 px-5 py-3 text-sm font-medium text-slate-700 shadow">Loading PDF...</div>
            </div>
          ) : pdfDoc ? (
            <div className="flex min-w-fit flex-col items-center gap-2 sm:gap-4">
              {Array.from({ length: numPages }, (_, i) => (
                <div key={i + 1} ref={(el) => { pageRefs.current[i] = el; }}>
                  <PdfPageCanvas pdfDoc={pdfDoc} pageNum={i + 1} scale={scale} protectedView={!doc.allowDownload} />
                </div>
              ))}
            </div>
          ) : pdfFailed ? (
            <iframe
              src={doc.allowDownload ? doc.src : `${doc.src}#toolbar=0&navpanes=0`}
              title={doc.title}
              className="mx-auto h-full w-full max-w-4xl bg-white shadow-[0_2px_10px_rgba(0,0,0,0.22)]"
            />
          ) : null}
        </div>
      </div>
    </div>
  );
}