"use client";

import { useActionState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { PersonalizedFitnessTipsInput, PersonalizedFitnessTipsOutput, personalizedFitnessTips } from "@/ai/flows/personalized-fitness-tips";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Dumbbell, Utensils, HeartPulse, Brain } from "lucide-react";
import { Skeleton } from "@/components/ui/skeleton";

interface AiState {
  data: PersonalizedFitnessTipsOutput | null;
  error: string | null;
}

async function getAITipsAction(prevState: AiState, formData: FormData): Promise<AiState> {
  const inputData = {
    goals: formData.get("goals"),
    fitnessLevel: formData.get("fitnessLevel"),
    preferences: formData.get("preferences"),
  };

  try {
    const result = await personalizedFitnessTips(inputData as PersonalizedFitnessTipsInput);
    return { data: result, error: null };
  } catch (e) {
    console.error(e);
    return { data: null, error: "Sorry, we couldn't generate tips at this time. Please try again later." };
  }
}

function LoadingSkeleton() {
    return (
        <div className="grid md:grid-cols-2 gap-8 mt-12">
            {[...Array(4)].map((_, i) => (
                <Card key={i}>
                    <CardHeader className="flex-row items-center gap-4">
                        <Skeleton className="h-12 w-12 rounded-full" />
                        <div className="space-y-2">
                           <Skeleton className="h-6 w-32" />
                        </div>
                    </CardHeader>
                    <CardContent className="space-y-2">
                       <Skeleton className="h-4 w-full" />
                       <Skeleton className="h-4 w-full" />
                       <Skeleton className="h-4 w-3/4" />
                    </CardContent>
                </Card>
            ))}
        </div>
    )
}

export default function AiProTipsSection() {
  const [state, formAction] = useActionState(getAITipsAction, { data: null, error: null });

  const form = useForm<PersonalizedFitnessTipsInput>({
    resolver: zodResolver(personalizedFitnessTips.inputSchema),
    defaultValues: {
      goals: "",
      fitnessLevel: "Beginner",
      preferences: "",
    },
  });

  const { isSubmitting } = form.formState;

  return (
    <section id="ai-tips" className="py-16 md:py-24 bg-background">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center space-y-3 mb-12 max-w-3xl mx-auto">
          <span className="text-sm font-semibold uppercase tracking-wider text-accent">AI Pro Tips</span>
          <h2 className="text-4xl md:text-5xl font-bold font-headline">Get Personalized Fitness Tips</h2>
          <p className="text-lg text-muted-foreground">
            Use our AI-powered tool to get instant, personalized recommendations for your fitness journey.
          </p>
        </div>
        <Card className="max-w-4xl mx-auto">
          <CardContent className="p-6 md:p-8">
            <Form {...form}>
              <form action={formAction} className="grid md:grid-cols-2 gap-6">
                <FormField
                  control={form.control}
                  name="goals"
                  render={({ field }) => (
                    <FormItem className="md:col-span-2">
                      <FormLabel className="text-lg">Fitness Goals</FormLabel>
                      <FormControl>
                        <Input placeholder="e.g., Lose weight, build muscle, improve endurance" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="fitnessLevel"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-lg">Fitness Level</FormLabel>
                      <Select onValueChange={field.onChange} defaultValue={field.value}>
                        <FormControl>
                          <SelectTrigger>
                            <SelectValue placeholder="Select your fitness level" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          <SelectItem value="Beginner">Beginner</SelectItem>
                          <SelectItem value="Intermediate">Intermediate</SelectItem>
                          <SelectItem value="Advanced">Advanced</SelectItem>
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="preferences"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-lg">Preferences</FormLabel>
                      <FormControl>
                        <Input placeholder="e.g., Home workouts, vegan diet" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <div className="md:col-span-2 text-center">
                  <Button type="submit" size="lg" disabled={isSubmitting} variant="secondary">
                    {isSubmitting ? "Generating..." : "Get My Tips"}
                  </Button>
                </div>
              </form>
            </Form>
          </CardContent>
        </Card>

        {isSubmitting && <LoadingSkeleton />}

        {state.error && <p className="mt-8 text-center text-destructive">{state.error}</p>}
        {state.data && (
          <div className="mt-12">
            <h3 className="text-3xl font-bold font-headline text-center mb-8">Your Personalized Plan</h3>
            <div className="grid md:grid-cols-2 gap-8">
                <Card>
                    <CardHeader className="flex-row items-center gap-4"><Dumbbell className="h-8 w-8 text-primary"/> <CardTitle className="font-headline text-2xl">Workout Routine</CardTitle></CardHeader>
                    <CardContent><p className="text-muted-foreground">{state.data.workoutRoutine}</p></CardContent>
                </Card>
                <Card>
                    <CardHeader className="flex-row items-center gap-4"><Utensils className="h-8 w-8 text-primary"/> <CardTitle className="font-headline text-2xl">Nutrition Advice</CardTitle></CardHeader>
                    <CardContent><p className="text-muted-foreground">{state.data.nutritionAdvice}</p></CardContent>
                </Card>
                <Card>
                    <CardHeader className="flex-row items-center gap-4"><HeartPulse className="h-8 w-8 text-primary"/> <CardTitle className="font-headline text-2xl">Recovery Tips</CardTitle></CardHeader>
                    <CardContent><p className="text-muted-foreground">{state.data.recoveryTips}</p></CardContent>
                </Card>
                <Card>
                    <CardHeader className="flex-row items-center gap-4"><Brain className="h-8 w-8 text-primary"/> <CardTitle className="font-headline text-2xl">Motivation Strategies</CardTitle></CardHeader>
                    <CardContent><p className="text-muted-foreground">{state.data.motivationStrategies}</p></CardContent>
                </Card>
            </div>
            <p className="mt-8 text-sm text-center text-muted-foreground">
              Disclaimer: The tips provided are general advice generated by AI and not a substitute for personal training or medical advice.
            </p>
          </div>
        )}
      </div>
    </section>
  );
}
