import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ARTICLE_DOCS, getArticle } from "../data";
import Diagram from "../diagrams";
import Checklist from "../Checklist";
import CoverImage from "../CoverImage";

const RED = "#e8434a";
const RED_DARK = "#c9333a";
const NAVY = "#0b1324";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return ARTICLE_DOCS.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const a = getArticle(slug);
  if (!a) return {};
  return { title: `${a.title} | Muhammad Haris`, description: a.subtitle };
}

export default async function ArticlePage({ params }: Props) {
  const { slug } = await params;
  const article = getArticle(slug);
  if (!article) notFound();

  const idx = ARTICLE_DOCS.findIndex((a) => a.slug === slug);
  const next = ARTICLE_DOCS[(idx + 1) % ARTICLE_DOCS.length];
  const hasOther = ARTICLE_DOCS.length > 1;

  return (
    <div className="min-h-screen overflow-x-clip bg-slate-50 text-slate-800 antialiased">
      <header className="sticky top-0 z-50 shadow-md" style={{ background: RED }}>
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-5 py-3.5">
          <Link href="/" className="text-2xl font-bold tracking-tight text-white">
            Haris<span className="text-white/60">.</span>
          </Link>
          <nav className="flex items-center gap-2 text-sm font-medium text-white sm:gap-4">
            <Link href="/#articles" className="rounded px-2 py-1.5 hover:bg-white/15">
              All articles
            </Link>
            <Link
              href="/#contact"
              className="rounded bg-white px-3 py-1.5 font-semibold transition hover:bg-slate-100 sm:px-4"
              style={{ color: RED }}
            >
              Hire Me
            </Link>
          </nav>
        </div>
      </header>

      <div className="relative h-56 overflow-hidden bg-slate-800 sm:h-72 md:h-80">
        <CoverImage src={article.cover} alt={article.coverAlt} />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
      </div>

      <main className="mx-auto max-w-5xl px-5 pb-16 lg:px-8">
        <div className="relative -mt-16 rounded-xl bg-white p-5 shadow-lg sm:-mt-20 sm:p-8">
          <Link href="/#articles" className="text-sm font-semibold" style={{ color: RED }}>
            &larr; Back to articles
          </Link>
          <div className="mt-4 flex flex-wrap gap-2">
            {article.tags.map((t) => (
              <span
                key={t}
                className="rounded-full border px-3 py-1 text-xs"
                style={{ borderColor: RED, color: RED }}
              >
                {t}
              </span>
            ))}
          </div>
          <h1 className="mt-4 text-3xl font-bold leading-tight text-slate-900 sm:text-4xl">
            {article.title}
          </h1>
          <p className="mt-3 text-base leading-relaxed text-slate-600">{article.subtitle}</p>

          <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-slate-100 pt-5">
            <div className="text-sm">
              <p className="font-semibold text-slate-900">Muhammad Haris</p>
              <p className="text-slate-500">
                {article.date} &middot; {article.level} &middot; {article.read}
              </p>
            </div>
            <a
              href={article.pdf}
              target="_blank"
              rel="noreferrer"
              download
              className="inline-flex items-center rounded-md px-4 py-2 text-sm font-semibold text-white transition hover:brightness-110"
              style={{ background: RED }}
            >
              Download PDF
            </a>
          </div>
        </div>

        <article className="mt-10">
          {article.blocks.map((b, i) => {
            switch (b.t) {
              case "h2":
                return (
                  <h2 key={i} className="mb-3 mt-10 text-2xl font-semibold text-slate-900">
                    {b.text}
                  </h2>
                );
              case "p":
                return (
                  <p key={i} className="my-4 text-base leading-8 text-slate-700 sm:text-[17px]">
                    {b.text}
                  </p>
                );
              case "ul":
                return (
                  <ul key={i} className="my-4 space-y-2.5">
                    {b.items.map((it) => (
                      <li key={it} className="flex items-start gap-3 text-[17px] leading-7 text-slate-700">
                        <span
                          className="mt-2.5 h-2 w-2 shrink-0 rounded-full"
                          style={{ background: RED }}
                          aria-hidden
                        />
                        <span className="min-w-0">{it}</span>
                      </li>
                    ))}
                  </ul>
                );
              case "code":
                return (
                  <pre
                    key={i}
                    className="my-5 overflow-x-auto rounded-lg p-4 text-[13px] leading-6 text-slate-100"
                    style={{ background: NAVY }}
                  >
                    <code>{b.code}</code>
                  </pre>
                );
              case "prompt":
                return (
                  <div key={i} className="my-5 overflow-hidden rounded-lg border border-slate-200 bg-white">
                    {b.label && (
                      <p
                        className="border-b border-slate-200 px-4 py-2 text-xs font-semibold uppercase tracking-wide"
                        style={{ color: RED, background: "#fdecec" }}
                      >
                        {b.label}
                      </p>
                    )}
                    <pre className="overflow-x-auto whitespace-pre-wrap break-words p-4 text-sm leading-6 text-slate-700">
                      {b.code}
                    </pre>
                  </div>
                );
              case "table":
                return (
                  <figure key={i} className="my-6">
                    <div className="overflow-x-auto rounded-lg border border-slate-200 bg-white">
                      <table className="w-full min-w-[480px] border-collapse text-left text-sm">
                        <thead>
                          <tr style={{ background: RED_DARK }} className="text-white">
                            {b.head.map((h) => (
                              <th key={h} className="px-4 py-3 font-semibold">
                                {h}
                              </th>
                            ))}
                          </tr>
                        </thead>
                        <tbody>
                          {b.rows.map((r, ri) => (
                            <tr key={ri} className="border-t border-slate-200 odd:bg-white even:bg-slate-50">
                              {r.map((c, ci) => (
                                <td key={ci} className={`px-4 py-3 text-slate-700 ${ci === 0 ? "font-medium" : ""}`}>
                                  {c}
                                </td>
                              ))}
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                    {b.caption && (
                      <figcaption className="mt-2 text-center text-sm text-slate-500">{b.caption}</figcaption>
                    )}
                  </figure>
                );
              case "callout":
                return (
                  <aside
                    key={i}
                    className="my-6 rounded-lg border-l-4 bg-white p-4 text-[15px] leading-7 text-slate-700 shadow-sm"
                    style={{ borderColor: RED }}
                  >
                    {b.text}
                  </aside>
                );
              case "diagram":
                return <Diagram key={i} id={b.id} caption={b.caption} />;
              case "checklist":
                return <Checklist key={i} storageKey={b.storageKey} items={b.items} />;
              case "img":
                return (
                  <figure key={i} className="my-8">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={b.src} alt={b.alt} className="w-full rounded-lg" />
                    {b.caption && (
                      <figcaption className="mt-2 text-center text-sm text-slate-500">{b.caption}</figcaption>
                    )}
                  </figure>
                );
            }
          })}
        </article>

        <section className="mt-12 rounded-xl border border-slate-200 bg-white p-5 sm:p-6">
          <h2 className="text-xl font-semibold text-slate-900">References and further learning</h2>
          <ol className="mt-4 space-y-3 text-sm leading-6 text-slate-600">
            {article.references.map((r, i) => (
              <li key={i} className="flex gap-3">
                <span className="shrink-0 font-semibold text-slate-900">[{i + 1}]</span>
                <span className="min-w-0 [overflow-wrap:anywhere]">
                  {r.text}
                  {r.url && (
                    <>
                      {" "}
                      <a
                        href={r.url}
                        target="_blank"
                        rel="noreferrer"
                        className="underline underline-offset-2"
                        style={{ color: RED }}
                      >
                        {r.url}
                      </a>
                    </>
                  )}
                </span>
              </li>
            ))}
          </ol>
        </section>

        {hasOther && (
          <Link
            href={`/articles/${next.slug}`}
            className="mt-8 block rounded-xl p-5 text-white shadow-md transition hover:brightness-110 sm:p-6"
            style={{ background: NAVY }}
          >
            <p className="text-xs uppercase tracking-wide text-white/60">Read next</p>
            <p className="mt-1 text-lg font-semibold">{next.title}</p>
            <p className="mt-1 text-sm" style={{ color: "#ff8a90" }}>
              {next.read} &rarr;
            </p>
          </Link>
        )}
      </main>

      <footer className="text-white" style={{ background: NAVY }}>
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-2 px-5 py-6 text-sm sm:flex-row">
          <p className="text-slate-400">&copy; {new Date().getFullYear()} Muhammad Haris. All rights reserved.</p>
          <Link href="/" className="text-slate-300 hover:text-white">
            Back to portfolio
          </Link>
        </div>
      </footer>
    </div>
  );
}
