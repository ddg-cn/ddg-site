import DefaultTheme from 'vitepress/theme'
import { inBrowser } from 'vitepress'
import './custom.css'

// Sidebar accordion: opening one top-level group closes the other top-level groups.
// VitePress renders a collapsible group as .VPSidebarItem.level-0.collapsible and marks it
// .collapsed when shut; clicking its .item header toggles it. We listen for those clicks and
// click the headers of the other open groups, so VitePress keeps its own state in step.
// The handler runs in the capture phase and waits a tick, so it sees the toggled state.
function setupAccordion() {
  document.addEventListener('click', (e) => {
    const target = e.target as HTMLElement | null
    const header = target?.closest('.VPSidebar .VPSidebarItem.level-0.collapsible > .item')
    if (!header) return
    const group = header.parentElement as HTMLElement
    // Runs after VitePress has toggled the clicked group
    setTimeout(() => {
      if (group.classList.contains('collapsed')) return
      document
        .querySelectorAll<HTMLElement>('.VPSidebar .VPSidebarItem.level-0.collapsible:not(.collapsed)')
        .forEach((other) => {
          if (other === group) return
          ;(other.querySelector(':scope > .item') as HTMLElement | null)?.click()
        })
    }, 0)
  }, true) // capture: the sidebar stops click propagation, so a bubbling listener never fires
}

export default {
  extends: DefaultTheme,
  enhanceApp() {
    if (inBrowser) setupAccordion()
  },
}
