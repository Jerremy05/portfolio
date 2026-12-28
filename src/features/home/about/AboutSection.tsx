import { Link } from 'react-router'
import { caseStudyPath } from '@/content/work'
import { useEffect, useRef, useState } from 'react'
import { ArrowLeft, ArrowRight, ArrowUpRight } from '@phosphor-icons/react'
import { aboutSection, capabilities, credentials, type AboutCredential } from '@/content/about'
import { certification, externalLinks, socials } from '@/content/site'
import { personJsonLd } from '@/lib/seo'
import './about.css'

function ToolShelf() {
  const track = useRef<HTMLUListElement>(null)
  const [edges, setEdges] = useState({ start: true, end: false })

  useEffect(() => {
    const list = track.current!
    const update = () => {
      const start = list.scrollLeft <= 1
      const end = list.scrollLeft + list.clientWidth >= list.scrollWidth - 1
      setEdges(old => old.start === start && old.end === end ? old : { start, end })
    }
    const observer = new ResizeObserver(update)
    observer.observe(list)
    list.addEventListener('scroll', update)
    return () => {
      observer.disconnect()
      list.removeEventListener('scroll', update)
    }
  }, [])

  const move = (direction: number) => {
    const list = track.current!
    const step = list.firstElementChild!.getBoundingClientRect().width
    list.scrollBy({ left: direction * step })
  }

  return (
    <section className="tool-shelf" aria-labelledby="tool-title">
      <header>
        <h3 id="tool-title">Tools I use</h3>
        <button type="button" aria-label="Previous tool group" aria-controls="tool-track" disabled={edges.start} onClick={() => move(-1)}>
          <ArrowLeft size={21} aria-hidden />
        </button>
        <button type="button" aria-label="Next tool group" aria-controls="tool-track" disabled={edges.end} onClick={() => move(1)}>
          <ArrowRight size={21} aria-hidden />
        </button>
      </header>
      <ul ref={track} id="tool-track" tabIndex={0} aria-labelledby="tool-title">
        {capabilities.map((group, index) => (
          <li key={group.title}>
            <h4><span aria-hidden>{String(index + 1).padStart(2, '0')}</span>{group.title}</h4>
            <ul>
              {group.tools.map(tool => (
                <li key={tool.name}>
                  <img src={tool.logo} alt="" width={24} height={24} fetchPriority="low" />
                  {tool.name}
                </li>
              ))}
            </ul>
          </li>
        ))}
      </ul>
    </section>
  )
}

const personLd = personJsonLd({
  description: aboutSection.lede,
  skills: capabilities.map((c) => c.title),
  credential: { name: certification.title, id: certification.detail.replace(/^(Member|Credential) ID /, ''), url: certification.href },
  sameAs: [...socials.filter((s) => !s.partner).map((s) => s.href), ...(certification.href ? [certification.href] : [])],
  companyUrl: externalLinks.company,
})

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
        <figure className="ab-flow">
          <figcaption>{s.example.title}</figcaption>
          <ol>
            {s.example.steps.map(([label, detail]) => (
              <li key={label}><span>{label}</span>{detail}</li>
            ))}
          </ol>
          <Link to={caseStudyPath(s.example.project)}>
            View the Asana case study <ArrowUpRight size={16} aria-hidden />
          </Link>
        </figure>
      </div>

      <div className="ab__below">
        <p className="ab__note">
          <strong>{s.note.company}</strong>, and{' '}
          <a href={s.note.product.href} target="_blank" rel="noopener noreferrer">
            {s.note.product.label}
          </a>{' '}
          {s.note.rest}
        </p>
        <ToolShelf />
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
