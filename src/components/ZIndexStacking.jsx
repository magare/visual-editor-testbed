import './ZIndexStacking.css'

export default function ZIndexStacking() {
  return (
    <div className="zindex-tests">
      {/* Basic Z-Index */}
      <section className="test-section">
        <h3 className="test-section-title">Basic Z-Index Ordering</h3>
        <div className="basic-zindex-demo">
          <div className="z-box z-1">z-index: 1</div>
          <div className="z-box z-2">z-index: 2</div>
          <div className="z-box z-3">z-index: 3</div>
          <div className="z-box z-4">z-index: 4</div>
          <div className="z-box z-5">z-index: 5</div>
        </div>
      </section>

      {/* Stacking Context */}
      <section className="test-section">
        <h3 className="test-section-title">Stacking Contexts</h3>
        <div className="stacking-context-demo">
          <div className="stack-parent stack-a">
            <span className="stack-label">Parent A (z: 2)</span>
            <div className="stack-child stack-a-child">Child (z: 100)</div>
          </div>
          <div className="stack-parent stack-b">
            <span className="stack-label">Parent B (z: 3)</span>
            <div className="stack-child stack-b-child">Child (z: 1)</div>
          </div>
        </div>
        <p className="stack-note">Parent B's child appears above Parent A's child despite lower z-index (stacking context)</p>
      </section>

      {/* Negative Z-Index */}
      <section className="test-section">
        <h3 className="test-section-title">Negative Z-Index</h3>
        <div className="negative-z-demo">
          <div className="neg-z-container">
            <div className="neg-z-box neg-z-behind">z-index: -1 (behind)</div>
            <div className="neg-z-box neg-z-front">z-index: 1 (front)</div>
            <div className="neg-z-bg">Background element (no z-index)</div>
          </div>
        </div>
      </section>

      {/* Auto vs Integer */}
      <section className="test-section">
        <h3 className="test-section-title">Z-Index: auto vs Integer</h3>
        <div className="auto-int-demo">
          <div className="auto-container auto-parent">
            <span className="auto-label">z-index: auto</span>
            <div className="auto-child">Child z: 10</div>
          </div>
          <div className="auto-container int-parent">
            <span className="auto-label">z-index: 0</span>
            <div className="int-child">Child z: 10</div>
          </div>
        </div>
        <p className="stack-note">z-index: 0 creates a stacking context, auto does not</p>
      </section>

      {/* Position Required */}
      <section className="test-section">
        <h3 className="test-section-title">Position Affects Z-Index</h3>
        <div className="position-z-demo">
          <div className="pos-z-box pos-static">position: static (z-index ignored)</div>
          <div className="pos-z-box pos-relative">position: relative (z-index works)</div>
          <div className="pos-z-box pos-absolute">position: absolute (z-index works)</div>
        </div>
      </section>

      {/* Layered UI Elements */}
      <section className="test-section">
        <h3 className="test-section-title">Layered UI Simulation</h3>
        <div className="layered-ui-demo">
          <div className="ui-content">
            <p>Page Content</p>
            <button className="ui-btn">Regular Button</button>
          </div>
          <div className="ui-dropdown">
            <div className="dropdown-menu">
              <div className="dropdown-item">Option 1</div>
              <div className="dropdown-item">Option 2</div>
              <div className="dropdown-item">Option 3</div>
            </div>
          </div>
          <div className="ui-tooltip">Tooltip (z: 1000)</div>
          <div className="ui-modal-backdrop"></div>
          <div className="ui-modal">
            <p>Modal Dialog (z: 1050)</p>
          </div>
        </div>
      </section>

      {/* Overlapping Cards */}
      <section className="test-section">
        <h3 className="test-section-title">Overlapping Cards</h3>
        <div className="overlap-cards-demo">
          <div className="overlap-card overlap-1">Card 1</div>
          <div className="overlap-card overlap-2">Card 2</div>
          <div className="overlap-card overlap-3">Card 3</div>
          <div className="overlap-card overlap-4">Card 4</div>
          <div className="overlap-card overlap-5">Card 5</div>
        </div>
      </section>

      {/* Transform Creates Stacking Context */}
      <section className="test-section">
        <h3 className="test-section-title">Transform Creates Stacking Context</h3>
        <div className="transform-stack-demo">
          <div className="transform-parent no-transform">
            <span className="transform-label">No transform</span>
            <div className="transform-child">Child z: 100</div>
          </div>
          <div className="transform-parent with-transform">
            <span className="transform-label">With transform</span>
            <div className="transform-child">Child z: 100</div>
          </div>
          <div className="transform-sibling">Sibling z: 50</div>
        </div>
      </section>

      {/* Opacity Creates Stacking Context */}
      <section className="test-section">
        <h3 className="test-section-title">Opacity Creates Stacking Context</h3>
        <div className="opacity-stack-demo">
          <div className="opacity-parent opacity-1">
            <span className="opacity-label">opacity: 1</span>
            <div className="opacity-child">Child z: 100</div>
          </div>
          <div className="opacity-parent opacity-partial">
            <span className="opacity-label">opacity: 0.99</span>
            <div className="opacity-child">Child z: 100</div>
          </div>
          <div className="opacity-sibling">Sibling z: 50</div>
        </div>
      </section>

      {/* Fixed Position Stacking */}
      <section className="test-section">
        <h3 className="test-section-title">Fixed Elements (Within Container)</h3>
        <div className="fixed-stack-demo">
          <div className="fixed-sim fixed-header">Fixed Header (z: 100)</div>
          <div className="fixed-content">
            <p>Scrollable content area</p>
            <p>More content here...</p>
          </div>
          <div className="fixed-sim fixed-sidebar">Sidebar (z: 90)</div>
          <div className="fixed-sim fixed-fab">FAB (z: 110)</div>
        </div>
      </section>

      {/* Isolation Property */}
      <section className="test-section">
        <h3 className="test-section-title">Isolation Property</h3>
        <div className="isolation-demo">
          <div className="iso-container no-isolation">
            <span className="iso-label">No isolation</span>
            <div className="iso-box iso-mix">mix-blend-mode</div>
          </div>
          <div className="iso-container with-isolation">
            <span className="iso-label">isolation: isolate</span>
            <div className="iso-box iso-mix">mix-blend-mode</div>
          </div>
        </div>
      </section>

      {/* Common Z-Index Scale */}
      <section className="test-section">
        <h3 className="test-section-title">Z-Index Scale Reference</h3>
        <div className="z-scale-demo">
          <div className="z-scale-item z-dropdown">Dropdown: 1000</div>
          <div className="z-scale-item z-sticky">Sticky: 1020</div>
          <div className="z-scale-item z-fixed">Fixed: 1030</div>
          <div className="z-scale-item z-modal-backdrop">Modal Backdrop: 1040</div>
          <div className="z-scale-item z-modal">Modal: 1050</div>
          <div className="z-scale-item z-popover">Popover: 1060</div>
          <div className="z-scale-item z-tooltip">Tooltip: 1070</div>
        </div>
      </section>

      {/* Stacking Order */}
      <section className="test-section">
        <h3 className="test-section-title">Natural Stacking Order (No Z-Index)</h3>
        <div className="natural-stack-demo">
          <div className="natural-box natural-1">First in DOM</div>
          <div className="natural-box natural-2">Second in DOM</div>
          <div className="natural-box natural-3">Third in DOM</div>
          <p className="stack-note">Later elements in DOM stack above earlier ones</p>
        </div>
      </section>
    </div>
  )
}
