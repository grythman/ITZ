
"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { 
  Briefcase, 
  Users, 
  PlusCircle, 
  LayoutDashboard, 
  LogOut,
  Menu,
  X,
  Sparkles,
  TrendingUp
} from "lucide-react";
import { useState } from "react";
import { cn } from "@/lib/utils";
import { ProBadge } from "@/components/premium/ProBadge";

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  // Mock auth state
  const isLoggedIn = true; 
  const isPremium = false;
  const role = "freelancer";

  return (
    <nav className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          <div className="flex items-center gap-8">
            <Link href="/" className="flex items-center gap-2">
              <div className="bg-primary text-primary-foreground p-1.5 rounded-lg font-headline font-bold text-xl">IZ</div>
              <span className="font-headline font-bold text-2xl tracking-tight hidden sm:inline-block">ITZuun</span>
            </Link>
            
            <div className="hidden md:flex items-center gap-6">
              <Link href="/projects" className="text-sm font-medium hover:text-primary transition-colors flex items-center gap-1.5">
                <Briefcase className="w-4 h-4" />
                Browse Projects
              </Link>
              <Link href="/freelancers" className="text-sm font-medium hover:text-primary transition-colors flex items-center gap-1.5">
                <Users className="w-4 h-4" />
                Find Freelancers
              </Link>
            </div>
          </div>

          <div className="hidden md:flex items-center gap-4">
            {isLoggedIn ? (
              <>
                {role === "freelancer" && (
                  <>
                    {!isPremium ? (
                      <Link href="/pricing">
                        <Button variant="ghost" size="sm" className="text-emerald-600 hover:text-emerald-700 hover:bg-emerald-50 gap-1.5 font-bold">
                          <Sparkles className="w-3.5 h-3.5 fill-current" />
                          Go PRO
                        </Button>
                      </Link>
                    ) : (
                      <ProBadge className="h-7" />
                    )}
                    <Link href="/dashboard/freelancer/growth">
                      <Button variant="ghost" size="sm" className="gap-2">
                        <TrendingUp className="w-4 h-4" />
                        Growth
                      </Button>
                    </Link>
                  </>
                )}
                <Link href={role === "client" ? "/dashboard/client" : "/dashboard/freelancer"}>
                  <Button variant="ghost" size="sm" className="gap-2">
                    <LayoutDashboard className="w-4 h-4" />
                    Dashboard
                  </Button>
                </Link>
                <Button variant="outline" size="sm" className="gap-2">
                  <LogOut className="w-4 h-4" />
                  Logout
                </Button>
              </>
            ) : (
              <>
                <Link href="/auth/login">
                  <Button variant="ghost" size="sm">Login</Button>
                </Link>
                <Link href="/auth/register">
                  <Button size="sm">Join ITZuun</Button>
                </Link>
              </>
            )}
            <Link href="/projects/new">
              <Button size="sm" variant="secondary" className="gap-2 font-semibold">
                <PlusCircle className="w-4 h-4" />
                Post Project
              </Button>
            </Link>
          </div>

          <div className="md:hidden">
            <Button variant="ghost" size="icon" onClick={() => setIsOpen(!isOpen)}>
              {isOpen ? <X /> : <Menu />}
            </Button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden border-t bg-background p-4 flex flex-col gap-4">
          <Link href="/projects" className="text-sm font-medium p-2 hover:bg-muted rounded-md" onClick={() => setIsOpen(false)}>Browse Projects</Link>
          <Link href="/freelancers" className="text-sm font-medium p-2 hover:bg-muted rounded-md" onClick={() => setIsOpen(false)}>Find Freelancers</Link>
          <div className="border-t pt-4 flex flex-col gap-2">
            {!isPremium && role === "freelancer" && (
              <Link href="/pricing" onClick={() => setIsOpen(false)}>
                <Button className="w-full justify-start gap-2 bg-emerald-600">
                  <Sparkles className="w-4 h-4 fill-current" />
                  Go PRO
                </Button>
              </Link>
            )}
            <Link href="/auth/login" onClick={() => setIsOpen(false)}>
              <Button variant="ghost" className="w-full justify-start">Login</Button>
            </Link>
            <Link href="/auth/register" onClick={() => setIsOpen(false)}>
              <Button className="w-full justify-start">Join ITZuun</Button>
            </Link>
            <Link href="/projects/new" onClick={() => setIsOpen(false)}>
              <Button variant="secondary" className="w-full justify-start gap-2">
                <PlusCircle className="w-4 h-4" />
                Post Project
              </Button>
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
}
