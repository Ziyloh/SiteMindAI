import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { listRequests, updateRequestStatus, generateSiteForRequest } from "~/server-actions";
import { useState } from "react";
import type { SiteRequest } from "~/storage";

export const Route = createFileRoute("/admin")({
  component: AdminPage,
  loader: async () => {
    const requests = await listRequests();
    return { requests };
  },
});

function StatusBadge({ status }: { status: SiteRequest["status"] }) {
  const colors: Record<string, string> = {
    new: "bg-blue-100 text-blue-700 dark:bg-blue-950 dark:text-blue-300",
    "in-progress": "bg-amber-100 text-amber-700 dark:bg-amber-950 dark:text-amber-300",
    completed: "bg-green-100 text-green-700 dark:bg-green-950 dark:text-green-300",
  };

  return (
    <span className={`inline-flex rounded-full px-2.5 py-0.5 text-xs font-medium ${colors[status] || colors.new}`}>
      {status}
    </span>
  );
}

function AdminPage() {
  const { requests: initialRequests } = Route.useLoaderData();
  const [requests, setRequests] = useState(initialRequests);
  const [selected, setSelected] = useState<SiteRequest | null>(null);
  const [generating, setGenerating] = useState(false);
  const navigate = useNavigate();

  async function handleStatusChange(id: string, status: SiteRequest["status"]) {
    await updateRequestStatus({ data: { id, status } });
    setRequests((prev) =>
      prev.map((r) => (r.id === id ? { ...r, status } : r)),
    );
    if (selected?.id === id) {
      setSelected((prev) => prev ? { ...prev, status } : null);
    }
  }

  return (
    <div className="min-h-dvh bg-gray-50 dark:bg-gray-900">
      <nav className="border-b border-gray-100 bg-white/80 backdrop-blur-lg dark:border-gray-800 dark:bg-gray-950/80">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
          <div className="flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-brand-500 to-accent-500 text-sm font-bold text-white">S</div>
            <span className="text-lg font-bold tracking-tight">SiteMind AI</span>
            <span className="ml-2 rounded-full bg-brand-100 px-2.5 py-0.5 text-xs font-medium text-brand-700 dark:bg-brand-900 dark:text-brand-300">
              Admin
            </span>
          </div>
          <div className="flex items-center gap-4">
            <Link to="/" className="text-sm font-medium text-gray-600 hover:text-gray-900 dark:text-gray-400 dark:hover:text-gray-100">
              Site
            </Link>
          </div>
        </div>
      </nav>

      <div className="mx-auto max-w-7xl px-6 py-12">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold tracking-tight">Website Requests</h1>
            <p className="mt-1 text-sm text-gray-500">
              {requests.length} request{requests.length !== 1 ? "s" : ""} total
            </p>
          </div>
        </div>

        {requests.length === 0 ? (
          <div className="mt-16 text-center">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-gray-100 dark:bg-gray-800">
              <svg className="h-8 w-8 text-gray-400" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" d="M20.25 7.5l-.625 10.632a2.25 2.25 0 01-2.247 2.118H6.622a2.25 2.25 0 01-2.247-2.118L3.75 7.5m8.25 3v6.75m0 0l-3-3m3 3l3-3M3.375 7.5h17.25c.621 0 1.125-.504 1.125-1.125v-1.5c0-.621-.504-1.125-1.125-1.125H3.375c-.621 0-1.125.504-1.125 1.125v1.5c0 .621.504 1.125 1.125 1.125z" />
              </svg>
            </div>
            <h3 className="mt-4 text-lg font-semibold">No requests yet</h3>
            <p className="mt-2 text-gray-500">New website requests will appear here.</p>
          </div>
        ) : (
          <div className="mt-8 grid gap-6 lg:grid-cols-3">
            {/* List */}
            <div className="lg:col-span-1 space-y-3">
              {requests.map((req) => (
                <button
                  key={req.id}
                  onClick={() => setSelected(req)}
                  className={`w-full rounded-xl border p-4 text-left transition-all ${
                    selected?.id === req.id
                      ? "border-brand-500 bg-white shadow-md dark:bg-gray-950"
                      : "border-gray-200 bg-white hover:border-gray-300 dark:border-gray-800 dark:bg-gray-950 dark:hover:border-gray-700"
                  }`}
                >
                  <div className="flex items-start justify-between">
                    <div className="min-w-0 flex-1">
                      <p className="truncate font-semibold">{req.businessName}</p>
                      <p className="mt-0.5 truncate text-sm text-gray-500">{req.email}</p>
                    </div>
                    <StatusBadge status={req.status} />
                  </div>
                  <p className="mt-2 text-xs text-gray-400">
                    {new Date(req.createdAt).toLocaleDateString("en-US", {
                      month: "short",
                      day: "numeric",
                      year: "numeric",
                    })}
                  </p>
                </button>
              ))}
            </div>

            {/* Detail */}
            <div className="lg:col-span-2">
              {selected ? (
                <div className="rounded-xl border border-gray-200 bg-white p-6 dark:border-gray-800 dark:bg-gray-950">
                  <div className="flex items-start justify-between">
                    <div>
                      <h2 className="text-xl font-bold">{selected.businessName}</h2>
                      <p className="mt-1 text-sm text-gray-500">{selected.industry || "Industry not specified"}</p>
                    </div>
                    <StatusBadge status={selected.status} />
                  </div>

                  <div className="mt-6 grid gap-6 sm:grid-cols-2">
                    <div>
                      <p className="text-xs font-medium uppercase tracking-wider text-gray-400">Contact</p>
                      <p className="mt-1 text-sm">{selected.contactName || "N/A"}</p>
                      <p className="text-sm">{selected.email}</p>
                      {selected.phone && <p className="text-sm">{selected.phone}</p>}
                    </div>
                    <div>
                      <p className="text-xs font-medium uppercase tracking-wider text-gray-400">Plan</p>
                      <p className="mt-1 text-sm capitalize">{selected.plan}</p>
                      <p className="text-xs text-gray-400">{selected.pages} page(s)</p>
                    </div>
                  </div>

                  {selected.brandColors && (
                    <div className="mt-6">
                      <p className="text-xs font-medium uppercase tracking-wider text-gray-400">Brand Colors</p>
                      <p className="mt-1 text-sm">{selected.brandColors}</p>
                    </div>
                  )}

                  {selected.logoUrl && (
                    <div className="mt-4">
                      <p className="text-xs font-medium uppercase tracking-wider text-gray-400">Logo URL</p>
                      <p className="mt-1 text-sm break-all">{selected.logoUrl}</p>
                    </div>
                  )}

                  {selected.brandDescription && (
                    <div className="mt-4">
                      <p className="text-xs font-medium uppercase tracking-wider text-gray-400">Brand Description</p>
                      <p className="mt-1 whitespace-pre-wrap text-sm">{selected.brandDescription}</p>
                    </div>
                  )}

                  {selected.referenceUrls && (
                    <div className="mt-4">
                      <p className="text-xs font-medium uppercase tracking-wider text-gray-400">Reference URLs</p>
                      <p className="mt-1 whitespace-pre-wrap text-sm">{selected.referenceUrls}</p>
                    </div>
                  )}

                  {selected.additionalNotes && (
                    <div className="mt-4">
                      <p className="text-xs font-medium uppercase tracking-wider text-gray-400">Additional Notes</p>
                      <p className="mt-1 whitespace-pre-wrap text-sm text-gray-600 dark:text-gray-400">{selected.additionalNotes}</p>
                    </div>
                  )}

                  <div className="mt-8 flex items-center gap-3">
                    <p className="text-sm font-medium text-gray-700 dark:text-gray-300">Status:</p>
                    <select
                      value={selected.status}
                      onChange={(e) => handleStatusChange(selected.id, e.target.value as SiteRequest["status"])}
                      className="rounded-lg border border-gray-300 bg-white px-3 py-1.5 text-sm dark:border-gray-700 dark:bg-gray-900"
                    >
                      <option value="new">New</option>
                      <option value="in-progress">In Progress</option>
                      <option value="completed">Completed</option>
                    </select>
                  </div>

                  {selected.generatedSite ? (
                    <div className="mt-4">
                      <Link
                        to={`/preview/${selected.id}`}
                        className="inline-flex items-center gap-2 rounded-full bg-green-600 px-5 py-2 text-sm font-semibold text-white shadow-sm transition-all hover:bg-green-700"
                      >
                        <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" d="M2.036 12.322a1.012 1.012 0 010-.639C3.423 7.51 7.36 4.5 12 4.5c4.638 0 8.573 3.007 9.963 7.178.07.207.07.431 0 .639C20.577 16.49 16.64 19.5 12 19.5c-4.638 0-8.573-3.007-9.963-7.178z" />
                          <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                        </svg>
                        View Generated Site
                      </Link>
                    </div>
                  ) : (
                    <div className="mt-4">
                      <button
                        onClick={async () => {
                          setGenerating(true);
                          try {
                            const result = await generateSiteForRequest({ data: selected.id });
                            setSelected((prev) =>
                              prev ? { ...prev, generatedSite: result.html, status: "completed" } : prev,
                            );
                            setRequests((prev) =>
                              prev.map((r) =>
                                r.id === selected.id ? { ...r, generatedSite: result.html, status: "completed" } : r,
                              ),
                            );
                          } catch (e) {
                            console.error(e);
                          } finally {
                            setGenerating(false);
                          }
                        }}
                        disabled={generating}
                        className="inline-flex items-center gap-2 rounded-full bg-brand-600 px-5 py-2 text-sm font-semibold text-white shadow-sm transition-all hover:bg-brand-700 disabled:cursor-not-allowed disabled:opacity-50"
                      >
                        {generating ? (
                          <>Generating...</>
                        ) : (
                          <>
                            <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
                              <path strokeLinecap="round" strokeLinejoin="round" d="M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 00-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 003.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 003.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 00-3.09 3.09zM18.259 8.715L18 9.75l-.259-1.035a3.375 3.375 0 00-2.455-2.456L14.25 6l1.036-.259a3.375 3.375 0 002.455-2.456L18 2.25l.259 1.035a3.375 3.375 0 002.455 2.456L21.75 6l-1.036.259a3.375 3.375 0 00-2.455 2.456zM16.894 20.567L16.5 21.75l-.394-1.183a2.25 2.25 0 00-1.423-1.423L13.5 18.75l1.183-.394a2.25 2.25 0 001.423-1.423l.394-1.183.394 1.183a2.25 2.25 0 001.423 1.423l1.183.394-1.183.394a2.25 2.25 0 00-1.423 1.423z" />
                            </svg>
                            Generate Site
                          </>
                        )}
                      </button>
                    </div>
                  )}

                  <div className="mt-4 border-t border-gray-100 pt-4 dark:border-gray-800">
                    <p className="text-xs text-gray-400">
                      Request ID: <span className="font-mono">{selected.id}</span>
                    </p>
                    <p className="text-xs text-gray-400">
                      Submitted: {new Date(selected.createdAt).toLocaleString()}
                    </p>
                  </div>
                </div>
              ) : (
                <div className="flex h-full min-h-[300px] items-center justify-center rounded-xl border border-dashed border-gray-300 dark:border-gray-700">
                  <div className="text-center">
                    <svg className="mx-auto h-10 w-10 text-gray-300 dark:text-gray-600" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 15.75l5.159-5.159a2.25 2.25 0 013.182 0l5.159 5.159m-1.5-1.5l1.409-1.41a2.25 2.25 0 013.182 0l2.909 2.91m-18 3.75h16.5a1.5 1.5 0 001.5-1.5V6a1.5 1.5 0 00-1.5-1.5H3.75A1.5 1.5 0 002.25 6v12a1.5 1.5 0 001.5 1.5zm10.5-11.25h.008v.008h-.008V8.25zm.375 0a.375.375 0 11-.75 0 .375.375 0 01.75 0z" />
                    </svg>
                    <p className="mt-4 text-sm text-gray-500">Select a request to view details</p>
                  </div>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}