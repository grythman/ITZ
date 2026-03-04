"use client";

import { Navbar } from "@/components/layout/Navbar";
import { Button } from "@/components/ui/button";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Table, TableHeader, TableRow, TableHead, TableBody, TableCell } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { 
  Users, 
  ShieldCheck, 
  DollarSign, 
  AlertCircle,
  TrendingUp,
  Settings,
  MoreVertical
} from "lucide-react";
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer 
} from "recharts";

const DATA = [
  { name: 'Jan', revenue: 4000 },
  { name: 'Feb', revenue: 3000 },
  { name: 'Mar', revenue: 2000 },
  { name: 'Apr', revenue: 2780 },
  { name: 'May', revenue: 1890 },
  { name: 'Jun', revenue: 2390 },
];

export default function AdminDashboard() {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      <main className="container mx-auto px-4 py-8">
        <div className="flex flex-col gap-8">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-headline font-bold">Admin Panel</h1>
              <p className="text-muted-foreground">Platform oversight and control center</p>
            </div>
            <Button variant="outline" size="icon">
              <Settings className="w-5 h-5" />
            </Button>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            {[
              { label: "Total Users", value: "1,240", icon: Users, color: "text-blue-500" },
              { label: "Revenue (12%)", value: "$12,450", icon: TrendingUp, color: "text-green-500" },
              { label: "Held in Escrow", value: "$45,000", icon: ShieldCheck, color: "text-primary" },
              { label: "Open Disputes", value: "3", icon: AlertCircle, color: "text-red-500" },
            ].map((stat, i) => (
              <Card key={i}>
                <CardContent className="p-6 flex items-center justify-between">
                  <div>
                    <p className="text-xs text-muted-foreground font-bold">{stat.label}</p>
                    <p className="text-2xl font-bold">{stat.value}</p>
                  </div>
                  <stat.icon className={`w-8 h-8 ${stat.color} opacity-80`} />
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="grid lg:grid-cols-3 gap-8">
            <Card className="lg:col-span-2">
              <CardHeader>
                <CardTitle>Platform Revenue Growth</CardTitle>
              </CardHeader>
              <CardContent className="h-[300px]">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={DATA}>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} />
                    <XAxis dataKey="name" />
                    <YAxis />
                    <Tooltip />
                    <Bar dataKey="revenue" fill="hsl(var(--primary))" radius={[4, 4, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Verification Queue</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {[
                  { name: "Bolormaa E.", role: "Web Dev", date: "Jan 20" },
                  { name: "Tuguldur S.", role: "Data Scientist", date: "Jan 19" },
                  { name: "Anuujin B.", role: "Mobile Dev", date: "Jan 18" },
                ].map((user, i) => (
                  <div key={i} className="flex items-center justify-between p-3 rounded-lg border bg-muted/30">
                    <div>
                      <p className="font-bold text-sm">{user.name}</p>
                      <p className="text-xs text-muted-foreground">{user.role}</p>
                    </div>
                    <Button size="sm">Review</Button>
                  </div>
                ))}
                <Button variant="ghost" className="w-full text-xs">View all (14)</Button>
              </CardContent>
            </Card>
          </div>

          {/* Transaction Table */}
          <Card>
            <CardHeader>
              <CardTitle>Recent Escrow Activities</CardTitle>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Project</TableHead>
                    <TableHead>Client</TableHead>
                    <TableHead>Freelancer</TableHead>
                    <TableHead>Amount</TableHead>
                    <TableHead>Fee (12%)</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead className="text-right">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {[
                    { id: 1, project: "React ERP", client: "MCS Group", pro: "Bat-Erdene", amount: 5000, fee: 600, status: "held" },
                    { id: 2, project: "Logo Design", client: "Baking Co", pro: "Saruul", amount: 200, fee: 24, status: "released" },
                    { id: 3, project: "Flutter App", client: "TransPost", pro: "Munkh", amount: 3500, fee: 420, status: "disputed" },
                  ].map((row) => (
                    <TableRow key={row.id}>
                      <TableCell className="font-medium">{row.project}</TableCell>
                      <TableCell>{row.client}</TableCell>
                      <TableCell>{row.pro}</TableCell>
                      <TableCell className="font-bold">${row.amount}</TableCell>
                      <TableCell className="text-primary font-bold">${row.fee}</TableCell>
                      <TableCell>
                        <Badge variant={row.status === 'released' ? 'outline' : row.status === 'disputed' ? 'destructive' : 'default'}>
                          {row.status}
                        </Badge>
                      </TableCell>
                      <TableCell className="text-right">
                        <Button variant="ghost" size="icon">
                          <MoreVertical className="w-4 h-4" />
                        </Button>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  );
}