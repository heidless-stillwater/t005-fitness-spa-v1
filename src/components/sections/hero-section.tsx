import Image from "next/image";
import { Button } from "@/components/ui/button";
import Link from "next/link";

export default function HeroSection() {
  return (
    <section id="home" className="relative w-full h-[90vh] min-h-[600px] flex items-center justify-center">
      <Image
        src="https://placehold.co/1920x1080.png"
        layout="fill"
        objectFit="cover"
        alt="A person working out in a modern gym"
        className="z-0"
        data-ai-hint="fitness workout"
        priority
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-black/30" />
      <div className="relative z-10 text-center text-white p-4">
        <h1 className="text-5xl md:text-7xl font-bold font-headline tracking-tight text-shadow-lg">
          Transform Your Body, Elevate Your Life
        </h1>
        <p className="mt-4 text-lg md:text-xl max-w-3xl mx-auto text-shadow">
          Achieve your peak potential with personalized coaching designed to deliver real, lasting results.
        </p>
        <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
          <Button asChild size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground text-lg px-8 py-6">
            <Link href="#contact">Book Consultation</Link>
          </Button>
          <Button asChild size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-black bg-transparent text-lg px-8 py-6">
            <Link href="#about">Learn More</Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
