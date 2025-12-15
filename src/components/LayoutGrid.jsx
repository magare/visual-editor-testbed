import './LayoutGrid.css'

export default function LayoutGrid() {
  return (
    <div className="grid-tests">
      {/* Basic Grid */}
      <section className="test-section">
        <h3 className="test-section-title">Basic Grid Templates</h3>
        <div className="grid-demo-container">
          <div className="grid-demo">
            <span className="test-label">3 Equal Columns</span>
            <div className="grid-3-cols">
              <div className="grid-item">1</div>
              <div className="grid-item">2</div>
              <div className="grid-item">3</div>
            </div>
          </div>
          <div className="grid-demo">
            <span className="test-label">4 Equal Columns</span>
            <div className="grid-4-cols">
              <div className="grid-item">1</div>
              <div className="grid-item">2</div>
              <div className="grid-item">3</div>
              <div className="grid-item">4</div>
            </div>
          </div>
          <div className="grid-demo">
            <span className="test-label">2 Rows, 3 Columns</span>
            <div className="grid-2x3">
              {[1, 2, 3, 4, 5, 6].map(n => (
                <div key={n} className="grid-item">{n}</div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Fractional Units */}
      <section className="test-section">
        <h3 className="test-section-title">Fractional Units (fr)</h3>
        <div className="fr-demos">
          <div className="fr-demo">
            <span className="test-label">1fr 1fr 1fr</span>
            <div className="grid-fr-equal">
              <div className="grid-item">1fr</div>
              <div className="grid-item">1fr</div>
              <div className="grid-item">1fr</div>
            </div>
          </div>
          <div className="fr-demo">
            <span className="test-label">1fr 2fr 1fr</span>
            <div className="grid-fr-121">
              <div className="grid-item">1fr</div>
              <div className="grid-item">2fr</div>
              <div className="grid-item">1fr</div>
            </div>
          </div>
          <div className="fr-demo">
            <span className="test-label">200px 1fr 200px</span>
            <div className="grid-fr-mixed">
              <div className="grid-item">200px</div>
              <div className="grid-item">1fr</div>
              <div className="grid-item">200px</div>
            </div>
          </div>
        </div>
      </section>

      {/* Auto-fit and Auto-fill */}
      <section className="test-section">
        <h3 className="test-section-title">Auto-fit vs Auto-fill</h3>
        <div className="auto-demos">
          <div className="auto-demo">
            <span className="test-label">auto-fit, minmax(100px, 1fr)</span>
            <div className="grid-auto-fit">
              {[1, 2, 3, 4, 5].map(n => (
                <div key={n} className="grid-item">Item {n}</div>
              ))}
            </div>
          </div>
          <div className="auto-demo">
            <span className="test-label">auto-fill, minmax(100px, 1fr)</span>
            <div className="grid-auto-fill">
              {[1, 2, 3].map(n => (
                <div key={n} className="grid-item">Item {n}</div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Grid Gap */}
      <section className="test-section">
        <h3 className="test-section-title">Grid Gap</h3>
        <div className="grid-demo-container">
          <div className="grid-demo">
            <span className="test-label">gap: 0</span>
            <div className="grid-3-cols grid-gap-0">
              {[1, 2, 3, 4, 5, 6].map(n => (
                <div key={n} className="grid-item">{n}</div>
              ))}
            </div>
          </div>
          <div className="grid-demo">
            <span className="test-label">gap: 16px</span>
            <div className="grid-3-cols grid-gap-16">
              {[1, 2, 3, 4, 5, 6].map(n => (
                <div key={n} className="grid-item">{n}</div>
              ))}
            </div>
          </div>
          <div className="grid-demo">
            <span className="test-label">row-gap: 8px, column-gap: 24px</span>
            <div className="grid-3-cols grid-gap-mixed">
              {[1, 2, 3, 4, 5, 6].map(n => (
                <div key={n} className="grid-item">{n}</div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Spanning Rows and Columns */}
      <section className="test-section">
        <h3 className="test-section-title">Grid Spanning</h3>
        <div className="grid-span-demo">
          <div className="grid-item span-2-cols">Span 2 Columns</div>
          <div className="grid-item">Normal</div>
          <div className="grid-item span-2-rows">Span 2 Rows</div>
          <div className="grid-item">Normal</div>
          <div className="grid-item">Normal</div>
          <div className="grid-item span-2-cols span-2-rows">Span 2x2</div>
          <div className="grid-item">Normal</div>
          <div className="grid-item">Normal</div>
          <div className="grid-item">Normal</div>
        </div>
      </section>

      {/* Grid Template Areas */}
      <section className="test-section">
        <h3 className="test-section-title">Grid Template Areas</h3>
        <div className="grid-areas-demo">
          <div className="grid-item area-header">Header</div>
          <div className="grid-item area-sidebar">Sidebar</div>
          <div className="grid-item area-main">Main Content</div>
          <div className="grid-item area-footer">Footer</div>
        </div>
      </section>

      {/* Alignment */}
      <section className="test-section">
        <h3 className="test-section-title">Grid Alignment</h3>
        <div className="grid-demo-container">
          <div className="grid-demo">
            <span className="test-label">justify-items: start</span>
            <div className="grid-3-cols grid-align-start">
              <div className="grid-item-small">1</div>
              <div className="grid-item-small">2</div>
              <div className="grid-item-small">3</div>
            </div>
          </div>
          <div className="grid-demo">
            <span className="test-label">justify-items: center</span>
            <div className="grid-3-cols grid-align-center">
              <div className="grid-item-small">1</div>
              <div className="grid-item-small">2</div>
              <div className="grid-item-small">3</div>
            </div>
          </div>
          <div className="grid-demo">
            <span className="test-label">justify-items: end</span>
            <div className="grid-3-cols grid-align-end">
              <div className="grid-item-small">1</div>
              <div className="grid-item-small">2</div>
              <div className="grid-item-small">3</div>
            </div>
          </div>
        </div>
      </section>

      {/* Place Items */}
      <section className="test-section">
        <h3 className="test-section-title">Place Items (Center Everything)</h3>
        <div className="grid-place-center">
          <div className="grid-item-small">Centered</div>
          <div className="grid-item-small">Centered</div>
          <div className="grid-item-small">Centered</div>
          <div className="grid-item-small">Centered</div>
        </div>
      </section>

      {/* Explicit Row/Column Placement */}
      <section className="test-section">
        <h3 className="test-section-title">Explicit Placement</h3>
        <div className="grid-explicit">
          <div className="grid-item placed-1">row 1, col 1</div>
          <div className="grid-item placed-2">row 1, col 3</div>
          <div className="grid-item placed-3">row 2, col 2</div>
          <div className="grid-item placed-4">row 3, col 1-3</div>
        </div>
      </section>

      {/* Dense Packing */}
      <section className="test-section">
        <h3 className="test-section-title">Auto Flow Dense</h3>
        <div className="grid-dense">
          <div className="grid-item span-2-cols">Wide 1</div>
          <div className="grid-item">A</div>
          <div className="grid-item span-2-cols">Wide 2</div>
          <div className="grid-item">B</div>
          <div className="grid-item">C</div>
          <div className="grid-item">D</div>
        </div>
      </section>

      {/* Subgrid Simulation */}
      <section className="test-section">
        <h3 className="test-section-title">Nested Grids</h3>
        <div className="grid-nested-outer">
          <div className="grid-item">Outer 1</div>
          <div className="grid-nested-inner">
            <div className="grid-item-sm">Inner 1</div>
            <div className="grid-item-sm">Inner 2</div>
            <div className="grid-item-sm">Inner 3</div>
            <div className="grid-item-sm">Inner 4</div>
          </div>
          <div className="grid-item">Outer 2</div>
        </div>
      </section>
    </div>
  )
}
