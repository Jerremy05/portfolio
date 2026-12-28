import { useRef, useState } from 'react'
import { ArrowUpRight, Pause, Play } from '@phosphor-icons/react'
import { aboutSection, capabilities, credentials, type AboutCredential } from '@/content/about'
import { certification, externalLinks, socials } from '@/content/site'
import { personJsonLd } from '@/lib/seo'
import './about.css'

const personLd = personJsonLd({
  description: aboutSection.lede,
  skills: capabilities.map((c) => c.title),
  credential: { name: certification.title, id: certification.detail.replace(/^(Member|Credential) ID /, ''), url: certification.href },
  sameAs: [...socials.filter((s) => !s.partner).map((s) => s.href), ...(certification.href ? [certification.href] : [])],
  companyUrl: externalLinks.company,
})

/** Keep each capability and its associated tools together throughout the loop. */
function CapabilityMarquee() {
  const [paused, setPaused] = useState(false)
  return (
    <section className="ab-tools" aria-labelledby="ab-tools-title" data-paused={paused}>
      <header className="ab-tools__header">
        <h3 id="ab-tools-title">Tools I use</h3>
        <button type="button" className="ab-tools__pause" onClick={() => setPaused(value => !value)} aria-controls="ab-tools-track">
          {paused ? <Play size={16} aria-hidden /> : <Pause size={16} aria-hidden />}
          {paused ? 'Resume motion' : 'Pause motion'}
        </button>
      </header>
      <div className="ab-tools__viewport" role="region" aria-label="Tool groups" tabIndex={0}>
        <div className="ab-tools__track" id="ab-tools-track">
          {[false, true].map(clone => (
            <ul className="ab-tools__sequence" key={String(clone)} aria-hidden={clone || undefined} data-clone={clone || undefined}>
              {capabilities.map((group, index) => (
                <li className="ab-tools__group" key={group.title} data-group={index}>
                  <h4>{group.title}</h4>
                  <ul className="ab-tools__logos">
                    {group.tools.map(tool => (
                      <li className="ab-tools__logo" key={tool.name} title={clone ? undefined : tool.name}>
                        <span className="ab-tools__logo-mark">
                          <img src={tool.logo} alt="" width={30} height={30} decoding="async" />
                        </span>
                        <span className="ab-tools__logo-name">{tool.name}</span>
                      </li>
                    ))}
                  </ul>
                </li>
              ))}
            </ul>
          ))}
        </div>
      </div>
    </section>
  )
}

export function Credential({ c }: { c: AboutCredential }) {
  const preview = useRef<HTMLDialogElement>(null)
  return (
    <>
    <button type="button" className="ab__cred" onClick={() => preview.current?.showModal()} aria-haspopup="dialog">
      <img className="ab__cred-preview" src={c.image.src} alt={c.image.alt} width={c.image.width} height={c.image.height} loading="lazy" decoding="async" />
      <span className="ab__cred-copy">
        <b>{c.title}</b>
        <span className="ab__cred-issuer">{c.issuer}</span>
        <time dateTime={c.date}>{c.completed}</time>
        <span className="ab__cred-description">{c.description}</span>
        <span className="ab__cred-link">
          View certificate
          <ArrowUpRight className="ab__cred-go" size={16} weight="bold" aria-hidden />
        </span>
      </span>
    </button>
    <dialog
      ref={preview}
      className="certificate-preview"
      aria-labelledby={`certificate-title-${c.id}`}
      onClick={(event) => { if (event.target === event.currentTarget) preview.current?.close() }}
    >
      <div className="certificate-preview__panel">
        <header className="certificate-preview__header">
          <h2 id={`certificate-title-${c.id}`}>{c.title}</h2>
          <button type="button" onClick={() => preview.current?.close()} aria-label="Close certificate preview">×</button>
        </header>
        <div className="certificate-preview__image">
          <img src={c.image.src} alt={c.image.alt} width={c.image.width} height={c.image.height} loading="lazy" />
        </div>
        <a className="certificate-preview__download" href={c.href} download>Download PDF <ArrowUpRight size={16} aria-hidden /></a>
      </div>
    </dialog>
    </>
  )
}

/**
 * About: portrait and story share an editorial grid, with capabilities and credentials below.
 * The portrait uses the existing scroll treatment and respects reduced motion.
 */
export function AboutSection() {
  const s = aboutSection
  return (
    <section id="about" className="ab" aria-labelledby="ab-title">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: personLd }} />
      <header>
        <p className="wk-eyebrow">{s.eyebrow}</p>
        <h2 id="ab-title" className="wk-title">
          <span>{s.titleThin}</span> <span className="wk-title__bold">{s.titleBold}</span>
        </h2>
        <p className="ab__lede">{s.lede}</p>
      </header>

      <div className="ab__stage">
        <p className="ab__lead">
          {s.lead} <span>{s.leadQuiet}</span>
        </p>
        <div className="ab__pic">
          <img
            src={s.picture.src}
            alt={s.picture.alt}
            width={s.picture.width}
            height={s.picture.height}
            loading="lazy"
            decoding="async"
          />
        </div>
      </div>

      <div className="ab__below">
        <p className="ab__note">
          <strong>{s.note.company}</strong>, and{' '}
          <a href={s.note.product.href} target="_blank" rel="noopener noreferrer">
            {s.note.product.label}
          </a>{' '}
          {s.note.rest}
        </p>
        <CapabilityMarquee />
      </div>

      <section id="certificates" className="ab__certificates" aria-labelledby="ab-certificates-title">
        <h3 id="ab-certificates-title">Certificates of <span className="wk-title__bold">completion</span></h3>
        <p className="ab__certificates-intro">Completed training in AI automation, connected workflows, and CRM systems.</p>
        <ul className="ab__creds">
          {credentials.map((c) => (
            <li key={c.id}><Credential c={c} /></li>
          ))}
        </ul>
      </section>

    </section>
  )
}
