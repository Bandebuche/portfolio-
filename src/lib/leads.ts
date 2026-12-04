export type LeadStatus = "New" | "Contacted" | "Closed";

export interface Lead {
  id: string;
  name: string;
  contact: string;
  message: string;
  source_page: string;
  status: LeadStatus;
  created_at: string;
}

const LEADS_API_BASE = "https://webtree-leads.sachinbandebuche24.workers.dev";
const TOKEN_KEY = "webtree_admin_token_v1";

export function getAdminToken(): string | null {
  if (typeof window === "undefined") return null;
  return sessionStorage.getItem(TOKEN_KEY);
}

export function setAdminToken(token: string): void {
  if (typeof window === "undefined") return;
  sessionStorage.setItem(TOKEN_KEY, token);
}

export function clearAdminToken(): void {
  if (typeof window === "undefined") return;
  sessionStorage.removeItem(TOKEN_KEY);
}

export async function submitLead(input: {
  name: string;
  contact: string;
  message: string;
  sourcePage: string;
}): Promise<Lead> {
  const res = await fetch(`${LEADS_API_BASE}/api/leads`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      name: input.name.trim(),
      contact: input.contact.trim(),
      message: input.message.trim(),
      sourcePage: input.sourcePage,
    }),
  });

  const data = await res.json().catch(() => null);
  if (!res.ok || !data?.ok || !data?.lead) {
    throw new Error(data?.error || "Could not submit inquiry right now. Please try WhatsApp directly.");
  }

  return data.lead as Lead;
}

export async function loginAdminRemote(
  username: string,
  password: string
): Promise<{ ok: boolean; token?: string; error?: string }> {
  try {
    const res = await fetch(`${LEADS_API_BASE}/api/auth/login`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ username, password }),
    });
    const data = await res.json().catch(() => null);
    if (res.ok && data?.ok && data?.token) {
      setAdminToken(data.token);
      return { ok: true, token: data.token };
    }
    return { ok: false, error: data?.error || "Invalid credentials" };
  } catch {
    return { ok: false, error: "Network error" };
  }
}

export async function fetchRemoteLeads(): Promise<Lead[]> {
  const token = getAdminToken();
  if (!token) {
    throw new Error("Admin session missing. Please sign in again.");
  }
  const res = await fetch(`${LEADS_API_BASE}/api/leads`, {
    method: "GET",
    headers: { Authorization: `Bearer ${token}` },
    cache: "no-store",
  });
  const data = await res.json().catch(() => null);
  if (!res.ok || !data?.ok) {
    if (res.status === 401) clearAdminToken();
    throw new Error(data?.error || "Failed to load inquiries.");
  }
  return Array.isArray(data.leads) ? (data.leads as Lead[]) : [];
}

export async function updateRemoteLeadStatus(id: string, status: LeadStatus): Promise<void> {
  const token = getAdminToken();
  if (!token) throw new Error("Unauthorized");
  const res = await fetch(`${LEADS_API_BASE}/api/leads/${encodeURIComponent(id)}`, {
    method: "PATCH",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify({ status }),
  });
  if (!res.ok) {
    const data = await res.json().catch(() => null);
    throw new Error(data?.error || "Failed to update lead status.");
  }
}

export async function deleteRemoteLead(id: string): Promise<void> {
  const token = getAdminToken();
  if (!token) throw new Error("Unauthorized");
  const res = await fetch(`${LEADS_API_BASE}/api/leads/${encodeURIComponent(id)}`, {
    method: "DELETE",
    headers: { Authorization: `Bearer ${token}` },
  });
  if (!res.ok) {
    const data = await res.json().catch(() => null);
    throw new Error(data?.error || "Failed to delete lead.");
  }
}

export async function updateRemoteAdminPassword(newPassword: string): Promise<boolean> {
  const token = getAdminToken();
  if (!token) return false;
  try {
    const res = await fetch(`${LEADS_API_BASE}/api/auth/password`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({ newPassword }),
    });
    return res.ok;
  } catch {
    return false;
  }
}
