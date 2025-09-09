'use server';

/**
 * @fileOverview A personalized course recommendation AI agent.
 *
 * - generatePersonalizedCourseRecommendations - A function that generates personalized course recommendations.
 * - GeneratePersonalizedCourseRecommendationsInput - The input type for the generatePersonalCourseRecommendations function.
 * - GeneratePersonalizedCourseRecommendationsOutput - The return type for the generatePersonalCourseRecommendations function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GeneratePersonalizedCourseRecommendationsInputSchema = z.object({
  degreeAudit: z
    .string()
    .describe("The student's degree audit, including completed and remaining requirements."),
  academicHistory: z
    .string()
    .describe('A summary of the student’s academic history, including courses taken and grades.'),
  studentGoals: z
    .string()
    .describe('A description of the student’s academic and career goals.'),
});
export type GeneratePersonalizedCourseRecommendationsInput = z.infer<
  typeof GeneratePersonalizedCourseRecommendationsInputSchema
>;

const GeneratePersonalizedCourseRecommendationsOutputSchema = z.object({
  courseRecommendations: z
    .string()
    .describe(
      'A list of personalized course recommendations, with brief explanations of why each course is recommended.'
    ),
});
export type GeneratePersonalizedCourseRecommendationsOutput = z.infer<
  typeof GeneratePersonalizedCourseRecommendationsOutputSchema
>;

export async function generatePersonalizedCourseRecommendations(
  input: GeneratePersonalizedCourseRecommendationsInput
): Promise<GeneratePersonalizedCourseRecommendationsOutput> {
  return generatePersonalizedCourseRecommendationsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generatePersonalizedCourseRecommendationsPrompt',
  input: {schema: GeneratePersonalizedCourseRecommendationsInputSchema},
  output: {schema: GeneratePersonalizedCourseRecommendationsOutputSchema},
  prompt: `You are an AI academic advisor that provides personalized course recommendations to students.

  Based on the student's degree audit, academic history, and goals, recommend a list of courses that would be most beneficial for the student to take in the future.

  Degree Audit: {{{degreeAudit}}}
  Academic History: {{{academicHistory}}}
  Student Goals: {{{studentGoals}}}

  Course Recommendations:`,
});

const generatePersonalizedCourseRecommendationsFlow = ai.defineFlow(
  {
    name: 'generatePersonalizedCourseRecommendationsFlow',
    inputSchema: GeneratePersonalizedCourseRecommendationsInputSchema,
    outputSchema: GeneratePersonalizedCourseRecommendationsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
