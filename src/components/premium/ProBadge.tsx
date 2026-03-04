
"use client";

import { Badge } from "@/components/ui/badge";
import { Sparkles } from "lucide-react";
import { cn } from "@/lib/utils";

export function ProBadge({ className }: { className?: string }) {
  return (
    <Badge 
      variant="secondary" 
      className={cn(
        "bg-emerald-500/10 text-emerald-600 hover:bg-emerald-500/20 border-emerald-500/20 gap-1 py-1 font-bold tracking-wide",
        className
      )}
    >
      <Sparkles className="w-3 h-3 fill-current" />
      PRO
    </Badge>
  );
}
