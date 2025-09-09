// Summarize Course Descriptions Flow
'use server';
/**
 * @fileOverview A flow to generate concise summaries of course descriptions using AI.
 *
 * - summarizeCourseDescriptions - A function that takes course descriptions as input and returns summaries.
 * - SummarizeCourseDescriptionsInput - The input type for the summarizeCourseDescriptions function.
 * - SummarizeCourseDescriptionsOutput - The return type for the summarizeCourseDescriptions function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SummarizeCourseDescriptionsInputSchema = z.object({
  courseDescriptions: z
    .string()
    .describe('The course descriptions to summarize.'),
});
export type SummarizeCourseDescriptionsInput = z.infer<typeof SummarizeCourseDescriptionsInputSchema>;

const SummarizeCourseDescriptionsOutputSchema = z.object({
  summaries: z
    .string()
    .describe('Concise summaries of the course descriptions.'),
});
export type SummarizeCourseDescriptionsOutput = z.infer<typeof SummarizeCourseDescriptionsOutputSchema>;

export async function summarizeCourseDescriptions(input: SummarizeCourseDescriptionsInput): Promise<SummarizeCourseDescriptionsOutput> {
  return summarizeCourseDescriptionsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'summarizeCourseDescriptionsPrompt',
  input: {schema: SummarizeCourseDescriptionsInputSchema},
  output: {schema: SummarizeCourseDescriptionsOutputSchema},
  prompt: `You are an academic advisor. Please provide concise summaries of the following course descriptions:\n\n{{{courseDescriptions}}}`,
});

const summarizeCourseDescriptionsFlow = ai.defineFlow(
  {
    name: 'summarizeCourseDescriptionsFlow',
    inputSchema: SummarizeCourseDescriptionsInputSchema,
    outputSchema: SummarizeCourseDescriptionsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
