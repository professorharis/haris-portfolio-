"use client";

import { useEffect, useRef, useState } from "react";
import {
  ChevronLeft, ChevronRight, Minus, Plus, Download,
  Maximize2, Minimize2, X, Lock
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
        className={`flex h-[100dvh] w-full flex-col overflow-hidden rounded-none bg-[#c7c7c7] shadow-2xl ${
          isFullscreen ? "sm:h-screen sm:w-screen" : "sm:h-[92vh] sm:max-w-6xl sm:rounded-md"
        } ${!doc.allowDownload ? "select-none [-webkit-touch-callout:none]" : ""}`}
      >
        {/* Top PDF Viewer Toolbar */}
        <div className="flex flex-wrap items-center justify-between gap-x-2 gap-y-1 border-b border-[#cfcfd4] bg-[#f9f9fb] pb-1.5 pl-[max(0.5rem,env(safe-area-inset-left))] pr-[max(0.5rem,env(safe-area-inset-right))] pt-[max(0.375rem,env(safe-area-inset-top))] text-slate-800 sm:gap-2 sm:px-4 sm:py-1.5">
          {/* Page Navigation Controls */}
          <div className="order-1 flex items-center gap-0.5 text-xs sm:order-none sm:gap-1.5 sm:text-sm">
            <button
              type="button"
              onClick={() => goToPage(currentPage - 1)}
              disabled={currentPage <= 1}
              aria-label="Previous page"
              className="flex h-10 w-10 cursor-pointer items-center justify-center rounded text-slate-700 hover:bg-slate-200 disabled:cursor-not-allowed disabled:opacity-40 sm:block sm:h-auto sm:w-auto sm:p-1"
            >
              <ChevronLeft size={16} />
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
              className="h-9 w-10 rounded border border-[#b8b8be] bg-white px-1 text-center text-base font-medium text-slate-800 outline-none focus:border-[#0a84ff] sm:h-7 sm:px-1.5 sm:text-xs"
            />
            <span className="whitespace-nowrap px-1 text-xs text-slate-600 sm:text-sm">of {numPages}</span>
            <button
              type="button"
              onClick={() => goToPage(currentPage + 1)}
              disabled={currentPage >= numPages}
              aria-label="Next page"
              className="flex h-10 w-10 cursor-pointer items-center justify-center rounded text-slate-700 hover:bg-slate-200 disabled:cursor-not-allowed disabled:opacity-40 sm:block sm:h-auto sm:w-auto sm:p-1"
            >
              <ChevronRight size={16} />
            </button>
          </div>

          {/* Zoom Controls: second row on mobile */}
          <div className="order-3 flex w-full items-center justify-center gap-2 border-t border-[#e4e4e8] pt-1 sm:order-none sm:w-auto sm:border-t-0 sm:pt-0">
            <button type="button" onClick={() => stepZoom(-1)} aria-label="Zoom out" className="flex h-10 w-11 cursor-pointer items-center justify-center rounded text-slate-700 hover:bg-slate-200 sm:block sm:h-auto sm:w-auto sm:p-1">
              <Minus size={16} />
            </button>
            <select
              aria-label="Zoom level"
              value={zoomMode}
              onChange={(e) => setZoomMode(e.target.value as ZoomMode)}
              className="h-9 min-w-0 max-w-[13rem] flex-1 cursor-pointer rounded border border-[#c6c6cc] bg-[#e9e9ed] px-2 text-base font-medium text-slate-800 outline-none hover:bg-[#dfdfe5] sm:h-7 sm:max-w-none sm:flex-none sm:px-3 sm:text-xs"
            >
              <option value="auto">Automatic Zoom</option>
              <option value="fit">Page Fit</option>
              <option value="0.5">50%</option>
              <option value="0.75">75%</option>
              <option value="1">100%</option>
              <option value="1.25">125%</option>
              <option value="1.5">150%</option>
              <option value="2">200%</option>
            </select>
            <button type="button" onClick={() => stepZoom(1)} aria-label="Zoom in" className="flex h-10 w-11 cursor-pointer items-center justify-center rounded text-slate-700 hover:bg-slate-200 sm:block sm:h-auto sm:w-auto sm:p-1">
              <Plus size={16} />
            </button>
          </div>

          {/* Right Actions: Download (if allowed) / View-Only Badge + Fullscreen + Close */}
          <div className="order-2 flex items-center gap-1 sm:order-none sm:gap-2">
            {doc.allowDownload ? (
              <a
                href={doc.src}
                download
                aria-label="Download"
                className="inline-flex h-10 w-10 items-center justify-center gap-1.5 rounded text-xs font-medium text-slate-800 hover:bg-slate-200 sm:h-auto sm:w-auto sm:px-2.5 sm:py-1 sm:text-sm"
              >
                <Download size={15} />
                <span className="hidden sm:inline">Download</span>
              </a>
            ) : (
              <span title="View Only" className="inline-flex h-8 w-8 items-center justify-center gap-1 rounded bg-slate-200/80 text-xs font-medium text-slate-600 sm:h-auto sm:w-auto sm:px-2 sm:py-1">
                <Lock size={12} />
                <span className="sr-only sm:not-sr-only">View Only</span>
              </span>
            )}
            <button
              type="button"
              onClick={() => setIsFullscreen((f) => !f)}
              aria-label={isFullscreen ? "Exit fullscreen" : "Fullscreen"}
              className="hidden cursor-pointer rounded p-1.5 text-slate-700 hover:bg-slate-200 sm:block"
            >
              {isFullscreen ? <Minimize2 size={16} /> : <Maximize2 size={16} />}
            </button>
            <button type="button" onClick={onClose} aria-label="Close viewer" className="flex h-10 w-10 cursor-pointer items-center justify-center rounded text-slate-700 hover:bg-slate-200 sm:block sm:h-auto sm:w-auto sm:p-1.5">
              <X size={17} />
            </button>
          </div>
        </div>

        {/* Document Canvas Viewport */}
        <div ref={scrollRef} onScroll={handleScroll} className="relative flex-1 overflow-auto overscroll-contain bg-[#c7c7c7] px-2 pb-[max(0.5rem,env(safe-area-inset-bottom))] pt-2 sm:px-6 sm:py-6">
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