"use client";

import { Navbar } from "@/components/layout/Navbar";
import { Button } from "@/components/ui/button";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { 
  PlusCircle, 
  Briefcase, 
  MessageSquare, 
  ShieldCheck, 
  CheckCircle2,
  Clock,
  ExternalLink
} from "lucide-react";
import Link from "next/link";

export default function ClientDashboard() {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      <main className="container mx-auto px-4 py-8">
        <div className="flex flex-col gap-8">
          {/* Header */}
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <h1 className="text-3xl font-headline font-bold">Client Dashboard</h1>
              <p className="text-muted-foreground">Manage your projects and hired freelancers</p>
            </div>
            <Link href="/projects/new">
              <Button variant="secondary" className="gap-2">
                <PlusCircle className="w-4 h-4" />
                Post New Project
              </Button>
            </Link>
          </div>

          {/* Stats Summary */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            {[
              { label: "Active Projects", value: "2", icon: Briefcase, color: "text-blue-500" },
              { label: "Unread Messages", value: "5", icon: MessageSquare, color: "text-amber-500" },
              { label: "Escrow Held", value: "$3,400", icon: ShieldCheck, color: "text-green-500" },
              { label: "Completed", value: "12", icon: CheckCircle2, color: "text-primary" },
            ].map((stat, i) => (
              <Card key={i}>
                <CardContent className="p-6 flex items-center justify-between">
                  <div>
                    <p className="text-xs text-muted-foreground uppercase font-bold tracking-wider">{stat.label}</p>
                    <p className="text-2xl font-bold">{stat.value}</p>
                  </div>
                  <div className={`p-3 rounded-xl bg-muted/50 ${stat.color}`}>
                    <stat.icon className="w-6 h-6" />
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Main Content Tabs */}
          <Tabs defaultValue="projects" className="w-full">
            <TabsList className="grid w-full grid-cols-3 max-w-md">
              <TabsTrigger value="projects">My Projects</TabsTrigger>
              <TabsTrigger value="escrow">Escrow & Billing</TabsTrigger>
              <TabsTrigger value="settings">Profile</TabsTrigger>
            </TabsList>
            
            <TabsContent value="projects" className="mt-6">
              <div className="grid gap-4">
                {[
                  { title: "React E-commerce Platform", status: "In Progress", bids: "8 Proposals", date: "Started Jan 12, 2024" },
                  { title: "Mobile Delivery App Design", status: "Open", bids: "14 Proposals", date: "Posted Jan 15, 2024" },
                ].map((p, i) => (
                  <Card key={i} className="hover:border-primary transition-colors">
                    <CardContent className="p-6 flex flex-col md:flex-row md:items-center justify-between gap-4">
                      <div className="flex items-start gap-4">
                        <div className="p-3 bg-muted rounded-lg">
                          <Briefcase className="w-6 h-6 text-muted-foreground" />
                        </div>
                        <div>
                          <h3 className="font-bold text-lg">{p.title}</h3>
                          <div className="flex items-center gap-3 mt-1">
                            <Badge variant={p.status === "Open" ? "default" : "secondary"}>{p.status}</Badge>
                            <span className="text-sm text-muted-foreground flex items-center gap-1">
                              <Clock className="w-3 h-3" />
                              {p.date}
                            </span>
                          </div>
                        </div>
                      </div>
                      <div className="flex items-center gap-4">
                        <div className="text-right hidden sm:block">
                          <p className="text-sm font-bold">{p.bids}</p>
                          <p className="text-xs text-muted-foreground">Recent activity</p>
                        </div>
                        <Button variant="outline" size="sm" className="gap-2">
                          Manage
                          <ExternalLink className="w-4 h-4" />
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </TabsContent>

            <TabsContent value="escrow" className="mt-6">
              <Card>
                <CardHeader>
                  <CardTitle>Recent Escrow Transactions</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="rounded-md border">
                    <div className="p-4 bg-muted/50 border-b grid grid-cols-4 text-xs font-bold uppercase tracking-wider text-muted-foreground">
                      <div>Project</div>
                      <div>Amount</div>
                      <div>Status</div>
                      <div className="text-right">Action</div>
                    </div>
                    <div className="p-4 grid grid-cols-4 items-center text-sm border-b">
                      <div className="font-medium">React E-commerce</div>
                      <div className="font-bold">$1,250</div>
                      <div><Badge className="bg-yellow-500 hover:bg-yellow-600">Held</Badge></div>
                      <div className="text-right"><Button size="sm" variant="outline">Details</Button></div>
                    </div>
                    <div className="p-4 grid grid-cols-4 items-center text-sm">
                      <div className="font-medium">Logo Design</div>
                      <div className="font-bold">$150</div>
                      <div><Badge className="bg-green-500 hover:bg-green-600">Released</Badge></div>
                      <div className="text-right"><Button size="sm" variant="outline">Invoice</Button></div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </div>
      </main>
    </div>
  );
}