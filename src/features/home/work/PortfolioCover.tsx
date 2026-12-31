import { ChatCircle, EnvelopeSimple, GridFour, ShoppingCart, Table } from '@phosphor-icons/react'
import { tools } from '@/content/tools'

type StackTool = { name: string; logo?: string; icon?: typeof EnvelopeSimple }

const platforms: StackTool[] = [tools.toolB, tools.toolG, tools.toolJ, tools.toolL]

// Use descriptive, open-source symbols where a product's brand mark has
// additional usage restrictions. The adjacent product names remain explicit.
const groups: { name: string; tools: StackTool[] }[] = [
  {
    name: 'AI & voice',
    tools: [tools.toolA, tools.toolE, tools.toolR, tools.toolN],
  },
  {
    name: 'Communication & workspace',
    tools: [
      { name: 'Gmail', icon: EnvelopeSimple }, tools.toolC, tools.toolD,
      tools.toolF, { name: 'Google Sheets', icon: Table }, tools.toolP,
      { name: 'Facebook', icon: ChatCircle },
    ],
  },
  {
    name: 'Business operations',
    tools: [tools.toolH, tools.toolI, tools.toolK, { name: 'Airtable', icon: GridFour }],
  },
  {
    name: 'Web, commerce & data',
    tools: [
      tools.toolT, { name: 'WooCommerce', icon: ShoppingCart },
      { name: 'WordPress', logo: '/images/tools/wordpress.svg' },
      { name: 'JavaScript', logo: '/images/tools/javascript.svg' },
      { name: 'PHP', logo: '/images/tools/php.svg' },
    ],
  },
]

export const portfolioToolsDescription = `Tools: ${[...platforms, ...groups.flatMap(group => group.tools)].map(tool => tool.name).join(', ')}.`

function ToolLabel({ tool }: { tool: StackTool }) {
  const Icon = tool.icon
  return (
    <span className="portfolio-cover__tool">
      <span className="portfolio-cover__mark">
        {tool.logo ? <img src={tool.logo} alt="" width={48} height={48} loading="lazy" decoding="async" draggable={false} /> : Icon ? <Icon aria-hidden weight="regular" /> : null}
      </span>
      <span className="portfolio-cover__name">{tool.name}</span>
    </span>
  )
}

/** The portfolio as a connected ecosystem rather than a single project's screenshot. */
export function PortfolioCover() {
  return (
    <span className="portfolio-cover">
      <span className="portfolio-cover__core">
        <span className="portfolio-cover__intro">
          <span className="portfolio-cover__eyebrow">The automation ecosystem</span>
          <span className="portfolio-cover__headline">One connected <em>stack.</em></span>
        </span>
        <span className="portfolio-cover__platform-label">Core automation platforms</span>
        <span className="portfolio-cover__platforms">
          {platforms.map(tool => <ToolLabel key={tool.name} tool={tool} />)}
        </span>
      </span>
      <span className="portfolio-cover__network">
        {groups.map(group => (
          <span className="portfolio-cover__group" key={group.name}>
            <span className="portfolio-cover__group-title">{group.name}</span>
            <span className="portfolio-cover__integrations">
              {group.tools.map(tool => <ToolLabel key={tool.name} tool={tool} />)}
            </span>
          </span>
        ))}
      </span>
    </span>
  )
}
