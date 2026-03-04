
"use client";

import { Navbar } from "@/components/layout/Navbar";
import { Card, CardHeader, CardTitle, CardContent, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { 
  TrendingUp, 
  Users, 
  Target, 
  Eye, 
  Sparkles,
  Lock,
  ArrowUpRight,
  ChevronRight
} from "lucide-react";
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  LineChart,
  Line
} from "recharts";
import { ProBadge } from "@/components/premium/ProBadge";
import Link from "next/link";
import { cn } from "@/lib/utils";

const VIEW_DATA = [
  { day: 'Mon', views: 12 },
  { day: 'Tue', views: 19 },
  { day: 'Wed', views: 32 },
  { day: 'Thu', views: 24 },
  { day: 'Fri', views: 45 },
  { day: 'Sat', views: 28 },
  { day: 'Sun', views: 15 },
];

export default function GrowthDashboard() {
  const isPremium = false; // Toggle this to see locked/unlocked state

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      <main className="container mx-auto px-4 py-8 max-w-6xl">
        <div className="flex flex-col gap-8">
          {/* Header */}
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <div className="flex items-center gap-2 mb-1">
                <h1 className="text-3xl font-headline font-bold">Growth Dashboard</h1>
                {isPremium && <ProBadge />}
              </div>
              <p className="text-muted-foreground">Track your visibility and proposal performance</p>
            </div>
            {!isPremium && (
              <Link href="/pricing">
                <Button className="bg-emerald-600 hover:bg-emerald-700 gap-2 font-bold shadow-lg">
                  <Sparkles className="w-4 h-4 fill-current" />
                  Unlock PRO Analytics
                </Button>
              </Link>
            )}
          </div>

          {/* Stats Summary */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            {[
              { label: "Profile Views", value: "148", growth: "+12%", icon: Eye, color: "text-blue-500" },
              { label: "Proposal Win Rate", value: "24%", growth: "+3%", icon: Target, color: "text-purple-500" },
              { label: "Ranking", value: "Top 15%", growth: "↑ 2%", icon: TrendingUp, color: "text-emerald-500" },
              { label: "Search Imp.", value: "1,240", growth: "+5%", icon: Users, color: "text-amber-500" },
            ].map((stat, i) => (
              <Card key={i} className="relative overflow-hidden">
                {!isPremium && i > 0 && (
                  <div className="absolute inset-0 bg-background/60 backdrop-blur-[2px] z-10 flex flex-col items-center justify-center p-4 text-center">
                    <Lock className="w-4 h-4 text-muted-foreground mb-1" />
                    <span className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground">PRO Only</span>
                  </div>
                )}
                <CardContent className="p-6">
                  <div className="flex items-center justify-between mb-2">
                    <p className="text-xs text-muted-foreground font-bold uppercase tracking-wider">{stat.label}</p>
                    <stat.icon className={cn("w-4 h-4 opacity-50", stat.color)} />
                  </div>
                  <div className="flex items-baseline gap-2">
                    <h2 className="text-2xl font-bold">{stat.value}</h2>
                    <span className="text-[10px] text-emerald-600 font-bold bg-emerald-50 px-1.5 py-0.5 rounded flex items-center">
                      <ArrowUpRight className="w-2.5 h-2.5 mr-0.5" />
                      {stat.growth}
                    </span>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Charts Row */}
          <div className="grid lg:grid-cols-2 gap-8">
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Profile Views (7 Days)</CardTitle>
                <CardDescription>Daily unique visitors to your profile</CardDescription>
              </CardHeader>
              <CardContent className="h-[250px] pt-4">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={VIEW_DATA}>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="hsl(var(--muted))" />
                    <XAxis dataKey="day" axisLine={false} tickLine={false} tick={{ fontSize: 12 }} />
                    <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 12 }} />
                    <Tooltip 
                      contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }}
                      cursor={{ fill: 'hsl(var(--primary)/0.05)' }}
                    />
                    <Bar dataKey="views" fill="hsl(var(--primary))" radius={[4, 4, 0, 0]} barSize={32} />
                  </BarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            <Card className="relative overflow-hidden">
              {!isPremium && (
                <div className="absolute inset-0 bg-background/80 backdrop-blur-sm z-10 flex flex-col items-center justify-center p-8 text-center space-y-4">
                  <div className="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center">
                    <Lock className="w-8 h-8" />
                  </div>
                  <div className="space-y-2">
                    <h3 className="text-xl font-bold">Proposal Win Rate Trends</h3>
                    <p className="text-sm text-muted-foreground max-w-xs">
                      Unlock advanced performance tracking to see how you compare to other top freelancers.
                    </p>
                  </div>
                  <Link href="/pricing">
                    <Button variant="outline" className="gap-2 font-bold">
                      Upgrade to PRO
                      <ChevronRight className="w-4 h-4" />
                    </Button>
                  </Link>
                </div>
              )}
              <CardHeader>
                <CardTitle className="text-lg">Win Rate Percentile</CardTitle>
                <CardDescription>How you rank against your competition</CardDescription>
              </CardHeader>
              <CardContent className="h-[250px] pt-4">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={VIEW_DATA}>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} />
                    <XAxis dataKey="day" hide />
                    <YAxis hide />
                    <Line type="monotone" dataKey="views" stroke="hsl(var(--primary))" strokeWidth={3} dot={false} />
                  </LineChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </div>

          {/* Tips Section */}
          <Card className="border-emerald-500/20 bg-emerald-500/[0.03]">
            <CardContent className="p-8 flex flex-col md:flex-row items-center gap-8">
              <div className="flex-1 space-y-4">
                <div className="inline-flex items-center gap-2 px-3 py-1 bg-emerald-500 text-white text-[10px] font-bold rounded-full uppercase tracking-widest">
                  <Sparkles className="w-3 h-3 fill-current" />
                  Pro Tip
                </div>
                <h2 className="text-2xl font-bold">Boost Your Visibility by 40%</h2>
                <p className="text-muted-foreground max-w-2xl leading-relaxed">
                  Freelancers with a completed portfolio and at least 3 verified skills are 2.5x more likely to be found in search. Premium users can also use the **One-Click Boost** to stay at the top of their category for 24 hours.
                </p>
                <div className="flex gap-4">
                  <Button variant="secondary" className="font-bold">Update Portfolio</Button>
                  {isPremium && <Button className="bg-emerald-600 hover:bg-emerald-700 font-bold">Activate 24h Boost</Button>}
                </div>
              </div>
              <div className="hidden lg:block w-48 h-48 bg-emerald-500/10 rounded-full flex items-center justify-center p-8">
                <Target className="w-full h-full text-emerald-600 opacity-20" />
              </div>
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  );
}
