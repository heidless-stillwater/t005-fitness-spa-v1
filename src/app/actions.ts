"use server";

import { z } from "zod";
import { personalizedFitnessTips, PersonalizedFitnessTipsInput, PersonalizedFitnessTipsOutput } from "@/ai/flows/personalized-fitness-tips";

const contactFormSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters."),
  email: z.string().email("Please enter a valid email address."),
  phone: z.string().optional(),
  message: z.string().min(10, "Message must be at least 10 characters."),
  goals: z.string().min(5, "Goals must be at least 5 characters."),
});

type FormState = {
  success: boolean;
  message: string;
};

export async function submitContactForm(
  prevState: FormState,
  formData: FormData
): Promise<FormState> {
  const validatedFields = contactFormSchema.safeParse({
    name: formData.get("name"),
    email: formData.get("email"),
    phone: formData.get("phone"),
    message: formData.get("message"),
    goals: formData.get("goals"),
  });

  if (!validatedFields.success) {
    return {
      success: false,
      message: "Please correct the errors in the form.",
    };
  }

  // Here you would typically send an email, e.g., using Resend or Nodemailer
  // For this example, we'll just log to the console and simulate success.
  console.log("Contact form submitted:", validatedFields.data);

  return {
    success: true,
    message: "Thank you for your message! We'll get back to you shortly.",
  };
}
