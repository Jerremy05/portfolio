import { Link } from 'react-router'
import { ArrowUpRight } from '@phosphor-icons/react'
import { chapterPath, workChapters, workSection } from '@/content/home'
import { chapterPicture } from './chapter-picture'
import { ChapterFace } from './ChapterFace'
import { PortfolioCover, portfolioToolsDescription } from './PortfolioCover'
import { FeaturedProjects } from './FeaturedProjects'
import './work.css'

/** Tiles are lazy, so Chrome reads their real width (`auto`); the fallback is the largest tile's share
 *  of the screen (measured: ~37vw from 1280 up, ~62vw at 1024, ~85vw on phones). */
const TILE_SIZES = 'auto, (min-width: 1280px) 38vw, (min-width: 1024px) 62vw, 88vw'

/**
 * Work: a bento of the eight chapters. Every chapter on one screen as tiles of different sizes, the biggest
 * chapters largest (grid areas in work.css, keyed by chapter id); the tile is "A Clean frame". Nothing
 * holds: tiles rise in as they scroll into view. Every tile is a real link to /work/<chapter>, which opens that chapter's sheet over Home.
 */
export function WorkSection() {
  return (
    <section id="work" className="wk wb" aria-labelledby="work-title">
      <header className="wb__head">
        <p className="wk-eyebrow">Featured projects</p>
        <h2 id="work-title" className="wk-title">
          <span className="wk-title__thin">Connected systems for</span> <span className="wk-title__bold">real business needs.</span>
        </h2>
      </header>
      <FeaturedProjects />
      <header className="wb__head wb__portfolio-heading">
        <p className="wk-eyebrow">Complete portfolio</p>
        <h3 className="wk-title">
          <span className="wk-title__thin">{workSection.titleThin}</span> <span className="wk-title__bold">{workSection.titleBold}</span>
        </h3>
      </header>
      <ul className={`wb__grid${workChapters.length <= 2 ? ' wb__grid--compact' : ''}`}>
      {/* <ul className="wb__grid wb__grid--case-studies-only"> */}
        {workChapters.map((chapter) => {
        {/* {workChapters.filter((chapter) => chapter.id === 'case-studies').map((chapter) => { */}
          const pic = chapterPicture(chapter)
          const portfolio = chapter.id === 'case-studies'
          return (
            <li key={chapter.id} className="wb__cell" data-area={chapter.id}>
              <Link to={chapterPath(chapter.id)} state={{ sheet: true }} preventScrollReset className="wb__tile" data-kind={portfolio ? 'portfolio' : pic ? 'pic' : 'marks'} aria-description={portfolio ? portfolioToolsDescription : undefined}>
                <span className={`wb__media${portfolio ? ' wb__media--portfolio' : ''}`} aria-hidden>
                  {portfolio ? <PortfolioCover /> : pic ? (
                    <img
                      src={pic.src}
                      srcSet={pic.srcSet}
                      sizes={pic.srcSet ? TILE_SIZES : undefined}
                      alt=""
                      width={pic.width}
                      height={pic.height}
                      loading="lazy"
                      decoding="async"
                    />
                  ) : <ChapterFace chapter={chapter} foot={false} />}
                </span>
                <span className="wb__cap">
                  <b>{chapter.title}</b>
                  {portfolio ? (
                    <span className="wk-count wb__portfolio-action">Explore {chapter.count} {chapter.unit}<ArrowUpRight size={17} weight="bold" aria-hidden /></span>
                  ) : (
                    <span className="wk-count">
                      {chapter.count === 0 ? 'Coming soon' : `${chapter.count} ${chapter.unit}`}
                    </span>
                  )}
                </span>
              </Link>
            </li>
          )
        })}
      </ul>
      <span className="wb__icon-credits"><a href="/images/tools/portfolio-icon-credits.txt">Icon credits</a></span>
    </section>
  )
}
