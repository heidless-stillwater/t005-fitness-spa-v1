import { Button } from "@/components/ui/button";
import Link from "next/link";

export default function CtaSection() {
  return (
    <section className="py-20 md:py-28 bg-primary text-primary-foreground">
      <div className="container mx-auto text-center px-4">
        <h2 className="text-4xl md:text-5xl font-bold font-headline">Ready to Transform Your Life?</h2>
        <p className="mt-4 text-lg text-primary-foreground/80 max-w-2xl mx-auto">
          Join 100+ satisfied clients on the path to a healthier, stronger you. Your journey to greatness starts with a single step.
        </p>
        <div className="mt-8 flex justify-center gap-4 flex-wrap">
          <Button asChild size="lg" variant="secondary" className="text-lg px-8 py-6">
            <Link href="#contact">Book Free Consultation</Link>
          </Button>
          <Button asChild size="lg" variant="outline" className="text-lg px-8 py-6 text-white border-white hover:bg-white hover:text-primary">
            <Link href="#contact">Start Your Journey Today</Link>
          </Button>
        </div>
        <div className="mt-8 text-lg">
          Or call us at <a href="tel:1234567890" className="font-semibold hover:underline">1234 567 890</a>
        </div>
      </div>
    </section>
  );
}
