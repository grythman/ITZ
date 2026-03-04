'use server';
/**
 * @fileOverview An AI assistant to help freelancers draft persuasive and tailored proposal messages.
 *
 * - draftProposalMessage - A function that generates a draft proposal message based on project details and freelancer's profile.
 * - DraftProposalMessageInput - The input type for the draftProposalMessage function.
 * - DraftProposalMessageOutput - The return type for the draftProposalMessage function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const DraftProposalMessageInputSchema = z.object({
  projectTitle: z
    .string()
    .describe('The title of the project the freelancer is proposing for.'),
  projectDescription: z
    .string()
    .describe('A detailed description of the project requirements and goals.'),
  freelancerSkills: z
    .array(z.string())
    .describe('A list of the freelancer\'s relevant skills.'),
  freelancerBio: z
    .string()
    .describe('A brief biography or summary of the freelancer\'s experience.'),
  hourlyRate: z
    .number()
    .describe('The freelancer\'s standard hourly rate.'),
  proposedPrice: z
    .number()
    .describe('The total price the freelancer is proposing for this specific project.'),
  proposedTimeline: z
    .string()
    .describe('The estimated timeline for completing the project.'),
});
export type DraftProposalMessageInput = z.infer<
  typeof DraftProposalMessageInputSchema
>;

const DraftProposalMessageOutputSchema = z.object({
  draftMessage: z
    .string()
    .describe('The AI-generated draft of the proposal message.'),
});
export type DraftProposalMessageOutput = z.infer<
  typeof DraftProposalMessageOutputSchema
>;

export async function draftProposalMessage(
  input: DraftProposalMessageInput
): Promise<DraftProposalMessageOutput> {
  return draftProposalMessageFlow(input);
}

const proposalDraftPrompt = ai.definePrompt({
  name: 'proposalDraftPrompt',
  input: {schema: DraftProposalMessageInputSchema},
  output: {schema: DraftProposalMessageOutputSchema},
  prompt: `You are an AI assistant designed to help a freelancer write a persuasive and tailored proposal message for a project.

Your goal is to convince the client that the freelancer is the best candidate for the job by highlighting relevant skills and experience, demonstrating understanding of the project, and clearly stating the proposed terms.

Project Details:
Title: {{{projectTitle}}}
Description: {{{projectDescription}}}

Freelancer Details:
Bio: {{{freelancerBio}}}
Skills: {{#each freelancerSkills}}{{{this}}}{{#unless @last}}, {{/unless}}{{/each}}
Hourly Rate: ${{{hourlyRate}}}/hour

Proposal Details for THIS project:
Proposed Price: ${{{proposedPrice}}}
Proposed Timeline: {{{proposedTimeline}}}

Draft a concise, professional, and persuasive proposal message (approximately 200-300 words). It should:
1. Acknowledge and briefly summarize understanding of the project's core needs.
2. Explain how the freelancer's skills and experience (mentioning specific skills from the list if relevant to the project description) make them a strong fit.
3. Clearly state the proposed price and timeline.
4. Include a call to action, inviting further discussion.

Do not include greetings like 'Dear Client' or sign-offs like 'Sincerely'. Just provide the body of the message.
`,
});

const draftProposalMessageFlow = ai.defineFlow(
  {
    name: 'draftProposalMessageFlow',
    inputSchema: DraftProposalMessageInputSchema,
    outputSchema: DraftProposalMessageOutputSchema,
  },
  async input => {
    const {output} = await proposalDraftPrompt(input);
    return output!;
  }
);
