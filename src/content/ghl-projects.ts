import type { Image, WorkItem } from './schema'

export type GhlProject = {
  id: string
  name: string
  subtitle: string
  summary: string
  industry: string
  tools: string[]
  workflowCount: number
  flow: string[]
  problem: string
  solution: string
  workflows: { name: string; description: string }[]
  workflowRationale: string
  benefits: string[]
  limitations: string[]
  video?: { url: string; duration?: string }
  duration?: string
  /** Optional walkthrough of the customer-facing funnel, separate from the automation demo. */
  funnelPreview?: { description: string; url?: string; video?: { src: string; poster?: string; captions?: string } }
  cover?: Image
  screenshots: { label: string; description: string; image?: Image }[]
}

export const ghlProjects: GhlProject[] = [
  {
    id: 'jtonecraft',
    name: 'JToneCraft',
    video: { url: 'https://youtu.be/wkmuC0RGMx8' },
    subtitle: 'Student enrollment & lesson booking',
    summary: 'Connects student inquiries, instructor follow-ups, lesson bookings and enrollment in one CRM.',
    industry: 'Guitar lessons · Appointment-based business',
    tools: ['GoHighLevel', 'Funnels', 'CRM', 'Calendars', 'Workflows'],
    workflowCount: 5,
    duration: '3:39',
    funnelPreview: {
      url: 'https://youtu.be/g3AF-AtB6sI',
      description: 'A walkthrough of the student-facing landing page and inquiry form, showing how potential students learn about the lessons and submit their details.',
    },
    flow: ['Inquiry', 'Call outcome', 'Lesson booking', 'Enrollment'],
    problem: 'Independent instructors spend time managing student inquiries, following up and arranging lessons while teaching.',
    solution: 'A GoHighLevel funnel and connected workflows organize inquiries, respect communication consent, help instructors follow up, and keep the booking and enrollment pipeline up to date.',
    workflows: [
      { name: 'Student Enquiry & Instructor Call', description: 'Checks for duplicate or repeat inquiries, assigns the instructor, checks consent and creates a manual review task when needed.' },
      { name: 'Not Interested SMS Response', description: 'Stops follow-ups when a student replies that they are no longer interested.' },
      { name: 'Instructor Call Outcome', description: 'Routes the next action based on the call result, including sending a booking link to interested students who have not chosen a schedule.' },
      { name: 'Lesson Booking Management', description: 'Matches confirmed bookings to existing inquiries, updates the Lesson Booked status, and stops follow-up emails. Unmatched bookings are flagged for review.' },
      { name: 'Student Email Follow-Up', description: 'Sends up to three follow-up emails, checking eligibility before each one.' },
    ],
    workflowRationale: 'Each workflow handles a different event, such as a new inquiry, an instructor call result, or a later booking. Separating them makes it easier to test, find problems, and update one part without changing the whole system. For example, a student who books later can trigger booking management without starting the original inquiry process again.',
    benefits: ['Less manual follow-up for instructors', 'A clearer record of each inquiry and booking', 'Fewer unnecessary emails once a lesson is booked'],
    limitations: ['Demo business, not a live client deployment; business benefits are expected, not measured.', 'Payment is verified manually by the instructor before marking the opportunity Won.'],
    screenshots: [
      { label: 'Landing page & inquiry form', description: 'The entry point and communication consent checkbox.' },
      { label: 'Automation workflows', description: 'The five published GoHighLevel workflows.', image: { src: '/images/ghl/jtonecraft-workflows.webp', alt: 'JToneCraft published workflow list: Student Enquiry and Instructor Call, Not Interested SMS Response, Instructor Call Outcome, Lesson Booking Management, and Student Email Follow-Up', width: 743, height: 665 } },
      { label: 'CRM pipeline', description: 'An inquiry moving to Lesson Booked and then Enrolled (Won).' },
      { label: 'Booking calendar', description: 'The student selects a lesson time and receives a confirmation.' },
    ],
  },
  {
    id: 'reviewguard',
    name: 'ReviewGuard',
    video: { url: 'https://youtu.be/k_plqg79lNg' },
    subtitle: 'Post-delivery feedback & complaint management',
    summary: 'Connects WooCommerce order updates with consent-aware customer feedback, Voice AI and complaint follow-up.',
    industry: 'Food delivery · E-commerce',
    tools: ['GoHighLevel', 'WooCommerce', 'Voice AI', 'Webhooks', 'CRM'],
    workflowCount: 5,
    flow: ['Delivery completed', 'Consent check', 'Customer feedback', 'Owner review'],
    problem: 'After delivery, customer feedback can be difficult to collect consistently, and complaints may be missed or left unresolved.',
    solution: 'WooCommerce delivery updates synchronize with GoHighLevel. The system checks consent and duplicate events, prepares feedback calls, organizes customer feedback and routes complaints to the business owner.',
    workflows: [
      { name: 'Order & Delivery Webhook Integration', description: 'Validates completed order events and updates or creates the contact, including order details and the current call consent.' },
      { name: 'Delivery Processing & Call Preparation', description: 'Checks order ID, duplicate events, phone availability and calling permissions before preparing a Voice AI call task.' },
      { name: 'Customer Feedback & Complaint Handling', description: 'Records feedback from Voice AI, flags complaints and creates a task for owner review.' },
      { name: 'Google Review Follow-Up', description: 'Handles Google review follow-ups separately from discount approval.' },
      { name: 'Discount Delivery Confirmation', description: 'Records owner-approved compensation for the specific order and updates its status after delivery is confirmed.' },
    ],
    workflowRationale: 'Order updates, delivery processing, customer feedback, review follow-ups, and discount confirmation happen at different times and have different triggers. Separating them makes each process easier to test, troubleshoot, and update. For example, a complaint can be sent for owner review while the discount workflow waits for approval of that specific order, without restarting the entire delivery process.',
    benefits: ['A consistent way to collect post-delivery feedback', 'Complaints routed to a person for review', 'Order-specific tracking of approved compensation'],
    limitations: ['Demo setup; no verified client results or measured performance gains.', 'The business owner decides whether to offer compensation, and discount delivery is confirmed manually.', 'The call and discount-delivery steps shown in the demo are simulations.'],
    screenshots: [
      { label: 'WooCommerce checkout', description: 'Order information and the call consent field.' },
      { label: 'Workflow overview', description: 'The five published GoHighLevel workflows.', image: { src: '/images/ghl/reviewguard-workflows.webp', alt: 'ReviewGuard published workflow list: Order and Delivery Webhook Integration, Delivery Processing and Call Preparation, Customer Feedback and Complaint Handling, Google Review Follow-Up, and Discount Delivery Confirmation', width: 744, height: 650 } },
      { label: 'Voice AI agent', description: 'The simulated customer feedback call.' },
      { label: 'CRM feedback & complaint management', description: 'Feedback fields, escalation task and discount status.' },
    ],
  },
]

export const ghlProjectPath = (id: string) => `/work/ghl/${id}`
export const findGhlProject = (id?: string) => ghlProjects.find((project) => project.id === id)

export const ghlWorkItems: WorkItem[] = ghlProjects.map((project) => ({
  id: project.id,
  name: project.name,
  kicker: project.subtitle,
  group: 'GoHighLevel',
  summary: project.summary,
  stack: project.tools.join(' · '),
  image: project.cover,
  href: ghlProjectPath(project.id),
}))
