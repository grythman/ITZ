"use client";

import { Navbar } from "@/components/layout/Navbar";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { 
  Search, 
  Star, 
  ShieldCheck, 
  MapPin, 
  DollarSign,
  Filter
} from "lucide-react";
import Link from "next/link";

const MOCK_FREELANCERS = [
  {
    id: "1",
    name: "Bat-Erdene P.",
    title: "Senior Full Stack Engineer",
    avatar: "https://picsum.photos/seed/bat1/100/100",
    rating: 4.9,
    reviews: 24,
    location: "Ulaanbaatar, MN",
    hourlyRate: 45,
    isVerified: true,
    skills: ["React", "Node.js", "PostgreSQL", "AWS"]
  },
  {
    id: "2",
    name: "Saruul T.",
    title: "UI/UX Designer & Brand Strategist",
    avatar: "https://picsum.photos/seed/saruul1/100/100",
    rating: 5.0,
    reviews: 18,
    location: "Ulaanbaatar, MN",
    hourlyRate: 35,
    isVerified: true,
    skills: ["Figma", "Adobe XD", "Design Systems", "Webflow"]
  },
  {
    id: "3",
    name: "Ganbaatar O.",
    title: "Python & Data Science Expert",
    avatar: "https://picsum.photos/seed/gan1/100/100",
    rating: 4.7,
    reviews: 12,
    location: "Darkhan, MN",
    hourlyRate: 40,
    isVerified: false,
    skills: ["Python", "Django", "Pandas", "PyTorch"]
  }
];

export default function FreelancersPage() {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      <main className="container mx-auto px-4 py-8">
        <div className="flex flex-col gap-8">
          {/* Header */}
          <div>
            <h1 className="text-4xl font-headline font-bold">Find Local Experts</h1>
            <p className="text-muted-foreground">The best Mongolian IT professionals, all in one place</p>
          </div>

          {/* Search */}
          <div className="flex flex-col md:flex-row gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground w-4 h-4" />
              <Input placeholder="Search by name, skill, or role..." className="pl-10 h-12" />
            </div>
            <Button variant="outline" className="h-12 gap-2">
              <Filter className="w-4 h-4" />
              Advanced Filters
            </Button>
          </div>

          {/* Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {MOCK_FREELANCERS.map((freelancer) => (
              <Card key={freelancer.id} className="group hover:border-primary transition-all overflow-hidden shadow-sm">
                <CardContent className="p-6">
                  <div className="flex items-start justify-between mb-4">
                    <Avatar className="w-20 h-20 border-2 border-background shadow-md">
                      <AvatarImage src={freelancer.avatar} alt={freelancer.name} />
                      <AvatarFallback>{freelancer.name.substring(0, 2)}</AvatarFallback>
                    </Avatar>
                    {freelancer.isVerified && (
                      <Badge className="bg-primary/10 text-primary hover:bg-primary/10 border-none gap-1 py-1">
                        <ShieldCheck className="w-3 h-3" />
                        Verified
                      </Badge>
                    )}
                  </div>
                  
                  <div className="mb-4">
                    <h3 className="text-xl font-bold group-hover:text-primary transition-colors">{freelancer.name}</h3>
                    <p className="text-sm font-medium text-muted-foreground">{freelancer.title}</p>
                  </div>

                  <div className="flex items-center gap-4 text-sm mb-6">
                    <div className="flex items-center text-amber-500 font-bold">
                      <Star className="w-4 h-4 fill-current mr-1" />
                      {freelancer.rating}
                      <span className="text-muted-foreground font-normal ml-1">({freelancer.reviews})</span>
                    </div>
                    <div className="flex items-center text-muted-foreground">
                      <MapPin className="w-3 h-3 mr-1" />
                      {freelancer.location}
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-1.5 mb-6">
                    {freelancer.skills.map(skill => (
                      <Badge key={skill} variant="secondary" className="text-[10px] font-bold">
                        {skill}
                      </Badge>
                    ))}
                  </div>

                  <div className="pt-6 border-t flex items-center justify-between">
                    <div>
                      <span className="text-xs text-muted-foreground font-bold uppercase tracking-widest">Rate</span>
                      <div className="flex items-center text-lg font-bold">
                        <DollarSign className="w-4 h-4" />
                        {freelancer.hourlyRate}/hr
                      </div>
                    </div>
                    <Link href={`/freelancers/${freelancer.id}`}>
                      <Button variant="outline" size="sm">View Profile</Button>
                    </Link>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </main>
    </div>
  );
}