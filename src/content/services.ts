import type { Service } from './schema'
import { tools } from './tools'
import { caseStudyPath } from './work'
import { ghlProjectPath } from './ghl-projects'

export const servicesPage = {
  eyebrow: 'Services',
  title: 'How I can help your business.',
  lede: 'Practical automation services for customer support, daily operations, CRM, appointment booking, and customer feedback.',
}

/**
 * The Home Services section: a stack of cards dealt onto a pile as the page scrolls. The display line
 * is the thin + bold pair below.
 */
export const servicesSection = {
  eyebrow: servicesPage.eyebrow,
  titleThin: 'How I can help',
  titleBold: 'your business.',
  explore: 'See an example',
  /** Each service links to its most relevant demonstrated project. */
  examples: {
    'service-1': { href: caseStudyPath('site-1') },
    'service-2': { href: caseStudyPath('site-7') },
    'service-3': { href: ghlProjectPath('jtonecraft'), label: 'See JToneCraft' },
    'service-6': { href: ghlProjectPath('reviewguard'), label: 'See ReviewGuard' },
    'service-4': { href: caseStudyPath('site-4') },
    'service-5': { href: caseStudyPath('site-6') },
  } as Record<string, { href: string; label?: string }>,
}

export const SUMMARY = 'PLACEHOLDER - tell me what to put here: the benefit of this service in one line.'
export const BULLET = 'PLACEHOLDER - tell me what to put here: one short benefit'

export const services: Service[] = [
  {
    id: 'service-1',
    title: 'AI Assistants & Agents',
    summary: 'Build conversational AI assistants for customer inquiries, booking, and internal support.',
    outcome: 'Helpful Customer Support',
    bullets: ['Handle common inquiries', 'Support booking and follow-up', 'Find answers in business documents'],
    tools: [tools.toolB, tools.toolA, tools.toolE, tools.toolR, tools.toolT, tools.toolL],
  },
  {
    id: 'service-2',
    title: 'Business Workflow Automation',
    summary: 'Connect your apps and reduce repetitive admin work.',
    outcome: 'Less Repetitive Admin',
    bullets: ['Move data between tools', 'Keep records in sync', 'Automate routine handoffs'],
    tools: [tools.toolB, tools.toolG, tools.toolJ, tools.toolS],
  },
  {
    id: 'service-3',
    title: 'CRM, Funnels & Appointment Booking',
    summary: 'Build GoHighLevel funnels, capture inquiries, automate lead follow-ups, and manage appointments in one CRM.',
    outcome: 'Organized Lead Follow-Up',
    bullets: ['Build landing pages and inquiry forms', 'Manage pipelines and consent-aware follow-ups', 'Connect booking calendars and track enrollment'],
    tools: [tools.toolL, tools.toolI, tools.toolG],
  },
  {
    id: 'service-6',
    title: 'Customer Feedback & Reputation Management',
    summary: 'Connect post-delivery feedback, Voice AI, complaint routing, and Google review follow-up in GoHighLevel.',
    outcome: 'Consistent Customer Feedback',
    bullets: ['Prepare consent-aware Voice AI feedback calls', 'Route complaints for human review', 'Manage review invitations and track approved compensation'],
    tools: [tools.toolL],
  },
  {
    id: 'service-4',
    title: 'Lead Research & Enrichment',
    summary: 'Research prospects and add useful context to lead records.',
    outcome: 'Better-Informed Outreach',
    bullets: ['Find company information', 'Prioritize with clear criteria', 'Flag missing details for review'],
    tools: [tools.toolG, tools.toolH, tools.toolS, tools.toolP],
  },
  {
    id: 'service-5',
    title: 'Content & Document Automation',
    summary: 'Reduce the work of preparing content and organizing files.',
    outcome: 'Less Content Admin',
    bullets: ['Repurpose existing material', 'Name and file attachments', 'Log documents for easy retrieval'],
    tools: [tools.toolJ, tools.toolG, tools.toolF, tools.toolN],
  },
]
