import { projectTechnical } from './project-technical'

/** Client-friendly illustrations shared by the portfolio routes and standalone demos. */
export const STANDALONE_THEME_PATH = '/styles/standalone-demo.css'
export const WORKFLOW_VIEWER_PATH = '/scripts/illustration-viewer.js'
export const WORKFLOW_STYLESHEET_PATH = '/styles/workflow-illustration.css'

type WorkflowIllustration = {
  title: string
  src: string
  width: number
  height: number
  summary: string
}

export const workflowIllustrations: Record<string, WorkflowIllustration> = {
  "site-1": {
    title: "AI Receptionist",
    src: "/images/workflows/ai-receptionist-portfolio.png",
    width: 1586,
    height: 992,
    summary: "A customer calls, checks available times, and books, reschedules, or cancels an appointment. The calendar and records are updated.",
  },
  "site-2": {
    title: "Asana CRM Lead Engagement",
    src: "/images/workflows/asana-crm-lead-engagement-portfolio.png",
    width: 1586,
    height: 992,
    summary: "An Asana lead status change starts the appropriate next step: client setup, a follow-up, a welcome email, or service recommendations.",
  },
  "site-3": {
    title: "Social Media AI Assistant",
    src: "/images/workflows/social-media-ai-assistant-portfolio.png",
    width: 1585,
    height: 992,
    summary: "An incoming message is checked, relevant business documents are consulted, and a reply is prepared using the conversation context.",
  },
  "site-4": {
    title: "Automated Lead Enrichment",
    src: "/images/workflows/automated-lead-enrichment-portfolio.png",
    width: 1586,
    height: 992,
    summary: "Lead details are researched and assessed, then routed to priority follow-up, a team notification, or manual review.",
  },
  "site-5": {
    title: "Gmail Attachment Organizer",
    src: "/images/workflows/gmail-attachment-organizer-portfolio.png",
    width: 1586,
    height: 992,
    summary: "Email attachments are read, given clear filenames, saved to Google Drive, logged in a spreadsheet, and followed by an email notification.",
  },
  "site-6": {
    title: "Social Media Content Repurposing",
    src: "/images/workflows/social-media-content-repurposing-portfolio.png",
    width: 1586,
    height: 992,
    summary: "A source file becomes a transcript and post drafts. Content checks and publishing rules determine which posts are sent to Facebook.",
  },
  "site-7": {
    title: "Xero Transaction Export to Asana",
    src: "/images/workflows/xero-transaction-export-to-asana-portfolio.png",
    width: 1586,
    height: 992,
    summary: "A completed Asana task starts a Xero transaction export. The details are organized in a spreadsheet, attached to the related task, and the temporary rows are cleared.",
  },
  "site-8": {
    title: "HR Job Posting and Candidate Review Assistant",
    src: "/images/workflows/hr-candidate-review-assistant-portfolio.png",
    width: 1586,
    height: 992,
    summary: "Applications are compared with role requirements. Potential matches move through questions, email, and interview scheduling; applicant records support the hiring team’s review.",
  },
  "site-9": {
    title: "RAG-Powered AI Assistant",
    src: "/images/workflows/rag-powered-ai-assistant-portfolio.png",
    width: 1586,
    height: 992,
    summary: "Document changes keep reference information current. When a question arrives, the assistant finds relevant information and uses it to prepare an answer.",
  },
}

/** Actual sizes of the original captures used on the showcase cards and inside each case study. */
export const workflowScreenshotDimensions: Record<string, { width: number; height: number }> = {
  'site-1': { width: 1920, height: 954 },
  'site-2': { width: 1920, height: 871 },
  'site-3': { width: 1920, height: 954 },
  'site-4': { width: 1920, height: 873 },
  'site-5': { width: 1920, height: 955 },
  'site-6': { width: 1920, height: 871 },
  'site-7': { width: 1920, height: 951 },
  'site-8': { width: 1920, height: 954 },
  'site-9': { width: 1920, height: 954 },
}

const escapeHtml = (value: string) => value.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;')

/** Keep one section template for the SPA and emitted standalone HTML. */
export function withWorkflowIllustration(source: string, id: string): string {
  const illustration = workflowIllustrations[id]
  if (!illustration || source.includes('id="workflow-illustration"')) return source
  const title = escapeHtml(illustration.title)
  const technical = projectTechnical[id] ?? []
  const disclosure = technical.length ? `
        <details class="workflow-technical">
          <summary>Technical explanation<span aria-hidden="true" class="workflow-technical__toggle">+</span></summary>
          <div class="workflow-technical__content">
            ${technical.map((step) => `<h3>${escapeHtml(step.title)}</h3><p>${escapeHtml(step.body)}</p>`).join('\n')}
          </div>
        </details>` : ''
  // The existing full-size showcase cover contains the original automation screenshot.
  const capture = workflowScreenshotDimensions[id]
  const screenshot = capture ? `
        <details class="workflow-technical workflow-screenshot" id="automation-screenshot">
          <summary>Automation screenshot<span class="workflow-screenshot__toggle" aria-hidden="true"><span class="workflow-screenshot__show">Show</span><span class="workflow-screenshot__hide">Hide</span><span class="workflow-screenshot__chevron"></span></span></summary>
          <div class="workflow-technical__content workflow-screenshot__content">
            <figure class="workflow-illustration__figure">
              <button type="button" class="workflow-screenshot__frame" aria-haspopup="dialog" aria-controls="workflow-illustration-viewer" aria-label="Enlarge ${title} automation screenshot">
                <img src="/images/covers/${id}.webp" width="${capture.width}" height="${capture.height}" loading="lazy" decoding="async" alt="${title} automation screenshot" />
                <span class="workflow-illustration__open">Enlarge screenshot <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M8 3H3v5M16 3h5v5M21 16v5h-5M8 21H3v-5" /></svg></span>
              </button>
            </figure>
          </div>
        </details>` : ''
  const section = `
      <section class="panel workflow-illustration" id="workflow-illustration" aria-labelledby="workflow-illustration-title">
        <p class="eyebrow">Workflow overview</p>
        <h2 class="workflow-illustration__title" id="workflow-illustration-title">How it works</h2>
        <p class="workflow-illustration__intro">Follow the main steps from start to finish.</p>
        <figure class="workflow-illustration__figure">
          <button type="button" class="workflow-illustration__frame" aria-haspopup="dialog" aria-controls="workflow-illustration-viewer" aria-label="Enlarge ${title} illustration">
            <img src="${illustration.src}" width="${illustration.width}" height="${illustration.height}" loading="lazy" decoding="async" alt="Client-friendly workflow overview for ${title}" />
            <span class="workflow-illustration__open">Enlarge illustration <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M8 3H3v5M16 3h5v5M21 16v5h-5M8 21H3v-5" /></svg></span>
          </button>
          <figcaption class="workflow-illustration__caption">${escapeHtml(illustration.summary)}</figcaption>
        </figure>
        ${screenshot}
        ${disclosure}
      </section>`
  return source
    .replace('<html lang="en">', '<html lang="en" data-theme="dark" data-glass="off">')
    .replace('<body>', '<body class="standalone-demo">')
    .replace('</head>', `    <link rel="stylesheet" href="${WORKFLOW_STYLESHEET_PATH}" />\n    <link rel="stylesheet" href="${STANDALONE_THEME_PATH}" />\n    <script src="/scripts/glass-preference.js"></script>\n    <script src="/scripts/demo-theme.js"></script>\n  </head>`)
    .replace('</header>', `</header>\n${section}`)
    .replace('</body>', `    <script src="${WORKFLOW_VIEWER_PATH}" async></script>\n  </body>`)
}
