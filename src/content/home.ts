import { workflowIllustrations } from './workflow-illustrations'
import { visibility } from './visibility'
import type { Demo, Image, ToolMark, WorkChapter, WorkItem } from './schema'
import { site } from './site'
import { method } from './method'
import { tools } from './tools'
import {
  apps,
  // bookingPages,
  // caseStudies, // Restore with the matching template chapter.
  experiments,
  funnelProjects,
  // featuredProject, // Restore with the matching template chapter.
  // funnelPages,
  // processDoc, // Restore with the matching template chapter.
  sampleSites,
  screens,
  sideProjects,
  workCount,
} from './work'

/**
 * Home page copy. The hero pairs a thin line with a bold one. The bold line is sized in `cqi` in
 * features/home/hero/hero.css so it fills the column: re-measure it when you change the words
 * (see the comment on `.hero__title` there).
 */
export const homeHero = {
  headlineThin: 'Less busywork.',
  headlineBold: 'More business moving.',
  subhead: 'I build AI agents and automated workflows that connect your tools and reduce repetitive work. From customer questions and lead follow-ups to appointment booking and daily operations, I create systems that keep tasks moving.',
  statement: 'Your team spends less time on manual work and more time helping customers and growing the business.',
  cta: { label: 'Get in touch', to: '/#contact' },
}

/**
 * The statement under the hero: words light up as the page scrolls, each keyword lands bold and
 * moves the tracker. Replace the words, keep four keywords (the tracker shows them in order).
 * A string is plain words; `{ key }` is a keyword.
 */
export type ManifestoPart = string | { key: string }

export const homeManifesto = {
  eyebrow: method.eyebrow,
  parts: [
    'Busywork needs a',
    { key: 'system.' },
    'I help',
    { key: 'businesses' },
    'connect their tools,',
    { key: 'automate' },
    'repetitive tasks with',
    { key: 'AI,' },
    'and keep',
    { key: 'leads,' },
    'appointments, and operations moving so teams can focus on',
    { key: 'growth.' }
  ] satisfies ManifestoPart[],
}

export const homeSections = {
  work: {
    eyebrow: 'Selected work',
    title: 'Builds you can open right now.',
  },
  proof: {
    eyebrow: 'Proof',
    title: 'What I run for clients today.',
  },
  objections: {
    eyebrow: 'Before you write',
    title: 'The three questions everyone asks.',
  },
}

export const ctaBand = {
  title: 'Tell me what is eating your week.',
  body: 'PLACEHOLDER - tell me what to put here: one or two sentences on what the visitor gets when they write to you.',
  button: 'Email me your question',
}

/* ---------- Work section ---------- */

/** Full-size covers, 1800x1125, with 480 / 640 / 960 copies for the Work tiles (scripts/make-image-variants.py). */
const cover = (id: string, label: string, noun = 'page'): Image => ({
  src: `/images/covers/${id}.webp`,
  alt: `${label} ${noun}`,
  width: 1800,
  height: 1125,
  srcSet: [480, 640, 960].map((w) => `/images/covers/${w}/${id}.webp ${w}w`).join(', ') + `, /images/covers/${id}.webp 1800w`,
})
/** Workspace screens, 1600x900, with 480 / 640 / 960 copies for the Work tile (scripts/make-image-variants.py). */
const screen = (id: string, alt: string, width: number, height: number): Image => ({
  src: `/images/screens/${id}.webp`,
  alt,
  width,
  height,
  srcSet: [480, 640, 960].map((w) => `/images/screens/${w}/${id}.webp ${w}w`).join(', ') + `, /images/screens/${id}.webp ${width}w`,
})

/** A live demo page as a showcase item, with its full-size cover. */
const demoItem =
  (group: string) =>
  (demo: Demo): WorkItem => ({
    id: demo.id,
    name: demo.label,
    kicker: demo.tag,
    group,
    summary: demo.summary,
    image: cover(demo.id, demo.label),
    href: demo.href,
  })

const groupItems = (groups: typeof sideProjects): WorkItem[] =>
  groups.flatMap((group) =>
    group.builds.map((build) => ({
      id: build.name.toLowerCase().replace(/[^a-z0-9]+/g, '-'),
      name: build.name,
      kicker: group.title,
      summary: build.summary,
      stack: build.stack,
      status: build.status,
    })),
  )

/** The site's own mark for the Experiments card. The card ground is always light. */
export const siteMark: ToolMark = { name: site.brand, logo: site.logo.light }

/** The URL of a chapter's showcase sheet. Real, shareable and in the sitemap. */
export const chapterPath = (id: string) => `/work/${id}`

export const sideProjectItems = groupItems(sideProjects)
export const experimentItems = groupItems(experiments)

export const workSection = {
  ...homeSections.work,
  /** The title as one display line in the hero's thin + bold pairing. */
  titleThin: 'Builds you can',
  titleBold: 'open right now.',
  all: { label: `See all ${workCount} builds`, to: '/work' },
}

export const screenItems: WorkItem[] = screens.map((s) => ({
  id: s.id,
  name: s.name,
  kicker: s.kicker,
  summary: s.summary,
  image: screen(s.id, `${s.name}, a workspace screen`, 1600, 900),
}))
const bookingFlow = workflowIllustrations['site-1']


/**
 * The Work chapters, in bento order. Add, remove or reorder a chapter here; the bento, the sheets and
 * the sitemap follow (the bento's grid areas in work.css are keyed by chapter id). A chapter with a
 * `lead` is a single build; one with no landscape picture shows its `marks` as a logo face instead.
 */
export const workChapters: WorkChapter[] = [
  // {
  //   id: 'featured',
  //   title: 'Featured Project',
  //   line: 'A short line about your best project.',
  //   count: 1,
  //   unit: 'project',
  //   description: 'PLACEHOLDER - tell me what to put here: one or two sentences on your featured project (under 160 characters).',
  //   marks: [tools.toolA, siteMark],
  //   items: [],
  //   lead: cover('featured-project', featuredProject.title, 'cover'),
  //   gallery: featuredProject.gallery,
  //   link: featuredProject.link,
  // },
  // {
  //   id: 'case-studies',
  //   title: 'Case Studies',
  //   line: 'Two projects, told as problem and result.',
  //   count: caseStudies.length,
  //   unit: 'cases',
  //   description: 'PLACEHOLDER - tell me what to put here: one or two sentences on your case studies (under 160 characters).',
  //   marks: [tools.toolB, tools.toolC, tools.toolD],
  //   items: caseStudies.map((study) => ({
  //     id: study.id,
  //     name: study.title,
  //     kicker: 'Case study',
  //     summary: study.summary,
  //     image: cover(study.id, study.title, 'cover'),
  //     href: study.link.href,
  //   })),
  // },
  // {
  //   id: 'process',
  //   title: 'Process Doc',
  //   line: 'A real plan, before the work starts.',
  //   count: 1,
  //   unit: 'doc',
  //   description: 'PLACEHOLDER - tell me what to put here: one or two sentences on the process document you show (under 160 characters).',
  //   marks: [tools.toolE],
  //   items: [],
  //   lead: cover('process-doc', processDoc.title, 'cover'),
  //   link: processDoc.link,
  // },
  // {
  //   id: 'screens',
  //   title: 'Screens',
  //   line: 'Real screens from the systems you build.',
  //   count: screenItems.length,
  //   unit: 'screens',
  //   description: 'PLACEHOLDER - tell me what to put here: one or two sentences on the screens you show (under 160 characters).',
  //   marks: [tools.toolF, tools.toolG, tools.toolH],
  //   items: screenItems,
  // },
    {
      id: 'case-studies',
      title: 'Automation Projects',
      tile: bookingFlow ? { ...bookingFlow, alt: bookingFlow.summary } : undefined,
      line: 'AI agents and workflows built to solve practical business needs.',
      count: sampleSites.length,
      unit: 'projects',
      description: 'Explore demos for customer support, appointment booking, lead follow-up, and repetitive business tasks.',
      marks: [tools.toolI, tools.toolJ, tools.toolK],
      items: [
        ...sampleSites.map(demoItem('Automation projects')),
        // ...funnelPages.map(demoItem('Funnel pages')),
        // ...bookingPages.map(demoItem('Booking pages')),
      ],
    },
  {
    id: 'funnels',
    title: 'Funnels & Automation',
    line: 'HighLevel funnels and the workflows behind them.',
    count: funnelProjects.length,
    unit: funnelProjects.length === 1 ? 'project' : 'projects',
    description: 'HighLevel funnels and connected automations for lead capture, follow-up, and appointment booking.',
    marks: [tools.toolL],
    items: funnelProjects,
    emptyState: {
      title: 'HighLevel project coming soon',
      description: 'A closer look at the funnel and its connected automation will be shared here.',
    },
  },
  //   {
  //   id: 'websites',
  //   title: 'Case Studies',
  //   line: 'Real projects, told through the challenge and result.',
  //   count: caseStudies.length,
  //   unit: 'cases',
  //   description: 'See the challenge, workflow, and result behind each project.',
  //   marks: [tools.toolB, tools.toolC, tools.toolD],
  //   items: caseStudies.map((study) => ({
  //     id: study.id,
  //     name: study.title,
  //     kicker: 'Case study',
  //     summary: study.summary,
  //     image: cover(study.id, study.title, 'cover'),
  //     href: study.link.href,
  //   })),
  // },
  ...(visibility.apps ? [{
    id: 'apps',
    title: 'Apps and Extensions',
    line: 'Phone apps and browser tools you ship.',
    count: apps.length,
    unit: 'apps',
    description: 'PLACEHOLDER - tell me what to put here: one or two sentences on the apps and extensions you built (under 160 characters).',
    // The tile shows the first app's store shot, cropped from the title bar down (public/images/apps/app-1-tile.webp).
    tile: {
      src: '/images/apps/app-1-tile.webp',
      alt: 'App One store screen',
      width: 540,
      height: 928,
      srcSet: '/images/apps/320/app-1-tile.webp 320w, /images/apps/app-1-tile.webp 540w',
    },
    marks: [tools.toolL, tools.toolA, tools.toolB],
    items: apps.map((app) => ({ id: app.id, name: app.name, kicker: app.kind, summary: app.summary, image: app.image, status: app.status })),
  }] : []),
  // {
  //   id: 'side-projects',
  //   title: 'Side Projects',
  //   line: 'Things built for fun that taught you something.',
  //   count: sideProjectItems.length,
  //   unit: 'builds',
  //   description: 'PLACEHOLDER - tell me what to put here: one or two sentences on your side projects (under 160 characters).',
  //   marks: [tools.toolC, tools.toolD, tools.toolE],
  //   items: sideProjectItems,
  // },
  // {
  //   id: 'experiments',
  //   title: 'Experiments',
  //   line: 'Small tests, each doing one thing well.',
  //   count: experimentItems.length,
  //   unit: 'tests',
  //   description: 'PLACEHOLDER - tell me what to put here: one or two sentences on your experiments (under 160 characters).',
  //   marks: [siteMark, tools.toolF],
  //   items: experimentItems,
  // },
]

export const findChapter = (id: string | undefined) => workChapters.find((chapter) => chapter.id === id)
