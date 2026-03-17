'use server';
/**
 * @fileOverview An AI agent that generates marketing testimonials based on product type, user demographics, and desired outcomes.
 *
 * - generateMarketingTestimonial - A function that handles the testimonial generation process.
 * - GenerateMarketingTestimonialInput - The input type for the generateMarketingTestimonial function.
 * - GenerateMarketingTestimonialOutput - The return type for the generateMarketingTestimonial function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const GenerateMarketingTestimonialInputSchema = z.object({
  productType: z
    .string()
    .describe('The type of product for which the testimonial is being generated, e.g., "protein powder", "multivitamin", "sleep aid".'),
  userDemographics: z
    .string()
    .describe('A description of the target user demographics, e.g., "busy professional, 30s, active lifestyle", "senior, 60s, joint pain".'),
  desiredOutcome: z
    .string()
    .describe('The specific outcome or benefit the user achieved, e.g., "increased energy", "better sleep quality", "muscle recovery".'),
});
export type GenerateMarketingTestimonialInput = z.infer<typeof GenerateMarketingTestimonialInputSchema>;

const GenerateMarketingTestimonialOutputSchema = z.object({
  testimonial: z.string().describe('The generated marketing testimonial text.'),
});
export type GenerateMarketingTestimonialOutput = z.infer<typeof GenerateMarketingTestimonialOutputSchema>;

export async function generateMarketingTestimonial(
  input: GenerateMarketingTestimonialInput
): Promise<GenerateMarketingTestimonialOutput> {
  return generateMarketingTestimonialFlow(input);
}

const generateMarketingTestimonialPrompt = ai.definePrompt({
  name: 'generateMarketingTestimonialPrompt',
  input: { schema: GenerateMarketingTestimonialInputSchema },
  output: { schema: GenerateMarketingTestimonialOutputSchema },
  prompt: `You are an expert marketing copywriter specializing in creating compelling, diverse, and impactful testimonials for health and wellness products.

Generate a testimonial for a customer based on the following information:

Product Type: {{{productType}}}
User Demographics: {{{userDemographics}}}
Desired Outcome: {{{desiredOutcome}}}

The testimonial should sound authentic, highlight the core benefits clearly, and be persuasive to potential customers. It should be written from the perspective of the user.
`,
});

const generateMarketingTestimonialFlow = ai.defineFlow(
  {
    name: 'generateMarketingTestimonialFlow',
    inputSchema: GenerateMarketingTestimonialInputSchema,
    outputSchema: GenerateMarketingTestimonialOutputSchema,
  },
  async (input) => {
    const { output } = await generateMarketingTestimonialPrompt(input);
    return output!;
  }
);
