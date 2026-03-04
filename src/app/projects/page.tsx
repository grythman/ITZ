"use client";

import { useState } from "react";
import { Navbar } from "@/components/layout/Navbar";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardHeader, CardTitle, CardContent, CardFooter } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { 
  Search, 
  Filter, 
  Clock, 
  DollarSign, 
  Tag, 
  ArrowRight,
  Briefcase
} from "lucide-react";
import Link from "next/link";

const MOCK_PROJECTS = [
  {
    id: "1",
    title: "React E-commerce Platform Development",
    description: "Looking for an experienced React developer to build a modern e-commerce site for a local fashion brand. Integration with local payment gateways needed.",
    budget: 2500,
    timeline: "2 months",
    category: "Web Development",
    status: "open",
    tags: ["React", "TypeScript", "Tailwind", "Node.js"],
    createdAt: "2 hours ago"
  },
  {
    id: "2",
    title: "Mobile App for Logistics Tracking",
    description: "Need a Flutter or React Native developer to create a delivery tracking app for a logistics company based in UB.",
    budget: 1800,
    timeline: "6 weeks",
    category: "Mobile Apps",
    status: "open",
    tags: ["Flutter", "Firebase", "Maps API"],
    createdAt: "5 hours ago"
  },
  {
    id: "3",
    title: "Corporate Identity & UI/UX Design",
    description: "Design project for a new fintech startup. We need a full brand guide and high-fidelity Figma prototypes.",
    budget: 1200,
    timeline: "3 weeks",
    category: "Design",
    status: "open",
    tags: ["Figma", "UI/UX", "Branding"],
    createdAt: "1 day ago"
  }
];

export default function ProjectsPage() {
  const [search, setSearch] = useState("");

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      <main className="container mx-auto px-4 py-8">
        <div className="flex flex-col gap-8">
          {/* Header */}
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <h1 className="text-4xl font-headline font-bold">Browse Open Projects</h1>
              <p className="text-muted-foreground">Find the perfect opportunity for your IT skills</p>
            </div>
            <Link href="/projects/new">
              <Button className="gap-2">
                <Briefcase className="w-4 h-4" />
                Post a Project
              </Button>
            </Link>
          </div>

          {/* Search and Filter */}
          <div className="flex flex-col md:flex-row gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground w-4 h-4" />
              <Input 
                placeholder="Search projects by title, skills, or description..." 
                className="pl-10 h-12"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>
            <Button variant="outline" className="h-12 gap-2">
              <Filter className="w-4 h-4" />
              Filters
            </Button>
          </div>

          {/* Project List */}
          <div className="grid gap-6">
            {MOCK_PROJECTS.map((project) => (
              <Card key={project.id} className="group hover:border-primary transition-all overflow-hidden shadow-sm">
                <div className="flex flex-col md:flex-row">
                  <CardHeader className="flex-1">
                    <div className="flex items-center gap-2 mb-2">
                      <Badge variant="secondary" className="bg-primary/5 text-primary border-primary/10">
                        {project.category}
                      </Badge>
                      <span className="text-xs text-muted-foreground flex items-center gap-1">
                        <Clock className="w-3 h-3" />
                        {project.createdAt}
                      </span>
                    </div>
                    <CardTitle className="text-2xl font-headline group-hover:text-primary transition-colors cursor-pointer">
                      <Link href={`/projects/${project.id}`}>{project.title}</Link>
                    </CardTitle>
                    <p className="text-muted-foreground mt-2 line-clamp-2">
                      {project.description}
                    </p>
                    <div className="flex flex-wrap gap-2 mt-4">
                      {project.tags.map(tag => (
                        <Badge key={tag} variant="outline" className="text-[10px] uppercase font-bold tracking-wider">
                          {tag}
                        </Badge>
                      ))}
                    </div>
                  </CardHeader>
                  <CardContent className="md:w-64 border-t md:border-t-0 md:border-l p-6 bg-muted/20 flex flex-col justify-between">
                    <div className="space-y-4">
                      <div>
                        <span className="text-xs text-muted-foreground uppercase font-bold tracking-tighter">Budget</span>
                        <div className="flex items-center text-2xl font-bold text-foreground">
                          <DollarSign className="w-5 h-5" />
                          {project.budget}
                        </div>
                      </div>
                      <div>
                        <span className="text-xs text-muted-foreground uppercase font-bold tracking-tighter">Timeline</span>
                        <div className="flex items-center text-sm font-medium">
                          {project.timeline}
                        </div>
                      </div>
                    </div>
                    <Link href={`/projects/${project.id}`} className="mt-4 md:mt-0">
                      <Button className="w-full gap-2">
                        View Details
                        <ArrowRight className="w-4 h-4" />
                      </Button>
                    </Link>
                  </CardContent>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </main>
    </div>
  );
}