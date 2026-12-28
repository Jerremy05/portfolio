import { useLayoutEffect, type RefObject } from 'react'

const RAIL_CENTER = 38 // px: middle of the 76px rail, where every icon already sits
const RAIL_PIC = 44 // px: the picture's size on the rail
const RAIL_PIC_GAP = 14 // px: space under the picture on the rail

/** Left/top offset of `el` inside `root`, from layout (offsets ignore transforms, so this is stable while collapsed). */
function offsetWithin(el: HTMLElement, root: HTMLElement): { left: number; top: number } {
  let left = 0
  let top = 0
  let node: HTMLElement | null = el
  while (node && node !== root) {
    left += node.offsetLeft
    top += node.offsetTop
    node = node.offsetParent as HTMLElement | null
  }
  return { left, top }
}

/**
 * Measures how the centered header folds onto the rail and writes it as CSS vars on the panel:
 * --mark-x (logo mark slide), --pic-x / --pic-scale (picture slide + shrink), --dy (how far the
 * menu moves up beneath the smaller portrait).
 */
export function useRailGeometry(panelRef: RefObject<HTMLDivElement | null>) {
  useLayoutEffect(() => {
    const panel = panelRef.current
    const head = panel?.querySelector<HTMLElement>('.sb-head')
    const mark = panel?.querySelector<HTMLElement>('.sb-logo__mark')
    const pic = panel?.querySelector<HTMLElement>('.sb-pic')
    if (!panel || !head || !pic) return

    const measure = () => {
      const markBox = mark ? offsetWithin(mark, panel) : null
      const picBox = offsetWithin(pic, panel)
      const headBox = offsetWithin(head, panel)
      if (mark && markBox) panel.style.setProperty('--mark-x', `${RAIL_CENTER - (markBox.left + mark.offsetWidth / 2)}px`)
      panel.style.setProperty('--pic-x', `${RAIL_CENTER - (picBox.left + pic.offsetWidth / 2)}px`)
      panel.style.setProperty('--pic-scale', String(RAIL_PIC / pic.offsetWidth))
      const railHeadBottom = picBox.top + RAIL_PIC + RAIL_PIC_GAP
      const dy = Math.max(0, headBox.top + head.offsetHeight - railHeadBottom)
      panel.style.setProperty('--dy', `${dy}px`)
    }

    // No synchronous first measure: it forced the whole first page layout inside the boot script
    // (~90ms, Lighthouse forced-reflow). The observer's first callback lands after the browser's own
    // layout and before paint, so the rail still folds right on the first frame.
    const observer = new ResizeObserver(measure)
    observer.observe(head)
    observer.observe(panel)
    document.fonts.ready.then(measure)
    return () => observer.disconnect()
  }, [panelRef])
}
