import { existsSync } from "node:fs";
import path from "node:path";
import { notFound } from "next/navigation";
import { expectedFiles, isExternal } from "@/data/media";

// Development only. Always rendered on request so the status is fresh.
export const dynamic = "force-dynamic";

export const metadata = {
  title: "Media guide (development)",
  robots: { index: false, follow: false },
};

type Status = "found" | "missing" | "external";

function check(filePath: string): Status {
  if (isExternal(filePath)) return "external";
  const clean = filePath.split("?")[0] ?? filePath;
  return existsSync(path.join(process.cwd(), "public", clean)) ? "found" : "missing";
}

export default function DevMediaPage() {
  if (process.env.NODE_ENV === "production") notFound();

  const rows = expectedFiles().map((row) => ({ ...row, status: check(row.path) }));
  const found = rows.filter((r) => r.status !== "missing").length;

  return (
    <main className="min-h-screen bg-ink px-4 py-28 sm:px-8">
      <div className="mx-auto max-w-[96rem]">
        <p className="text-xs uppercase tracking-[0.3em] text-gold-500">Development only</p>
        <h1 className="mt-3 text-5xl">Media guide</h1>
        <p className="mt-4 max-w-3xl text-muted">
          Every file the website expects. Drop videos into <code className="text-gold-300">public/videos</code> and
          photos into <code className="text-gold-300">public/images</code>, restart{" "}
          <code className="text-gold-300">npm run dev</code> and refresh. To use another file name or an external URL,
          change only <code className="text-gold-300">src/data/media.ts</code>.
        </p>
        <p className="mt-6 text-lg">
          <span className="text-ok">{found} found</span> <span className="text-muted">/</span>{" "}
          <span className="text-bad">{rows.length - found} missing</span>{" "}
          <span className="text-muted">of {rows.length} files</span>
        </p>

        <div className="mt-8 overflow-x-auto rounded-2xl border border-line">
          <table className="w-full min-w-[60rem] text-left text-sm">
            <thead className="bg-charcoal text-xs uppercase tracking-[0.15em] text-muted">
              <tr>
                <th className="p-4">Status</th>
                <th className="p-4">File</th>
                <th className="p-4">Type</th>
                <th className="p-4">Where it appears</th>
                <th className="p-4">Recommended size</th>
                <th className="p-4">What to look for</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-line">
              {rows.map((row) => (
                <tr key={row.path} className="bg-rich/60 align-top">
                  <td className="p-4">
                    <span
                      className={
                        row.status === "missing"
                          ? "rounded-full bg-bad/15 px-3 py-1 text-xs font-medium text-bad"
                          : "rounded-full bg-ok/15 px-3 py-1 text-xs font-medium text-ok"
                      }
                    >
                      {row.status === "missing" ? "Missing" : row.status === "external" ? "External URL" : "Found"}
                    </span>
                  </td>
                  <td className="p-4 font-mono text-xs text-ivory">{row.path}</td>
                  <td className="p-4 text-muted">{row.kind}</td>
                  <td className="p-4 text-muted">{row.slot.usedIn}</td>
                  <td className="p-4 text-muted">{row.slot.size}</td>
                  <td className="p-4 text-muted">{row.slot.direction}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </main>
  );
}
