"use client";

import React, { useEffect } from "react";
import { usePathname } from "next/navigation";

const ALLOWED_EMAIL_REGEX = /^[\s]*sachinbandebuche@gmail\.com[\s]*$/i;
const ALLOWED_PHONE_REGEX = /^[\s]*(\+?91[\s-]?)?91687[\s-]?27315[\s]*$/;
const ALLOWED_URL_REGEX = /^[\s]*(https?:\/\/)?([a-z0-9-]+\.)+[a-z]{2,}(\/[^\s]*)?[\s]*$/i;

function isFormInput(el: Element | null): boolean {
  if (!el) return false;
  const tag = el.tagName;
  if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") return true;
  return Boolean(el.closest('[contenteditable="true"]'));
}

function isAllowedCopyElement(target: EventTarget | null): boolean {
  if (!(target instanceof Node)) return false;
  const el = target instanceof Element ? target : target.parentElement;
  if (!el) return false;
  if (isFormInput(el)) return true;
  if (el.closest('[data-allow-copy="true"]')) return true;
  if (el.closest('a[href^="mailto:"], a[href^="tel:"]')) return true;
  return false;
}

function isAllowedContextElement(target: EventTarget | null): boolean {
  if (isAllowedCopyElement(target)) return true;
  if (!(target instanceof Node)) return false;
  const el = target instanceof Element ? target : target.parentElement;
  if (!el) return false;
  // Allow right-click / long-press on links & URLs so visitors can "Copy link address"
  if (el.closest('a[href]')) return true;
  return false;
}

function isAllowedSelectedText(text: string): boolean {
  const trimmed = text.trim();
  if (!trimmed) return false;
  if (ALLOWED_EMAIL_REGEX.test(trimmed)) return true;
  if (ALLOWED_PHONE_REGEX.test(trimmed)) return true;
  if (ALLOWED_URL_REGEX.test(trimmed)) return true;
  return false;
}

export function ContentProtectionGuard({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const isAdminRoute = Boolean(pathname?.startsWith("/admin"));

  useEffect(() => {
    if (isAdminRoute) return;

    const handleSelectStart = (e: Event) => {
      if (isAllowedCopyElement(e.target)) return;
      e.preventDefault();
    };

    const handleCopyOrCut = (e: ClipboardEvent) => {
      const target = e.target;
      const selection = window.getSelection()?.toString() || "";
      if (target instanceof Node) {
        const el = target instanceof Element ? target : target.parentElement;
        if (isFormInput(el)) return;
      }

      if (isAllowedCopyElement(target)) {
        if (!selection || isAllowedSelectedText(selection)) {
          return;
        }
      }

      if (selection && isAllowedSelectedText(selection)) {
        return;
      }

      e.preventDefault();
      if (e.clipboardData) {
        e.clipboardData.setData("text/plain", "");
      }
    };

    const handleContextMenu = (e: MouseEvent) => {
      if (isAllowedContextElement(e.target)) return;
      e.preventDefault();
    };

    const handleDragStart = (e: DragEvent) => {
      if (isAllowedContextElement(e.target)) return;
      e.preventDefault();
    };

    const handleKeyDown = (e: KeyboardEvent) => {
      const ctrlOrMeta = e.ctrlKey || e.metaKey;
      if (!ctrlOrMeta) return;

      const key = e.key.toLowerCase();
      const targetEl = e.target instanceof Element ? e.target : null;
      if (isFormInput(targetEl)) return;

      // Block Select All (Ctrl+A), Save (Ctrl+S), View Source (Ctrl+U) on content pages
      if (key === "a" || key === "s" || key === "u") {
        e.preventDefault();
        return;
      }

      // Allow Ctrl+C / Ctrl+X ONLY when selection strictly matches Gmail, Phone, or URL
      if (key === "c" || key === "x") {
        const selection = window.getSelection()?.toString() || "";
        const anchorNode = window.getSelection()?.anchorNode || targetEl;
        const allowed =
          (isAllowedCopyElement(anchorNode) && (!selection || isAllowedSelectedText(selection))) ||
          isAllowedSelectedText(selection);
        if (!allowed) {
          e.preventDefault();
        }
      }
    };

    document.addEventListener("selectstart", handleSelectStart, true);
    document.addEventListener("copy", handleCopyOrCut, true);
    document.addEventListener("cut", handleCopyOrCut, true);
    document.addEventListener("contextmenu", handleContextMenu, true);
    document.addEventListener("dragstart", handleDragStart, true);
    document.addEventListener("keydown", handleKeyDown, true);

    return () => {
      document.removeEventListener("selectstart", handleSelectStart, true);
      document.removeEventListener("copy", handleCopyOrCut, true);
      document.removeEventListener("cut", handleCopyOrCut, true);
      document.removeEventListener("contextmenu", handleContextMenu, true);
      document.removeEventListener("dragstart", handleDragStart, true);
      document.removeEventListener("keydown", handleKeyDown, true);
    };
  }, [isAdminRoute]);

  return <div className={isAdminRoute ? undefined : "protect-content"}>{children}</div>;
}
