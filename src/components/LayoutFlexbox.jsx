import './LayoutFlexbox.css'

export default function LayoutFlexbox() {
  return (
    <div className="flexbox-tests">
      {/* Basic Flex Directions */}
      <section className="test-section">
        <h3 className="test-section-title">Flex Direction</h3>
        <div className="flex-demo-grid">
          <div className="flex-demo-item">
            <span className="test-label">Row (default)</span>
            <div className="flex-container flex-row justify-between">
              <div className="flex-child">1</div>
              <div className="flex-child">2</div>
              <div className="flex-child">3</div>
            </div>
          </div>
          <div className="flex-demo-item">
            <span className="test-label">Row Reverse</span>
            <div className="flex-container flex-row-reverse">
              <div className="flex-child">1</div>
              <div className="flex-child">2</div>
              <div className="flex-child">3</div>
            </div>
          </div>
          <div className="flex-demo-item">
            <span className="test-label">Column</span>
            <div className="flex-container flex-column">
              <div className="flex-child">1</div>
              <div className="flex-child">2</div>
              <div className="flex-child">3</div>
            </div>
          </div>
          <div className="flex-demo-item">
            <span className="test-label">Column Reverse</span>
            <div className="flex-container flex-column-reverse">
              <div className="flex-child">1</div>
              <div className="flex-child">2</div>
              <div className="flex-child">3</div>
            </div>
          </div>
        </div>
      </section>

      {/* Justify Content */}
      <section className="test-section">
        <h3 className="test-section-title">Justify Content</h3>
        <div className="justify-demos">
          <div className="justify-demo">
            <span className="test-label">flex-start</span>
            <div className="flex-container justify-start">
              <div className="flex-child-sm">A</div>
              <div className="flex-child-sm">B</div>
              <div className="flex-child-sm">C</div>
            </div>
          </div>
          <div className="justify-demo">
            <span className="test-label">center</span>
            <div className="flex-container justify-center">
              <div className="flex-child-sm">A</div>
              <div className="flex-child-sm">B</div>
              <div className="flex-child-sm">C</div>
            </div>
          </div>
          <div className="justify-demo">
            <span className="test-label">flex-end</span>
            <div className="flex-container justify-end">
              <div className="flex-child-sm">A</div>
              <div className="flex-child-sm">B</div>
              <div className="flex-child-sm">C</div>
            </div>
          </div>
          <div className="justify-demo">
            <span className="test-label">space-between</span>
            <div className="flex-container justify-between">
              <div className="flex-child-sm">A</div>
              <div className="flex-child-sm">B</div>
              <div className="flex-child-sm">C</div>
            </div>
          </div>
          <div className="justify-demo">
            <span className="test-label">space-around</span>
            <div className="flex-container justify-around">
              <div className="flex-child-sm">A</div>
              <div className="flex-child-sm">B</div>
              <div className="flex-child-sm">C</div>
            </div>
          </div>
          <div className="justify-demo">
            <span className="test-label">space-evenly</span>
            <div className="flex-container justify-evenly">
              <div className="flex-child-sm">A</div>
              <div className="flex-child-sm">B</div>
              <div className="flex-child-sm">C</div>
            </div>
          </div>
        </div>
      </section>

      {/* Align Items */}
      <section className="test-section">
        <h3 className="test-section-title">Align Items</h3>
        <div className="flex-demo-grid">
          <div className="flex-demo-item">
            <span className="test-label">stretch (default)</span>
            <div className="flex-container flex-tall align-stretch">
              <div className="flex-child-auto">Stretch</div>
              <div className="flex-child-auto">Me</div>
            </div>
          </div>
          <div className="flex-demo-item">
            <span className="test-label">flex-start</span>
            <div className="flex-container flex-tall align-start">
              <div className="flex-child">Top</div>
              <div className="flex-child">Aligned</div>
            </div>
          </div>
          <div className="flex-demo-item">
            <span className="test-label">center</span>
            <div className="flex-container flex-tall align-center">
              <div className="flex-child">Center</div>
              <div className="flex-child">Aligned</div>
            </div>
          </div>
          <div className="flex-demo-item">
            <span className="test-label">flex-end</span>
            <div className="flex-container flex-tall align-end">
              <div className="flex-child">Bottom</div>
              <div className="flex-child">Aligned</div>
            </div>
          </div>
          <div className="flex-demo-item">
            <span className="test-label">baseline</span>
            <div className="flex-container flex-tall align-baseline">
              <div className="flex-child" style={{ fontSize: '24px', paddingTop: '20px' }}>Big</div>
              <div className="flex-child" style={{ fontSize: '12px' }}>Small</div>
              <div className="flex-child" style={{ fontSize: '18px', paddingTop: '10px' }}>Med</div>
            </div>
          </div>
        </div>
      </section>

      {/* Flex Wrap */}
      <section className="test-section">
        <h3 className="test-section-title">Flex Wrap</h3>
        <div className="wrap-demos">
          <div className="wrap-demo">
            <span className="test-label">nowrap (default)</span>
            <div className="flex-container flex-nowrap">
              {[1, 2, 3, 4, 5, 6, 7, 8].map(n => (
                <div key={n} className="flex-child-fixed">Item {n}</div>
              ))}
            </div>
          </div>
          <div className="wrap-demo">
            <span className="test-label">wrap</span>
            <div className="flex-container flex-wrap">
              {[1, 2, 3, 4, 5, 6, 7, 8].map(n => (
                <div key={n} className="flex-child-fixed">Item {n}</div>
              ))}
            </div>
          </div>
          <div className="wrap-demo">
            <span className="test-label">wrap-reverse</span>
            <div className="flex-container flex-wrap-reverse">
              {[1, 2, 3, 4, 5, 6, 7, 8].map(n => (
                <div key={n} className="flex-child-fixed">Item {n}</div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Flex Grow, Shrink, Basis */}
      <section className="test-section">
        <h3 className="test-section-title">Flex Grow / Shrink / Basis</h3>
        <div className="grow-demos">
          <div className="grow-demo">
            <span className="test-label">flex-grow: 0, 1, 2</span>
            <div className="flex-container">
              <div className="flex-child flex-grow-0">grow: 0</div>
              <div className="flex-child flex-grow-1">grow: 1</div>
              <div className="flex-child flex-grow-2">grow: 2</div>
            </div>
          </div>
          <div className="grow-demo">
            <span className="test-label">flex-basis: auto, 100px, 200px</span>
            <div className="flex-container">
              <div className="flex-child flex-basis-auto">auto</div>
              <div className="flex-child flex-basis-100">100px</div>
              <div className="flex-child flex-basis-200">200px</div>
            </div>
          </div>
          <div className="grow-demo">
            <span className="test-label">flex shorthand: 1, 2, 1</span>
            <div className="flex-container">
              <div className="flex-child flex-1">flex: 1</div>
              <div className="flex-child flex-2">flex: 2</div>
              <div className="flex-child flex-1">flex: 1</div>
            </div>
          </div>
        </div>
      </section>

      {/* Gap Property */}
      <section className="test-section">
        <h3 className="test-section-title">Gap Property</h3>
        <div className="flex-demo-grid">
          <div className="flex-demo-item">
            <span className="test-label">gap: 0</span>
            <div className="flex-container gap-0">
              <div className="flex-child-sm">1</div>
              <div className="flex-child-sm">2</div>
              <div className="flex-child-sm">3</div>
            </div>
          </div>
          <div className="flex-demo-item">
            <span className="test-label">gap: 8px</span>
            <div className="flex-container gap-8">
              <div className="flex-child-sm">1</div>
              <div className="flex-child-sm">2</div>
              <div className="flex-child-sm">3</div>
            </div>
          </div>
          <div className="flex-demo-item">
            <span className="test-label">gap: 16px</span>
            <div className="flex-container gap-16">
              <div className="flex-child-sm">1</div>
              <div className="flex-child-sm">2</div>
              <div className="flex-child-sm">3</div>
            </div>
          </div>
          <div className="flex-demo-item">
            <span className="test-label">row-gap: 8px, column-gap: 24px</span>
            <div className="flex-container flex-wrap gap-mixed">
              <div className="flex-child-fixed">1</div>
              <div className="flex-child-fixed">2</div>
              <div className="flex-child-fixed">3</div>
              <div className="flex-child-fixed">4</div>
            </div>
          </div>
        </div>
      </section>

      {/* Order Property */}
      <section className="test-section">
        <h3 className="test-section-title">Order Property</h3>
        <div className="flex-container">
          <div className="flex-child order-3">Order: 3 (first in DOM)</div>
          <div className="flex-child order-1">Order: 1 (second in DOM)</div>
          <div className="flex-child order-2">Order: 2 (third in DOM)</div>
        </div>
      </section>

      {/* Align Self */}
      <section className="test-section">
        <h3 className="test-section-title">Align Self</h3>
        <div className="flex-container flex-tall align-center">
          <div className="flex-child self-start">self: start</div>
          <div className="flex-child self-center">self: center</div>
          <div className="flex-child self-end">self: end</div>
          <div className="flex-child self-stretch">self: stretch</div>
        </div>
      </section>

      {/* Nested Flexbox */}
      <section className="test-section">
        <h3 className="test-section-title">Nested Flexbox</h3>
        <div className="flex-container flex-column">
          <div className="flex-container justify-between nested-row">
            <div className="flex-child">Top Left</div>
            <div className="flex-child">Top Right</div>
          </div>
          <div className="flex-container justify-center nested-row">
            <div className="flex-child">Middle Center</div>
          </div>
          <div className="flex-container justify-between nested-row">
            <div className="flex-child">Bottom Left</div>
            <div className="flex-container flex-column">
              <div className="flex-child-sm">Nested 1</div>
              <div className="flex-child-sm">Nested 2</div>
            </div>
            <div className="flex-child">Bottom Right</div>
          </div>
        </div>
      </section>
    </div>
  )
}
