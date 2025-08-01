'use server';

/**
 * @fileOverview This file implements the Genkit flow for providing personalized fitness tips based on user input.
 *
 * It defines:
 * - `personalizedFitnessTips`: The main function to generate personalized fitness tips.
 * - `PersonalizedFitnessTipsInput`: The input type for the personalizedFitnessTips function.
 * - `PersonalizedFitnessTipsOutput`: The output type for the personalizedFitnessTips function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const PersonalizedFitnessTipsInputSchema = z.object({
  goals: z.string().describe('Your fitness goals (e.g., lose weight, build muscle, improve endurance).'),
  fitnessLevel: z.enum(['Beginner', 'Intermediate', 'Advanced']).describe('Your current fitness level.'),
  preferences: z.string().describe('Your workout and nutrition preferences (e.g., gym workouts, home workouts, vegan, keto).'),
});
export type PersonalizedFitnessTipsInput = z.infer<typeof PersonalizedFitnessTipsInputSchema>;

const PersonalizedFitnessTipsOutputSchema = z.object({
  workoutRoutine: z.string().describe('A personalized workout routine based on your goals, fitness level, and preferences.'),
  nutritionAdvice: z.string().describe('Personalized nutrition advice to support your fitness goals.'),
  recoveryTips: z.string().describe('Tips for recovery and injury prevention.'),
  motivationStrategies: z.string().describe('Motivation strategies to help you stay on track.'),
});
export type PersonalizedFitnessTipsOutput = z.infer<typeof PersonalizedFitnessTipsOutputSchema>;

export async function personalizedFitnessTips(input: PersonalizedFitnessTipsInput): Promise<PersonalizedFitnessTipsOutput> {
  return personalizedFitnessTipsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'personalizedFitnessTipsPrompt',
  input: {schema: PersonalizedFitnessTipsInputSchema},
  output: {schema: PersonalizedFitnessTipsOutputSchema},
  prompt: `You are a personal fitness coach. A user will provide you with their fitness goals, fitness level, and preferences.  Based on their input, provide personalized recommendations for workout routines, nutrition advice, recovery tips, and motivation strategies. Keep the tone motivational and encouraging.

Fitness Goals: {{{goals}}}
Fitness Level: {{{fitnessLevel}}}
Preferences: {{{preferences}}}

Workout Routine: 
Nutrition Advice:
Recovery Tips:
Motivation Strategies:`,
});

const personalizedFitnessTipsFlow = ai.defineFlow(
  {
    name: 'personalizedFitnessTipsFlow',
    inputSchema: PersonalizedFitnessTipsInputSchema,
    outputSchema: PersonalizedFitnessTipsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
