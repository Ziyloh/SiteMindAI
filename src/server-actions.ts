import { createServerFn } from "@tanstack/react-start";
import { getAllRequests, getRequest, saveRequest, updateRequest, type SiteRequest } from "~/storage";

export const submitRequest = createServerFn({ method: "POST" })
  .validator((data: unknown) => {
    const d = data as Record<string, string>;
    if (!d.businessName?.trim()) throw new Error("Business name is required");
    if (!d.email?.trim()) throw new Error("Email is required");
    return {
      businessName: d.businessName.trim(),
      contactName: d.contactName?.trim() || "",
      email: d.email.trim(),
      phone: d.phone?.trim() || "",
      industry: d.industry?.trim() || "",
      brandColors: d.brandColors?.trim() || "",
      brandDescription: d.brandDescription?.trim() || "",
      logoUrl: d.logoUrl?.trim() || "",
      referenceUrls: d.referenceUrls?.trim() || "",
      pages: d.pages?.trim() || "",
      additionalNotes: d.additionalNotes?.trim() || "",
      plan: d.plan?.trim() || "standard",
    };
  })
  .handler(async ({ data }) => {
    const request = await saveRequest(data);
    return { success: true, id: request.id };
  });

export const listRequests = createServerFn({ method: "GET" }).handler(async () => {
  const requests = await getAllRequests();
  return requests;
});

export const fetchRequest = createServerFn({ method: "GET" })
  .validator((id: string) => id)
  .handler(async ({ data: id }) => {
    return await getRequest(id);
  });

export const updateRequestStatus = createServerFn({ method: "POST" })
  .validator((data: unknown) => {
    const d = data as { id: string; status: string };
    return { id: d.id, status: d.status as SiteRequest["status"] };
  })
  .handler(async ({ data }) => {
    return await updateRequest(data.id, { status: data.status });
  });

export const saveGeneratedSite = createServerFn({ method: "POST" })
  .validator((data: unknown) => {
    const d = data as { id: string; generatedSite: string };
    return { id: d.id, generatedSite: d.generatedSite };
  })
  .handler(async ({ data }) => {
    return await updateRequest(data.id, {
      generatedSite: data.generatedSite,
      status: "completed",
    });
  });

export const generateSiteForRequest = createServerFn({ method: "POST" })
  .validator((id: string) => id)
  .handler(async ({ data: id }) => {
    const request = await getRequest(id);
    if (!request) throw new Error("Request not found");

    const { generateSiteHtml } = await import("~/generator");
    const html = generateSiteHtml(request);

    await updateRequest(id, { generatedSite: html, status: "completed" });

    // Track generation in team database
    try {
      const { execSync } = await import("node:child_process");
      execSync(
        `team-db "INSERT OR REPLACE INTO config (key, value) VALUES ('generation_count', CAST(COALESCE((SELECT CAST(value AS INTEGER) FROM config WHERE key = 'generation_count'), 0) + 1 AS TEXT))"`,
        { timeout: 5000 },
      );
      execSync(
        `team-db "INSERT OR REPLACE INTO config (key, value) VALUES ('last_generation_at', '${new Date().toISOString()}')"`,
        { timeout: 5000 },
      );
      execSync(
        `team-db "INSERT OR REPLACE INTO config (key, value) VALUES ('last_generated_site_id', '${id}')"`,
        { timeout: 5000 },
      );
    } catch {
      // Non-blocking — tracking is best-effort
    }

    return { success: true, html };
  });
