import { tools } from '@/content/tools'

type StackTool = { name: string; logo?: string }

const platforms: StackTool[] = [
  tools.toolB, tools.toolG, tools.toolJ, tools.toolL,
]

const integrations: StackTool[] = [
  tools.toolA, tools.toolE, tools.toolR, tools.toolN,
  tools.toolC, tools.toolD, tools.toolF, { name: 'Gmail' }, { name: 'Google Sheets' },
  tools.toolH, tools.toolI, tools.toolP, tools.toolK, { name: 'Airtable' }, tools.toolT,
  { name: 'WooCommerce' }, { name: 'WordPress' }, { name: 'Facebook' },
  { name: 'JavaScript' }, { name: 'PHP' },
]

export const portfolioToolsDescription = `Tools: ${[...platforms, ...integrations].map(tool => tool.name).join(', ')}.`

function ToolLabel({ tool }: { tool: StackTool }) {
  return (
    <span className={`portfolio-cover__tool${tool.logo ? '' : ' portfolio-cover__tool--text'}`}>
      {tool.logo ? (
        <span className="portfolio-cover__mark">
          <img src={tool.logo} alt="" width={48} height={48} loading="lazy" decoding="async" draggable={false} />
        </span>
      ) : null}
      <span className="portfolio-cover__name">{tool.name}</span>
    </span>
  )
}

/** A responsive, static cover for the entire portfolio, not a single project's diagram. */
export function PortfolioCover() {
  return (
    <span className="portfolio-cover">
      <span className="portfolio-cover__label">Automation platforms</span>
      <span className="portfolio-cover__platforms">
        {platforms.map(tool => <ToolLabel key={tool.name} tool={tool} />)}
      </span>
      <span className="portfolio-cover__label portfolio-cover__label--integrations">Connected tools &amp; technologies</span>
      <span className="portfolio-cover__integrations">
        {integrations.map(tool => <ToolLabel key={tool.name} tool={tool} />)}
      </span>
    </span>
  )
}
