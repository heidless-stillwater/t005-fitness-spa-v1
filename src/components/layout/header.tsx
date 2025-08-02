"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger, SheetClose } from "@/components/ui/sheet";
import { Menu, Phone } from "lucide-react";
import { Logo } from "@/components/icons";
import { cn } from "@/lib/utils";
import { ThemeSwitcher } from "@/components/layout/theme-switcher";

const navLinks = [
  { name: "About", href: "#about" },
  { name: "Services", href: "#services" },
  { name: "AI Tips", href: "#ai-tips" },
  { name: "Testimonials", href: "#testimonials" },
  { name: "Contact", href: "#contact" },
];

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={cn(
        "sticky top-0 z-50 w-full transition-all duration-300",
        isScrolled ? "bg-card shadow-md" : "bg-black/50 backdrop-blur-sm"
      )}
    >
      <div className="container mx-auto flex h-20 items-center justify-between px-4 md:px-6">
        <Link href="#home" className="flex items-center gap-2" prefetch={false}>
          <Logo className={cn("h-8 w-8 text-primary")} />
          <span className={cn("text-2xl font-bold font-headline", isScrolled ? "text-foreground" : "text-white")}>
            Elevate Fitness
          </span>
        </Link>
        <nav className="hidden items-center gap-6 md:flex">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              className={cn("text-sm font-medium transition-colors hover:text-primary", isScrolled ? "text-foreground" : "text-white")}
              prefetch={false}
            >
              {link.name}
            </Link>
          ))}
        </nav>
        <div className="hidden items-center gap-4 md:flex">
          <a href="tel:1234567890" className={cn("flex items-center gap-2 text-sm font-medium", isScrolled ? "text-foreground" : "text-white")}>
            <Phone className="h-4 w-4" />
            1234 567 890
          </a>
          <Button asChild variant="secondary">
            <Link href="#contact">Start Here</Link>
          </Button>
          <ThemeSwitcher />
        </div>
        <Sheet>
          <SheetTrigger asChild>
            <Button variant="ghost" size="icon" className="md:hidden text-white hover:text-white/80">
              <Menu className={cn("h-6 w-6")} />
              <span className="sr-only">Toggle navigation menu</span>
            </Button>
          </SheetTrigger>
          <SheetContent side="right">
            <div className="grid gap-4 p-4">
              <Link href="#home" className="flex items-center gap-2" prefetch={false}>
                <Logo className="h-8 w-8 text-primary" />
                <span className="text-xl font-bold font-headline">Elevate Fitness</span>
              </Link>
              <nav className="grid gap-2">
                {navLinks.map((link) => (
                    <SheetClose key={link.name} asChild>
                        <Link
                            href={link.href}
                            className="text-lg font-medium transition-colors hover:text-primary"
                            prefetch={false}
                        >
                            {link.name}
                        </Link>
                    </SheetClose>
                ))}
              </nav>
              <div className="grid gap-4">
                 <a href="tel:1234567890" className="flex items-center gap-2 text-md font-medium">
                    <Phone className="h-4 w-4" />
                    1234 567 890
                </a>
                <Button asChild variant="secondary">
                    <SheetClose asChild>
                        <Link href="#contact">Start Here</Link>
                    </SheetClose>
                </Button>
                <ThemeSwitcher />
              </div>
            </div>
          </SheetContent>
        </Sheet>
      </div>
    </header>
  );
}
