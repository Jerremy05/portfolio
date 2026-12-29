import { CaretDown } from '@phosphor-icons/react'
import { PageMeta } from '@/app/PageMeta'
import type { PageRoute } from '@/app/routes'
import { PageHeader } from '@/components/page/PageHeader'
import { SocialLinks } from '@/components/brand/SocialLinks'
import { contactPage as c } from '@/content/contact'
import { allFaqs } from '@/content/faqs'
import { contactJsonLd } from '@/lib/seo'
import { EmailContact } from './EmailContact'
import { ContactForm } from './ContactForm'
import { DiscoveryCall } from './DiscoveryCall'
import './contact.css'

const pad2 = (n: number) => String(n).padStart(2, '0')

/** The answers plate beside the form. Nested = inside a Home section, so every heading steps down one level. */
function ContactSheet({ nested }: { nested: boolean }) {
  const H = nested ? 'h3' : 'h2'
  return (
    <>
      <div className="ct-options">
        <DiscoveryCall nested={nested} />
        <section className="ct-panel ct-panel--email" aria-labelledby="ct-card-title">
          <p className="pg-mono ct-option-label">{c.cardEyebrow}</p>
          <H id="ct-card-title" className="ct-panel__title">{c.cardTitle}</H>
          <p className="ct-panel__body">{c.cardBody}</p>
          <ContactForm nested={nested} />
        </section>
      </div>
      <div className="ct-sheet">
      <section className="ct-plate" aria-labelledby="ct-faq-title">
        <p className="pg-mono">{c.faqEyebrow}</p>
        <details className="ct-faq">
          <summary className="ct-faq__summary">
            <H id="ct-faq-title" className="ct-plate__title">
              <span className="ct-faq__copy">
                {c.faqTitle}. <span>{c.faqSub}</span>
              </span>
              <span className="ct-faq__control">
                <span className="ct-faq__show">Show FAQs</span>
                <span className="ct-faq__hide">Hide FAQs</span>
                <CaretDown size={16} weight="bold" aria-hidden />
              </span>
            </H>
          </summary>
          <div className="ct-acc">
            {allFaqs.map((q, i) => (
              <details key={q.question}>
                <summary>
                  <span className="ct-idx">{pad2(i + 1)}</span>
                  <span>{q.question}</span>
                  <CaretDown size={14} weight="bold" aria-hidden />
                </summary>
                <p>{q.answer}</p>
              </details>
            ))}
          </div>
        </details>
        <div className="ct-direct">
          <EmailContact />
          <SocialLinks />
        </div>
      </section>


      </div>
    </>
  )
}

/**
 * Contact, "answers, then write": the answers on a plate,
 * collapsed initially with independent native disclosures. The address and
 * the socials sit under the answers for anyone who would rather write directly.
 */
export function ContactPage({ page }: { page: PageRoute }) {
  return (
    <div className="pg ct">
      <PageMeta page={page} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: contactJsonLd({ path: page.path, title: page.title, description: page.description, faq: allFaqs }) }} />
      <PageHeader eyebrow={c.eyebrow} titleThin={c.titleThin} titleBold={c.titleBold} lede={c.lede} />
      <ContactSheet nested={false} />
    </div>
  )
}

/** The same page as the last Home section, after Showcase (the sidebar Contact entry scrolls Home to #contact). */
export function ContactSection() {
  return (
    <section id="contact" className="pg pg--section ct" aria-labelledby="contact-title">
      <PageHeader level={2} id="contact-title" eyebrow={c.eyebrow} titleThin={c.titleThin} titleBold={c.titleBold} lede={c.lede} />
      <ContactSheet nested />
    </section>
  )
}
