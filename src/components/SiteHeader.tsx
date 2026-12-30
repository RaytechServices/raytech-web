"use client";

import Link from "next/link";
import { useEffect, useId, useRef, useState } from "react";
import { CTA_HREF, CTA_LABEL, FIELD_NOTES_URL, SITE_NAME } from "@/lib/site";

const NAV_LINKS = [
  { href: "/#offers", label: "Services" },
  { href: FIELD_NOTES_URL, label: "Field Notes", external: true },
  { href: "/#about", label: "About" },
] as const;

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const menuId = useId();
  const buttonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    function onKey(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setOpen(false);
        buttonRef.current?.focus();
      }
    }
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  function closeMenu() {
    setOpen(false);
  }

  return (
    <header className="site-header">
      <div className="header-inner">
        <Link className="wordmark" href="/">
          {SITE_NAME}
        </Link>
        <nav className="nav-desktop" aria-label="Primary">
          {NAV_LINKS.map((item) =>
            "external" in item && item.external ? (
              <a key={item.label} href={item.href}>
                {item.label}
              </a>
            ) : (
              <Link key={item.label} href={item.href}>
                {item.label}
              </Link>
            )
          )}
          <Link className="btn btn-primary" href={CTA_HREF}>
            {CTA_LABEL}
          </Link>
        </nav>
        <Link className="btn btn-primary header-cta" href={CTA_HREF}>
          {CTA_LABEL}
        </Link>
        <button
          ref={buttonRef}
          className="menu-toggle"
          type="button"
          aria-expanded={open}
          aria-controls={menuId}
          onClick={() => setOpen((value) => !value)}
        >
          Menu
        </button>
      </div>
      <nav
        id={menuId}
        className={`nav-panel${open ? " is-open" : ""}`}
        aria-label="Mobile"
        hidden={!open}
      >
        {NAV_LINKS.map((item) =>
          "external" in item && item.external ? (
            <a key={item.label} href={item.href} onClick={closeMenu}>
              {item.label}
            </a>
          ) : (
            <Link key={item.label} href={item.href} onClick={closeMenu}>
              {item.label}
            </Link>
          )
        )}
        <Link href={CTA_HREF} onClick={closeMenu}>
          {CTA_LABEL}
        </Link>
      </nav>
    </header>
  );
}
