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
  video?: { url: string; duration?: string; poster?: Image }
  duration?: string
  /** Optional walkthrough of the customer-facing funnel, separate from the automation demo. */
  funnelPreview?: { description: string; url?: string; poster?: Image; video?: { src: string; poster?: string; captions?: string } }
  cover?: Image
  screenshots: { group: string; label: string; description: string; image?: Image }[]
}

export const ghlProjects: GhlProject[] = [
  {
    id: 'jtonecraft',
    name: 'JToneCraft',
    video: { url: 'https://youtu.be/wkmuC0RGMx8', poster: { src: '/images/ghl/jtonecraft-walkthrough-thumbnail.webp', alt: 'JToneCraft automation walkthrough showing the five published workflows and presenter', width: 1882, height: 1031 } },
    cover: { src: '/images/ghl/jtonecraft-walkthrough-thumbnail.webp', alt: 'JToneCraft automation walkthrough showing the five published workflows and presenter', width: 1882, height: 1031 },
    subtitle: 'Student enrollment & lesson booking',
    summary: 'Connects student inquiries, instructor follow-ups, lesson bookings and enrollment in one CRM.',
    industry: 'Guitar lessons · Appointment-based business',
    tools: ['GoHighLevel', 'Funnels', 'CRM', 'Calendars', 'Workflows'],
    workflowCount: 5,
    duration: '3:39',
    funnelPreview: {
      url: 'https://youtu.be/g3AF-AtB6sI',
      poster: { src: '/images/ghl/jtonecraft-landing.webp', alt: "JToneCraft guitar lesson landing page", width: 1905, height: 928 },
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
      { group: 'Funnel & student inquiry', label: "Funnel landing page", description: "The student-facing lesson offer and main inquiry button.", image: { src: '/images/ghl/jtonecraft-landing.webp', alt: "JToneCraft guitar lesson landing page", width: 1905, height: 928 } },
      { group: 'Funnel & student inquiry', label: "Lesson plans and pricing", description: "Introductory lessons, single lessons and packages.", image: { src: '/images/ghl/jtonecraft-plans.webp', alt: "JToneCraft lesson options and proposed pricing", width: 1899, height: 942 } },
      { group: 'Funnel & student inquiry', label: "Student inquiry form", description: "Collects student details, lesson preferences and separate communication consent.", image: { src: '/images/ghl/jtonecraft-form.webp', alt: "JToneCraft inquiry form with phone, SMS and email consent", width: 1903, height: 952 } },
      { group: 'CRM, booking & email', label: "CRM pipeline", description: "Fictional student inquiries across all five stages, including an enrolled opportunity marked Won.", image: { src: '/images/ghl/jtonecraft-pipeline.webp', alt: "JToneCraft demo pipeline with assigned opportunities and an enrolled Won card", width: 1919, height: 949 } },
      { group: 'CRM, booking & email', label: "Booking calendar", description: "Students can choose an available date and time.", image: { src: '/images/ghl/jtonecraft-calendar.webp', alt: "JToneCraft guitar lesson booking calendar", width: 1919, height: 952 } },
      { group: 'CRM, booking & email', label: "Automated booking email", description: "A received test email includes a booking link and payment verification instructions.", image: { src: '/images/ghl/jtonecraft-booking-email.webp', alt: "JToneCraft received booking invitation email", width: 1608, height: 790 } },
      { group: 'Automation workflows', label: 'Automation workflows', description: 'The five published GoHighLevel workflows.', image: { src: '/images/ghl/jtonecraft-workflows.webp', alt: 'JToneCraft published workflow list: Student Enquiry and Instructor Call, Not Interested SMS Response, Instructor Call Outcome, Lesson Booking Management, and Student Email Follow-Up', width: 743, height: 665 } },
      { group: 'Automation workflows', label: "WF-01 — Student Enquiry & Instructor Call", description: "Checks duplicate inquiries, assigns the instructor, and validates communication consent.", image: { src: '/images/ghl/jtonecraft-wf01.webp', alt: "JToneCraft workflow one builder", width: 1917, height: 947 } },
      { group: 'Automation workflows', label: "WF-02 — Not Interested SMS Response", description: "Stops active follow-up and checks consent before acknowledging the response.", image: { src: '/images/ghl/jtonecraft-wf02.webp', alt: "JToneCraft workflow two builder", width: 1919, height: 948 } },
      { group: 'Automation workflows', label: "WF-03 — Instructor Call Outcome", description: "Routes interested, follow-up-needed, not-interested and unanswered outcomes.", image: { src: '/images/ghl/jtonecraft-wf03.webp', alt: "JToneCraft workflow three builder", width: 1919, height: 950 } },
      { group: 'Automation workflows', label: "WF-04 — Lesson Booking Management", description: "Matches a confirmed booking to an inquiry and stops follow-ups.", image: { src: '/images/ghl/jtonecraft-wf04.webp', alt: "JToneCraft workflow four builder", width: 1919, height: 945 } },
      { group: 'Automation workflows', label: "WF-05 — Student Email Follow-Up", description: "Checks eligibility before sending each of up to three emails.", image: { src: '/images/ghl/jtonecraft-wf05.webp', alt: "JToneCraft workflow five builder", width: 1919, height: 943 } },
    ],
  },
  {
    id: 'reviewguard',
    name: 'ReviewGuard',
    video: { url: 'https://youtu.be/k_plqg79lNg', poster: { src: '/images/ghl/reviewguard-walkthrough-thumbnail.webp', alt: "ReviewGuard video walkthrough with the presenter and five GoHighLevel workflows", width: 1919, height: 1029 } },
    cover: { src: '/images/ghl/reviewguard-walkthrough-thumbnail.webp', alt: "ReviewGuard video walkthrough with the presenter and five GoHighLevel workflows", width: 1919, height: 1029 },
    subtitle: 'Customer Feedback & Reputation Management',
    summary: 'A GoHighLevel and Voice AI system designed to collect post-delivery feedback, escalate customer complaints, manage Google review follow-ups, and track approved compensation.',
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
    limitations: ['Demo setup; no verified client results or measured performance gains.', 'The business owner decides whether to offer compensation, and discount delivery is confirmed manually.', 'The call and discount-delivery steps shown in the demo are simulations. Browser web call feedback is transferred to the demo customer record and RG2 is enrolled manually; live outbound calls were not verified.'],
    screenshots: [
      { group: "WooCommerce & webhook integration", label: "WooCommerce checkout", description: "Demo order form showing the separate automated-call consent checkbox.", image: { src: '/images/ghl/reviewguard-checkout.webp', alt: "WooCommerce checkout", width: 1919, height: 898 } },
      { group: "WooCommerce & webhook integration", label: "Completed order", description: "Test order #32 marked Completed, with the recorded call consent.", image: { src: '/images/ghl/reviewguard-completed-order.webp', alt: "Completed order", width: 1919, height: 941 } },
      { group: "WooCommerce & webhook integration", label: "Custom PHP webhook payload", description: "Adds an explicit granted/not_granted call_consent value to the WooCommerce order webhook.", image: { src: '/images/ghl/reviewguard-consent-php.webp', alt: "Custom PHP webhook payload", width: 1861, height: 855 } },
      { group: "Automation workflows", label: "Workflow overview", description: "Five published GoHighLevel workflows.", image: { src: '/images/ghl/reviewguard-workflows.webp', alt: "Workflow overview", width: 917, height: 656 } },
      { group: "Automation workflows", label: "RG0 — Order & Delivery Webhook Integration", description: "Synchronizes completed order details and validates call consent.", image: { src: '/images/ghl/reviewguard-rg0.webp', alt: "RG0 — Order & Delivery Webhook Integration", width: 1916, height: 919 } },
      { group: "Automation workflows", label: "RG1 — Delivery Processing & Call Preparation", description: "Checks delivery status, order ID, duplicate events and call eligibility.", image: { src: '/images/ghl/reviewguard-rg1.webp', alt: "RG1 — Delivery Processing & Call Preparation", width: 1917, height: 917 } },
      { group: "Automation workflows", label: "RG2 — Customer Feedback & Complaint Handling", description: "Records feedback, routes complaints and handles opt-out or callback requests.", image: { src: '/images/ghl/reviewguard-rg2.webp', alt: "RG2 — Customer Feedback & Complaint Handling", width: 1916, height: 923 } },
      { group: "Automation workflows", label: "RG3 — Google Review Follow-Up", description: "Schedules and validates review follow-up separately from compensation.", image: { src: '/images/ghl/reviewguard-rg3.webp', alt: "RG3 — Google Review Follow-Up", width: 1918, height: 915 } },
      { group: "Automation workflows", label: "RG4 — Discount Delivery Confirmation", description: "Validates discount confirmation and updates the delivery status.", image: { src: '/images/ghl/reviewguard-rg4.webp', alt: "RG4 — Discount Delivery Confirmation", width: 1918, height: 922 } },
      { group: "Voice AI agent & testing", label: "Voice AI configuration", description: "Agent objectives, conversation style, welcome message and after-call extraction actions.", image: { src: '/images/ghl/reviewguard-voice-agent.webp', alt: "Voice AI configuration", width: 1918, height: 913 } },
      { group: "Voice AI agent & testing", label: "Web call test history", description: "Recorded browser-based test sessions, not live outbound calls.", image: { src: '/images/ghl/reviewguard-call-history.webp', alt: "Web call test history", width: 325, height: 298 } },
      { group: "Voice AI agent & testing", label: "Customer feedback call task", description: "Demo CRM tags and an assigned task to initiate the customer feedback web call.", image: { src: '/images/ghl/reviewguard-call-preparation.webp', alt: "Customer feedback call task", width: 1916, height: 876 } },
      { group: "CRM feedback & complaint handling", label: "Extracted call result", description: "Test call marked completed, with negative satisfaction and no opt-out request.", image: { src: '/images/ghl/reviewguard-call-result.webp', alt: "Extracted call result", width: 361, height: 244 } },
      { group: "CRM feedback & complaint handling", label: "Captured complaint details", description: "The simulated delivery complaint recorded in a CRM field.", image: { src: '/images/ghl/reviewguard-complaint-details.webp', alt: "Captured complaint details", width: 385, height: 223 } },
      { group: "CRM feedback & complaint handling", label: "Complaint escalation task", description: "Assigned task to review the complaint and authorize an appropriate resolution.", image: { src: '/images/ghl/reviewguard-complaint-task.webp', alt: "Complaint escalation task", width: 808, height: 443 } },
      { group: "CRM feedback & complaint handling", label: "Discount delivery confirmation", description: "Demo record showing Delivered status and processed order identifiers.", image: { src: '/images/ghl/reviewguard-discount-delivered.webp', alt: "Discount delivery confirmation", width: 372, height: 595 } },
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

/** The two flagship systems on Home, using actual project screenshots rather than video stills. */
export const featuredGhlProjects = [
  { id: 'jtonecraft', screenshot: 'Funnel landing page', description: 'Connects student inquiries, instructor follow-ups, lesson bookings, and enrollment in one CRM.' },
  { id: 'reviewguard', screenshot: 'Voice AI configuration', description: 'Connects delivery updates, Voice AI feedback, complaint escalation, and review follow-up.' },
].flatMap(({ id, screenshot, description }) => {
  const project = findGhlProject(id)
  if (!project) return []
  const image = project.screenshots.find(shot => shot.label === screenshot)?.image ?? project.cover
  return [{ project, image, description }]
})
