"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { useTheme } from "next-themes";
import {
  Building2,
  LayoutDashboard,
  Menu,
  Moon,
  Search,
  ShieldCheck,
  Settings,
  Sparkles,
  Sun,
  Users,
} from "lucide-react";

import { BrandMark } from "@/components/brand-mark";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Sheet, SheetContent, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { cn } from "@/lib/utils";

const NAV = [
  { href: "/", label: "Dashboard", icon: LayoutDashboard },
  { href: "/properties", label: "Properties", icon: Building2 },
  { href: "/households", label: "Households", icon: Users },
  { href: "/assistant", label: "AI Assistant", icon: Sparkles },
  { href: "/responsible-use", label: "Data & Privacy", icon: ShieldCheck },
  { href: "/settings", label: "Settings", icon: Settings },
];

function NavLinks({ onNavigate }: { onNavigate?: () => void }) {
  const pathname = usePathname();

  return (
    <nav className="flex flex-col gap-1 px-3" aria-label="Primary">
      {NAV.map(({ href, label, icon: Icon }) => {
        const active = pathname === href;
        return (
          <Link
            key={href}
            href={href}
            onClick={onNavigate}
            aria-current={active ? "page" : undefined}
            className={cn(
              "flex items-center gap-3 rounded-md px-3 py-2 text-sm font-medium transition-colors",
              "focus-visible:ring-ring/50 focus-visible:outline-none focus-visible:ring-[3px]",
              active
                ? "bg-sidebar-accent text-sidebar-accent-foreground shadow-sm"
                : "text-muted-foreground hover:bg-sidebar-accent/60 hover:text-sidebar-accent-foreground",
            )}
          >
            <Icon className="size-4 shrink-0" aria-hidden />
            {label}
          </Link>
        );
      })}
    </nav>
  );
}

function Brand() {
  return (
    <div className="flex items-center gap-2.5 px-6 py-5">
      {/* White tile in both themes: it keeps the navy bars legible against the
          dark sidebar without recoloring the mark, and echoes the white active
          nav chip. */}
      <div className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-white p-1.5 shadow-sm ring-1 ring-black/5">
        <BrandMark className="w-full" />
      </div>
      <div className="leading-tight">
        <div className="text-sm font-semibold">Opportunity Home</div>
        <div className="text-muted-foreground text-xs">Housing Stability AI</div>
      </div>
    </div>
  );
}

function SidebarFooter() {
  return (
    <div className="mt-auto px-6 py-5">
      <div className="text-muted-foreground text-xs leading-relaxed">
        <span className="text-foreground font-medium">Prototype build</span>
        <br />
        Scored through Jun 30, 2026
      </div>
    </div>
  );
}

function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme();

  // Label and icon stay static across SSR; the icon swap is CSS-driven so the
  // markup never depends on client-only theme state.
  return (
    <Button
      variant="ghost"
      size="icon"
      onClick={() => setTheme(resolvedTheme === "dark" ? "light" : "dark")}
      aria-label="Toggle light and dark theme"
    >
      <Sun className="size-4 dark:hidden" aria-hidden />
      <Moon className="hidden size-4 dark:block" aria-hidden />
    </Button>
  );
}

export function AppShell({ children }: { children: React.ReactNode }) {
  const [open, setOpen] = useState(false);

  return (
    <div className="bg-background flex min-h-svh">
      <aside className="bg-sidebar border-sidebar-border hidden w-64 shrink-0 flex-col border-r lg:flex">
        <Brand />
        <NavLinks />
        <SidebarFooter />
      </aside>

      <div className="relative flex min-w-0 flex-1 flex-col">
        {/* Tint fades from the header into the page plane — no hard masthead
            edge to compete with the card borders directly below it. */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-x-0 top-0 h-80 bg-linear-to-b from-[var(--wash)] to-transparent"
        />

        <header className="bg-[var(--wash)]/85 supports-[backdrop-filter]:bg-[var(--wash)]/70 sticky top-0 z-30 flex h-16 items-center gap-3 border-b px-4 backdrop-blur sm:px-6">
          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" className="lg:hidden" aria-label="Open navigation">
                <Menu className="size-5" aria-hidden />
              </Button>
            </SheetTrigger>
            <SheetContent side="left" className="w-64 p-0">
              <SheetTitle className="sr-only">Navigation</SheetTitle>
              <div className="flex h-full flex-col">
                <Brand />
                <NavLinks onNavigate={() => setOpen(false)} />
                <SidebarFooter />
              </div>
            </SheetContent>
          </Sheet>

          <div className="relative hidden max-w-sm flex-1 sm:block">
            <Search
              className="text-muted-foreground pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2"
              aria-hidden
            />
            <Input
              type="search"
              placeholder="Search households or properties"
              aria-label="Search households or properties"
              className="pl-9"
            />
          </div>

          <div className="ml-auto flex items-center gap-2">
            <Badge variant="secondary" className="hidden font-normal sm:inline-flex">
              Demo data
            </Badge>
            <ThemeToggle />
            <Avatar className="size-8">
              <AvatarFallback className="text-xs">JG</AvatarFallback>
            </Avatar>
          </div>
        </header>

        <main className="relative min-w-0 flex-1 px-4 py-6 sm:px-6 lg:px-8">
          {children}
        </main>
      </div>
    </div>
  );
}
