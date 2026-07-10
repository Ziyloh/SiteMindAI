import { createFileRoute, Link } from "@tanstack/react-router";
import { fetchRequest } from "~/server-actions";
import { useState } from "react";

export const Route = createFileRoute("/preview/$id")({
  component: PreviewPage,
  loader: async ({ params }) => {
    const request = await fetchRequest({ data: params.id });
    return { request };
  },
});

function PreviewPage() {
  const { request } = Route.useLoaderData();
  const [viewMode, setViewMode] = useState<"preview" | "html">("preview");

  if (!request) {
    return (
      <div className="flex min-h-dvh flex-col items-center justify-center gap-4 px-6 text-center">
        <h1 className="text-2xl font-bold">Request not found</h1>
        <p className="text-gray-500">The site request you're looking for doesn't exist.</p>
        <Link to="/admin" className="text-brand-600 underline hover:text-brand-700">
          Back to Admin
        </Link>
      </div>
    );
  }

  if (!request.generatedSite) {
    return (
      <div className="flex min-h-dvh flex-col items-center justify-center gap-4 px-6 text-center">
        <h1 className="text-2xl font-bold">Site not generated yet</h1>
        <p className="text-gray-500">This request hasn't been processed yet. Go to the admin dashboard to generate it.</p>
        <Link to="/admin" className="text-brand-600 underline hover:text-brand-700">
          Back to Admin
        </Link>
      </div>
    );
  }

  return (
    <div className="min-h-dvh bg-gray-50 dark:bg-gray-900">
      {/* Toolbar */}
      <nav className="border-b border-gray-200 bg-white shadow-sm dark:border-gray-800 dark:bg-gray-950">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-3">
          <div className="flex items-center gap-3">
            <Link to="/admin" className="flex items-center gap-1 text-sm font-medium text-gray-600 hover:text-gray-900 dark:text-gray-400 dark:hover:text-gray-100">
              <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" d="M10 19l-7-7m0 0l7-7m-7 7h18" />
              </svg>
              Back
            </Link>
            <span className="text-sm text-gray-300 dark:text-gray-700">|</span>
            <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
              {request.businessName} — Site Preview
            </span>
          </div>
          <div className="flex items-center gap-3">
            <button
              onClick={() => setViewMode(viewMode === "preview" ? "html" : "preview")}
              className="rounded-full border border-gray-300 px-4 py-1.5 text-xs font-medium text-gray-700 transition-all hover:bg-gray-50 dark:border-gray-700 dark:text-gray-300 dark:hover:bg-gray-800"
            >
              {viewMode === "preview" ? "View Source" : "Live Preview"}
            </button>
            <button
              onClick={() => {
                const blob = new Blob([request.generatedSite!], { type: "text/html" });
                const url = URL.createObjectURL(blob);
                const a = document.createElement("a");
                a.href = url;
                a.download = `${request.businessName.replace(/\s+/g, "-").toLowerCase()}.html`;
                a.click();
                URL.revokeObjectURL(url);
              }}
              className="rounded-full bg-brand-600 px-4 py-1.5 text-xs font-semibold text-white shadow-sm transition-all hover:bg-brand-700"
            >
              Download HTML
            </button>
          </div>
        </div>
      </nav>

      {/* Preview / Source */}
      {viewMode === "preview" ? (
        <iframe
          srcDoc={request.generatedSite}
          className="h-[calc(100vh-52px)] w-full border-0"
          title="Generated Site Preview"
          sandbox="allow-scripts"
        />
      ) : (
        <div className="mx-auto max-w-4xl px-6 py-8">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="text-sm font-medium text-gray-500">HTML Source</h2>
            <button
              onClick={() => {
                navigator.clipboard.writeText(request.generatedSite!);
              }}
              className="text-xs font-medium text-brand-600 hover:text-brand-700"
            >
              Copy to Clipboard
            </button>
          </div>
          <pre className="overflow-x-auto rounded-xl border border-gray-200 bg-gray-950 p-6 text-sm text-gray-100 dark:border-gray-800">
            <code>{request.generatedSite}</code>
          </pre>
        </div>
      )}
    </div>
  );
}