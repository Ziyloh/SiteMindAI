import { readFile, writeFile, mkdir } from "node:fs/promises";
import { join } from "node:path";

export interface SiteRequest {
  id: string;
  businessName: string;
  contactName: string;
  email: string;
  phone: string;
  industry: string;
  brandColors: string;
  brandDescription: string;
  logoUrl: string;
  referenceUrls: string;
  pages: string;
  additionalNotes: string;
  plan: string;
  createdAt: string;
  status: "new" | "in-progress" | "completed";
  generatedSite?: string;
}

// Data directory is relative to the server's working directory (the site root)
const DATA_DIR = join(process.cwd(), "data", "requests");

function getFilePath(id: string): string {
  return join(DATA_DIR, `${id}.json`);
}

export async function saveRequest(data: Omit<SiteRequest, "id" | "createdAt" | "status">): Promise<SiteRequest> {
  await mkdir(DATA_DIR, { recursive: true });

  const request: SiteRequest = {
    ...data,
    logoUrl: data.logoUrl || "",
    id: crypto.randomUUID(),
    createdAt: new Date().toISOString(),
    status: "new",
  };

  await writeFile(getFilePath(request.id), JSON.stringify(request, null, 2));
  return request;
}

export async function getAllRequests(): Promise<SiteRequest[]> {
  try {
    await mkdir(DATA_DIR, { recursive: true });
    const { readdir } = await import("node:fs/promises");
    const files = await readdir(DATA_DIR);
    const requests: SiteRequest[] = [];

    for (const file of files) {
      if (!file.endsWith(".json")) continue;
      try {
        const content = await readFile(join(DATA_DIR, file), "utf-8");
        requests.push(JSON.parse(content));
      } catch {
        // skip corrupt files
      }
    }

    return requests.sort(
      (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime(),
    );
  } catch {
    return [];
  }
}

export async function getRequest(id: string): Promise<SiteRequest | null> {
  try {
    const content = await readFile(getFilePath(id), "utf-8");
    return JSON.parse(content);
  } catch {
    return null;
  }
}

export async function updateRequest(
  id: string,
  updates: Partial<Pick<SiteRequest, "status" | "generatedSite">>,
): Promise<SiteRequest | null> {
  const request = await getRequest(id);
  if (!request) return null;

  const updated = { ...request, ...updates };
  await writeFile(getFilePath(id), JSON.stringify(updated, null, 2));
  return updated;
}