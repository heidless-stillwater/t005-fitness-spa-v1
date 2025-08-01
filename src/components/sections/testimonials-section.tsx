"use client";

import { Card, CardContent } from "@/components/ui/card";
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@/components/ui/carousel";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { StarIcon } from "@/components/icons";

const testimonials = [
  {
    name: "Sarah J.",
    avatar: "https://placehold.co/100x100.png",
    aiHint: "woman portrait",
    rating: 5,
    story: "Working with Elevate Fitness completely changed my life. I lost 30 pounds and gained so much confidence. The personalized plan was key to my success!",
  },
  {
    name: "Mike T.",
    avatar: "https://placehold.co/100x100.png",
    aiHint: "man portrait",
    rating: 5,
    story: "As someone who struggled to build muscle, the expert guidance I received was invaluable. I've packed on 15 pounds of lean muscle and feel stronger than ever.",
  },
  {
    name: "Emily R.",
    avatar: "https://placehold.co/100x100.png",
    aiHint: "person portrait",
    rating: 5,
    story: "The online coaching program is fantastic. It fits my busy schedule perfectly, and I've seen incredible results without ever needing to step into a gym.",
  },
    {
    name: "David L.",
    avatar: "https://placehold.co/100x100.png",
    aiHint: "man headshot",
    rating: 5,
    story: "The nutrition planning was a game-changer. I learned so much about food and how to fuel my body properly. Combined with the workouts, the results are amazing.",
  },
];

export default function TestimonialsSection() {
  return (
    <section id="testimonials" className="py-16 md:py-24 bg-card">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center space-y-3 mb-12">
          <span className="text-sm font-semibold uppercase tracking-wider text-primary">Testimonials</span>
          <h2 className="text-4xl md:text-5xl font-bold font-headline">Success Stories from Our Clients</h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            See how we've helped people just like you achieve their fitness dreams.
          </p>
        </div>
        <Carousel
          opts={{
            align: "start",
            loop: true,
          }}
          className="w-full max-w-4xl mx-auto"
        >
          <CarouselContent>
            {testimonials.map((testimonial, index) => (
              <CarouselItem key={index} className="md:basis-1/2 lg:basis-1/2">
                <div className="p-1">
                  <Card className="h-full">
                    <CardContent className="flex flex-col items-center text-center p-8 space-y-4">
                      <Avatar className="w-24 h-24 border-4 border-primary">
                        <AvatarImage src={testimonial.avatar} alt={testimonial.name} data-ai-hint={testimonial.aiHint} />
                        <AvatarFallback>{testimonial.name.charAt(0)}</AvatarFallback>
                      </Avatar>
                      <div className="space-y-1">
                        <h3 className="text-xl font-bold font-headline">{testimonial.name}</h3>
                        <div className="flex justify-center">
                          {[...Array(testimonial.rating)].map((_, i) => (
                            <StarIcon key={i} className="w-5 h-5 text-yellow-400" />
                          ))}
                        </div>
                      </div>
                      <p className="text-muted-foreground text-base leading-relaxed">"{testimonial.story}"</p>
                    </CardContent>
                  </Card>
                </div>
              </CarouselItem>
            ))}
          </CarouselContent>
          <CarouselPrevious />
          <CarouselNext />
        </Carousel>
      </div>
    </section>
  );
}
