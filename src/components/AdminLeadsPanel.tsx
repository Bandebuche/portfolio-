"use client";

import React, { useState, useMemo } from "react";
import { Lead, LeadStatus } from "@/lib/leads";
import {
  Search,
  RefreshCw,
  Trash2,
  MessageSquare,
  Mail,
  Download,
  Inbox,
  Clock,
  Globe,
} from "lucide-react";

interface AdminLeadsPanelProps {
  leads: Lead[];
  loading: boolean;
  error: string | null;
  onRefresh: () => void;
  onUpdateStatus: (id: string, status: LeadStatus) => void;
  onDelete: (id: string) => void;
}

function getContactAction(contact: string, name: string) {
  const trimmed = contact.trim();
  if (trimmed.includes("@")) {
    return {
      href: `mailto:${trimmed}?subject=${encodeURIComponent(`Re: Website Inquiry (${name})`)}`,
      label: "Reply Email",
      isEmail: true,
    };
  }
  const digits = trimmed.replace(/[^0-9]/g, "");
  const waNum = digits.length === 10 ? `91${digits}` : digits;
  if (waNum.length >= 10) {
    return {
      href: `https://wa.me/${waNum}?text=${encodeURIComponent(
        `Hi ${name}, thanks for reaching out via sachinbandebuche.cc.cd! How can I help with your project?`
      )}`,
      label: "Reply on WhatsApp",
      isEmail: false,
    };
  }
  return null;
}

function formatLeadDate(iso: string): string {
  try {
    return new Intl.DateTimeFormat("en-IN", {
      dateStyle: "medium",
      timeStyle: "short",
    }).format(new Date(iso));
  } catch {
    return iso;
  }
}

export function AdminLeadsPanel({
  leads,
  loading,
  error,
  onRefresh,
  onUpdateStatus,
  onDelete,
}: AdminLeadsPanelProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState<"All" | LeadStatus>("All");

  const stats = useMemo(() => {
    const newCount = leads.filter((l) => l.status === "New").length;
    const contactedCount = leads.filter((l) => l.status === "Contacted").length;
    const closedCount = leads.filter((l) => l.status === "Closed").length;
    return { total: leads.length, newCount, contactedCount, closedCount };
  }, [leads]);

  const filteredLeads = useMemo(() => {
    const q = searchQuery.toLowerCase().trim();
    return leads.filter((lead) => {
      const matchStatus = statusFilter === "All" || lead.status === statusFilter;
      const matchQ =
        !q ||
        lead.name.toLowerCase().includes(q) ||
        lead.contact.toLowerCase().includes(q) ||
        lead.message.toLowerCase().includes(q) ||
        lead.source_page.toLowerCase().includes(q);
      return matchStatus && matchQ;
    });
  }, [leads, searchQuery, statusFilter]);

  const handleExportCsv = () => {
    const escape = (val: string) => `"${String(val || "").replace(/"/g, '""')}"`;
    const rows = [
      ["Name", "WhatsApp / Email", "Message", "Source Page", "Status", "Created At"].join(","),
      ...filteredLeads.map((l) =>
        [l.name, l.contact, l.message, l.source_page, l.status, l.created_at].map(escape).join(",")
      ),
    ];
    const blob = new Blob([rows.join("\n")], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `sachin-leads-${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-6">
      {/* KPI Metrics Row */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
        <div className="rounded-2xl border border-zinc-800/80 bg-zinc-900/40 p-4">
          <span className="text-xs text-zinc-400">Total Leads</span>
          <div className="text-2xl font-bold text-white mt-1">{stats.total}</div>
          <span className="text-[10px] text-zinc-500">Stored in Cloudflare D1</span>
        </div>
        <div className="rounded-2xl border border-zinc-800/80 bg-zinc-900/40 p-4">
          <span className="text-xs text-amber-400">New Inquiries</span>
          <div className="text-2xl font-bold text-amber-400 mt-1">{stats.newCount}</div>
          <span className="text-[10px] text-amber-500/80">Awaiting reply</span>
        </div>
        <div className="rounded-2xl border border-zinc-800/80 bg-zinc-900/40 p-4">
          <span className="text-xs text-sky-400">Contacted</span>
          <div className="text-2xl font-bold text-sky-400 mt-1">{stats.contactedCount}</div>
          <span className="text-[10px] text-sky-500/80">In conversation</span>
        </div>
        <div className="rounded-2xl border border-zinc-800/80 bg-zinc-900/40 p-4">
          <span className="text-xs text-emerald-400">Closed</span>
          <div className="text-2xl font-bold text-emerald-400 mt-1">{stats.closedCount}</div>
          <span className="text-[10px] text-emerald-500/80">Completed / archived</span>
        </div>
      </div>

      {/* Leads Panel Card */}
      <div className="rounded-2xl border border-zinc-800 bg-zinc-900/30 backdrop-blur-xl overflow-hidden shadow-xl">
        {/* Toolbar */}
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 p-4 sm:p-5 border-b border-zinc-800">
          <div className="flex flex-wrap items-center gap-2">
            <div className="relative min-w-[200px] sm:w-64">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-zinc-500" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search name, contact, idea..."
                className="w-full rounded-xl border border-zinc-800 bg-zinc-900/80 py-1.5 pl-9 pr-3 text-xs text-zinc-200 placeholder-zinc-500 outline-none focus:border-zinc-700"
              />
            </div>

            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value as "All" | LeadStatus)}
              className="rounded-xl border border-zinc-800 bg-zinc-900/80 px-3 py-1.5 text-xs text-zinc-300 outline-none focus:border-zinc-700"
            >
              <option value="All">All Statuses</option>
              <option value="New">New</option>
              <option value="Contacted">Contacted</option>
              <option value="Closed">Closed</option>
            </select>
          </div>

          <div className="flex items-center gap-2 self-end sm:self-auto">
            <button
              type="button"
              onClick={onRefresh}
              disabled={loading}
              className="inline-flex items-center gap-1.5 rounded-xl border border-zinc-800 bg-zinc-900/80 px-3 py-1.5 text-xs font-medium text-zinc-300 hover:bg-zinc-800 hover:text-white transition-colors disabled:opacity-50"
            >
              <RefreshCw className={`h-3.5 w-3.5 ${loading ? "animate-spin" : ""}`} />
              <span>Refresh</span>
            </button>

            <button
              type="button"
              onClick={handleExportCsv}
              disabled={filteredLeads.length === 0}
              className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-500 px-3.5 py-1.5 text-xs font-semibold text-zinc-950 hover:bg-emerald-400 transition-colors disabled:opacity-40"
            >
              <Download className="h-3.5 w-3.5" />
              <span>Export CSV</span>
            </button>
          </div>
        </div>

        {/* Error Message */}
        {error && (
          <div className="m-4 rounded-xl border border-rose-500/30 bg-rose-500/10 p-3 text-xs text-rose-300">
            {error}
          </div>
        )}

        {/* Loading / Empty / Leads List */}
        {loading && leads.length === 0 ? (
          <div className="py-16 text-center text-xs text-zinc-400">
            Loading customer inquiries...
          </div>
        ) : filteredLeads.length === 0 ? (
          <div className="py-16 text-center space-y-2">
            <Inbox className="h-8 w-8 text-zinc-600 mx-auto" />
            <p className="text-sm font-semibold text-zinc-300">No inquiries found</p>
            <p className="text-xs text-zinc-500">
              When visitors submit the &quot;Start a Project&quot; form on Home or /contact, they appear right here immediately.
            </p>
          </div>
        ) : (
          <div className="divide-y divide-zinc-800/70">
            {filteredLeads.map((lead) => {
              const action = getContactAction(lead.contact, lead.name);
              const badgeColor =
                lead.status === "New"
                  ? "border-amber-500/30 bg-amber-500/10 text-amber-300"
                  : lead.status === "Contacted"
                  ? "border-sky-500/30 bg-sky-500/10 text-sky-300"
                  : "border-emerald-500/30 bg-emerald-500/10 text-emerald-300";

              return (
                <div
                  key={lead.id}
                  className="p-4 sm:p-5 hover:bg-zinc-900/40 transition-colors flex flex-col lg:flex-row lg:items-center justify-between gap-4"
                >
                  <div className="space-y-2 min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="text-sm sm:text-base font-bold text-white">
                        {lead.name}
                      </span>
                      <span className={`rounded-full border px-2.5 py-0.5 text-[10px] font-bold ${badgeColor}`}>
                        {lead.status}
                      </span>
                      <span className="inline-flex items-center gap-1 rounded-md border border-zinc-800 bg-zinc-900 px-2 py-0.5 text-[10px] text-zinc-400">
                        <Globe className="h-2.5 w-2.5" />
                        {lead.source_page}
                      </span>
                      <span className="inline-flex items-center gap-1 text-[11px] text-zinc-500">
                        <Clock className="h-3 w-3" />
                        {formatLeadDate(lead.created_at)}
                      </span>
                    </div>

                    <div className="text-xs sm:text-sm font-mono text-emerald-400 break-all">
                      {lead.contact}
                    </div>

                    <p className="text-xs sm:text-sm text-zinc-300 leading-relaxed whitespace-pre-wrap">
                      {lead.message}
                    </p>
                  </div>

                  {/* Quick Actions */}
                  <div className="flex flex-wrap items-center gap-2 shrink-0">
                    {action && (
                      <a
                        href={action.href}
                        target={action.isEmail ? undefined : "_blank"}
                        rel={action.isEmail ? undefined : "noopener noreferrer"}
                        className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-zinc-950 px-3 py-1.5 text-xs font-bold transition-colors"
                      >
                        {action.isEmail ? (
                          <Mail className="h-3.5 w-3.5" />
                        ) : (
                          <MessageSquare className="h-3.5 w-3.5" />
                        )}
                        <span>{action.label}</span>
                      </a>
                    )}

                    <select
                      value={lead.status}
                      onChange={(e) => onUpdateStatus(lead.id, e.target.value as LeadStatus)}
                      aria-label={`Change status for ${lead.name}`}
                      className="rounded-xl border border-zinc-800 bg-zinc-900 px-2.5 py-1.5 text-xs text-zinc-200 outline-none focus:border-zinc-700"
                    >
                      <option value="New">New</option>
                      <option value="Contacted">Contacted</option>
                      <option value="Closed">Closed</option>
                    </select>

                    <button
                      type="button"
                      onClick={() => {
                        if (window.confirm(`Delete inquiry from ${lead.name}?`)) {
                          onDelete(lead.id);
                        }
                      }}
                      className="rounded-xl border border-rose-500/20 bg-rose-500/10 p-1.5 text-rose-400 hover:bg-rose-500/20 transition-colors"
                      title="Delete Lead"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
