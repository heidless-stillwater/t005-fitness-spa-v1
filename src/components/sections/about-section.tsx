import Image from "next/image";
import { Card, CardContent } from "@/components/ui/card";
import { CheckCircle, Trophy, Star } from "lucide-react";

const credentials = [
  { icon: Trophy, text: "Certified Personal Trainer (CPT)" },
  { icon: Star, text: "Nutrition Specialist" },
  { icon: CheckCircle, text: "5+ Years of Experience" },
];

export default function AboutSection() {
  return (
    <section id="about" className="py-16 md:py-24 bg-background">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="wow animate__animated animate__fadeInLeft">
            <Image
              src="https://placehold.co/600x700.png"
              width={600}
              height={700}
              alt="Professional headshot of the fitness coach"
              className="rounded-lg shadow-2xl object-cover w-full h-full"
              data-ai-hint="fitness coach"
            />
          </div>
          <div className="space-y-6 wow animate__animated animate__fadeInRight">
            <div className="space-y-3">
              <span className="text-sm font-semibold uppercase tracking-wider text-primary">About Me</span>
              <h2 className="text-4xl md:text-5xl font-bold font-headline">Your Partner in Transformation</h2>
            </div>
            <p className="text-lg text-muted-foreground">
              I'm not just a coach; I'm your dedicated partner in achieving the health and physique you've always dreamed of. My journey into fitness started from a desire to overcome my own health challenges, and now I'm passionate about sharing my knowledge and experience to help you succeed.
            </p>
            <p className="text-lg text-muted-foreground">
              My mission is to provide you with the most effective, science-backed training and nutrition strategies, all while creating a supportive and motivating environment. Together, we'll build sustainable habits for a lifetime of health.
            </p>
            <div>
              <h3 className="text-2xl font-bold font-headline mb-4">Credentials & Expertise</h3>
              <ul className="space-y-3">
                {credentials.map((cred, index) => (
                  <li key={index} className="flex items-center gap-3">
                    <cred.icon className="h-6 w-6 text-vibrant-green" />
                    <span className="font-medium text-lg">{cred.text}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
