'use server';
/**
 * @fileOverview An AI assistant for drafting clear, compelling, and well-structured project descriptions.
 *
 * - aiProjectDescriptionAssistant - A function that handles the generation of project descriptions.
 * - AIProjectDescriptionAssistantInput - The input type for the aiProjectDescriptionAssistant function.
 * - AIProjectDescriptionAssistantOutput - The return type for the aiProjectDescriptionAssistant function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AIProjectDescriptionAssistantInputSchema = z.object({
  highLevelIdeas: z.string().describe('A few keywords or high-level ideas for the project description, e.g., "Build a responsive e-commerce website for a clothing brand, integrate payment gateway, require React and Django."'),
});
export type AIProjectDescriptionAssistantInput = z.infer<typeof AIProjectDescriptionAssistantInputSchema>;

const AIProjectDescriptionAssistantOutputSchema = z.object({
  projectDescription: z.string().describe('The AI-generated clear, compelling, and well-structured project description, formatted with sections like Project Title, Overview, Requirements, Deliverables, and Skills Required.'),
});
export type AIProjectDescriptionAssistantOutput = z.infer<typeof AIProjectDescriptionAssistantOutputSchema>;

const prompt = ai.definePrompt({
  name: 'aiProjectDescriptionAssistantPrompt',
  input: {schema: AIProjectDescriptionAssistantInputSchema},
  output: {schema: AIProjectDescriptionAssistantOutputSchema},
  prompt: `You are an expert AI assistant specializing in crafting compelling and well-structured project descriptions for an IT freelance marketplace. Your goal is to help clients attract suitable freelancers by providing a clear and detailed overview of their project needs.

Based on the client's high-level ideas, generate a professional project description that includes the following sections:

1.  **Project Title:** A concise and descriptive title.
2.  **Project Overview:** A brief summary of the project's purpose and goals.
3.  **Detailed Requirements:** Specific functionalities, features, and technical specifications.
4.  **Deliverables:** What the freelancer is expected to provide upon completion.
5.  **Skills Required:** The key technologies, languages, and expertise needed.
6.  **Budget & Timeline (Optional Suggestion):** Briefly mention that clients should consider setting a budget and timeline. Do not generate specific numbers, just suggest their importance.

Ensure the tone is professional, clear, and engaging. The description should be easy to read and understand for IT freelancers.

Client's high-level ideas: "{{{highLevelIdeas}}}"

---
Example Output Format:
{
  "projectDescription": """
  # Project Title: [Your Project Title Here]

  ## Project Overview
  [A concise summary of the project's purpose and goals.]

  ## Detailed Requirements
  *   [Specific functionality 1]
  *   [Specific functionality 2]
  *   [Technical specification 1]

  ## Deliverables
  *   [List of expected deliverables, e.g., fully functional application, source code, documentation]

  ## Skills Required
  *   [Skill 1]
  *   [Skill 2]
  *   [Technology 1]

  ## Budget & Timeline
  (Clients are encouraged to discuss their preferred budget and timeline for this project with potential freelancers.)
  """
}
---
Please generate the project description in a well-structured markdown format as specified in the Example Output Format, enclosed within the "projectDescription" field of a JSON object.
`,
});

const aiProjectDescriptionAssistantFlow = ai.defineFlow(
  {
    name: 'aiProjectDescriptionAssistantFlow',
    inputSchema: AIProjectDescriptionAssistantInputSchema,
    outputSchema: AIProjectDescriptionAssistantOutputSchema,
  },
  async (input) => {
    const {output} = await prompt(input);
    return output!;
  }
);

export async function aiProjectDescriptionAssistant(input: AIProjectDescriptionAssistantInput): Promise<AIProjectDescriptionAssistantOutput> {
  return aiProjectDescriptionAssistantFlow(input);
}
