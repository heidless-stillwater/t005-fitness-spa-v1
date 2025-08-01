import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Dumbbell, Users, Laptop, Leaf } from "lucide-react";
import Link from "next/link";

const services = [
  {
    icon: Dumbbell,
    name: "Personal Training",
    description: "One-on-one sessions tailored to your specific goals, ensuring maximum results and personalized attention.",
    benefits: ["Customized workout plans", "Technique correction", "Motivation and accountability"],
  },
  {
    icon: Users,
    name: "Group Classes",
    description: "High-energy group workouts that are fun, challenging, and a great way to stay motivated with a community.",
    benefits: ["Community atmosphere", "Variety of classes", "Cost-effective"],
  },
  {
    icon: Laptop,
    name: "Online Coaching",
    description: "Get expert guidance and a personalized fitness plan from anywhere in the world, with regular check-ins.",
    benefits: ["Flexible scheduling", "Location independent", "Digital progress tracking"],
  },
  {
    icon: Leaf,
    name: "Nutrition Planning",
    description: "Fuel your body for success with a custom nutrition plan designed to complement your training and goals.",
    benefits: ["Personalized meal plans", "Supports workout recovery", "Build healthy eating habits"],
  },
];

export default function ServicesSection() {
  return (
    <section id="services" className="py-16 md:py-24 bg-card">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center space-y-3 mb-12">
          <span className="text-sm font-semibold uppercase tracking-wider text-primary">Our Services</span>
          <h2 className="text-4xl md:text-5xl font-bold font-headline">What We Offer</h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            Programs designed to help you achieve your fitness goals, no matter your starting point.
          </p>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service, index) => (
            <Card key={index} className="flex flex-col transform hover:-translate-y-2 transition-transform duration-300 shadow-lg hover:shadow-2xl">
              <CardHeader className="items-center text-center">
                <div className="bg-primary/10 p-4 rounded-full mb-4">
                    <service.icon className="h-10 w-10 text-primary" />
                </div>
                <CardTitle className="font-headline text-2xl">{service.name}</CardTitle>
                <CardDescription className="text-base">{service.description}</CardDescription>
              </CardHeader>
              <CardContent className="flex-grow">
                 <ul className="space-y-2 text-sm text-muted-foreground">
                    {service.benefits.map((benefit) => (
                        <li key={benefit} className="flex items-center gap-2">
                            <Dumbbell className="h-4 w-4 text-vibrant-green" />
                            <span>{benefit}</span>
                        </li>
                    ))}
                 </ul>
              </CardContent>
              <CardFooter>
                 <Button asChild className="w-full" variant="secondary">
                    <Link href="#contact">Learn More</Link>
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
