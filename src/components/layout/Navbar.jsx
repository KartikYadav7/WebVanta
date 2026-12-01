"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { siteConfig } from "@/config/site";
import Button from "@/components/ui/Button";
import Container from "@/components/ui/Container";
import ThemeToggle from "@/components/ui/ThemeToggle";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-50 border-b border-line bg-paper/85 backdrop-blur-[14px]">
      <Container className="flex h-[74px] items-center justify-between gap-6">
        <Link href="/#top" className="inline-flex items-center gap-2.5 text-[1.05rem] font-bold tracking-[-0.02em]" aria-label="Webvanta home">
          <span aria-hidden className="grid h-[30px] w-[30px] place-items-center rounded-lg bg-ink text-[0.85rem] text-paper transition-transform duration-300 hover:rotate-6">W</span>
          Webvanta
        </Link>
        <nav aria-label="Primary" className="hidden lg:block">
          <ul className="flex gap-7">
            {siteConfig.nav.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="text-[0.9rem] font-medium text-muted transition-colors hover:text-ink">{l.label}</Link>
              </li>
            ))}
          </ul>
        </nav>
        <div className="flex items-center gap-3">
          <ThemeToggle />
          <Button href="/#contact" size="sm" className="hidden sm:inline-flex">Get Free Audit</Button>
          <button type="button" aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open} onClick={() => setOpen((v) => !v)}
            className="grid w-10 h-10 border rounded-lg place-items-center border-line lg:hidden">
            {open ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </Container>
      {open && (
        <div className="border-t bg-paper border-line lg:hidden">
          <Container className="flex flex-col gap-1 py-4">
            {siteConfig.nav.map((l) => (
              <Link key={l.href} href={l.href} onClick={() => setOpen(false)} className="px-3 py-3 text-lg font-semibold rounded-soft hover:bg-surface">{l.label}</Link>
            ))}
            <div className="flex items-center justify-between gap-3 mt-3">
              <Button href="/#contact" onClick={() => setOpen(false)}>Get Free Audit</Button>
            </div>
          </Container>
        </div>
      )}
    </header>
  );
}
