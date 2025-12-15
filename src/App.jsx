import { useState, useEffect, lazy, Suspense } from 'react'
import './App.css'

// Lazy load all components - CSS only loads when component is rendered
const LayoutFlexbox = lazy(() => import('./components/LayoutFlexbox'))
const LayoutGrid = lazy(() => import('./components/LayoutGrid'))
const LayoutPositioning = lazy(() => import('./components/LayoutPositioning'))
const Typography = lazy(() => import('./components/Typography'))
const BoxModel = lazy(() => import('./components/BoxModel'))
const ColorsBackgrounds = lazy(() => import('./components/ColorsBackgrounds'))
const ShadowsEffects = lazy(() => import('./components/ShadowsEffects'))
const TransformsAnimations = lazy(() => import('./components/TransformsAnimations'))
const FormsInputs = lazy(() => import('./components/FormsInputs'))
const Navigation = lazy(() => import('./components/Navigation'))
const Cards = lazy(() => import('./components/Cards'))
const Tables = lazy(() => import('./components/Tables'))
const MediaElements = lazy(() => import('./components/MediaElements'))
const NestedComplexity = lazy(() => import('./components/NestedComplexity'))
const EdgeCases = lazy(() => import('./components/EdgeCases'))
const ResponsiveElements = lazy(() => import('./components/ResponsiveElements'))
const InteractiveStates = lazy(() => import('./components/InteractiveStates'))
const ZIndexStacking = lazy(() => import('./components/ZIndexStacking'))
const OverflowScroll = lazy(() => import('./components/OverflowScroll'))
const PseudoElements = lazy(() => import('./components/PseudoElements'))

const sections = [
  { id: 'flexbox', name: 'Flexbox Layouts', component: LayoutFlexbox },
  { id: 'grid', name: 'CSS Grid Layouts', component: LayoutGrid },
  { id: 'positioning', name: 'Positioning', component: LayoutPositioning },
  { id: 'typography', name: 'Typography', component: Typography },
  { id: 'boxmodel', name: 'Box Model', component: BoxModel },
  { id: 'colors', name: 'Colors & Backgrounds', component: ColorsBackgrounds },
  { id: 'shadows', name: 'Shadows & Effects', component: ShadowsEffects },
  { id: 'transforms', name: 'Transforms & Animations', component: TransformsAnimations },
  { id: 'forms', name: 'Forms & Inputs', component: FormsInputs },
  { id: 'navigation', name: 'Navigation', component: Navigation },
  { id: 'cards', name: 'Cards & Containers', component: Cards },
  { id: 'tables', name: 'Tables & Lists', component: Tables },
  { id: 'media', name: 'Media Elements', component: MediaElements },
  { id: 'nested', name: 'Nested Complexity', component: NestedComplexity },
  { id: 'edge', name: 'Edge Cases', component: EdgeCases },
  { id: 'responsive', name: 'Responsive Elements', component: ResponsiveElements },
  { id: 'interactive', name: 'Interactive States', component: InteractiveStates },
  { id: 'zindex', name: 'Z-Index & Stacking', component: ZIndexStacking },
  { id: 'overflow', name: 'Overflow & Scroll', component: OverflowScroll },
  { id: 'pseudo', name: 'Pseudo Elements', component: PseudoElements },
]

function App() {
  const [activeSection, setActiveSection] = useState('flexbox')
  const [sidebarOpen, setSidebarOpen] = useState(true)
  const [theme, setTheme] = useState(() => {
    const savedTheme = localStorage.getItem('theme')
    return savedTheme || (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light')
  })

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme)
    localStorage.setItem('theme', theme)
  }, [theme])

  const toggleTheme = () => {
    setTheme(prevTheme => prevTheme === 'light' ? 'dark' : 'light')
  }

  const ActiveComponent = sections.find(s => s.id === activeSection)?.component || LayoutFlexbox

  return (
    <div className="app-container">
      {/* Fixed Header */}
      <header className="app-header">
        <button
          className="sidebar-toggle"
          onClick={() => setSidebarOpen(!sidebarOpen)}
        >
          ☰
        </button>
        <h1>Visual Editor Testbed</h1>
        <span className="header-badge">Chrome Extension Testing Lab</span>
        <button
          className="theme-toggle"
          onClick={toggleTheme}
          title={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}
        >
          {theme === 'light' ? '🌙' : '☀️'}
        </button>
      </header>

      <div className="app-body">
        {/* Sidebar Navigation */}
        <aside className={`app-sidebar ${sidebarOpen ? 'open' : 'closed'}`}>
          <nav className="sidebar-nav">
            {sections.map(section => (
              <button
                key={section.id}
                className={`nav-item ${activeSection === section.id ? 'active' : ''}`}
                onClick={() => setActiveSection(section.id)}
              >
                {section.name}
              </button>
            ))}
          </nav>
        </aside>

        {/* Main Content */}
        <main className="app-main">
          <div className="section-header">
            <h2>{sections.find(s => s.id === activeSection)?.name}</h2>
            <p className="section-description">
              Test area for visual editing scenarios
            </p>
          </div>
          <div className="section-content">
            <Suspense fallback={<div className="loading-fallback">Loading...</div>}>
              <ActiveComponent />
            </Suspense>
          </div>
        </main>
      </div>

      {/* Fixed Footer */}
      <footer className="app-footer">
        <span>Visual Editor Testbed v1.0</span>
        <span>|</span>
        <span>Current Section: {activeSection}</span>
      </footer>
    </div>
  )
}

export default App
