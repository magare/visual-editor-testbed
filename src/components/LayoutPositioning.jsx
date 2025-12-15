import './LayoutPositioning.css'

export default function LayoutPositioning() {
  return (
    <div className="positioning-tests">
      {/* Static Positioning */}
      <section className="test-section">
        <h3 className="test-section-title">Static (Default)</h3>
        <div className="position-demo-container">
          <div className="pos-static">Static Element 1</div>
          <div className="pos-static">Static Element 2</div>
          <div className="pos-static">Static Element 3</div>
        </div>
      </section>

      {/* Relative Positioning */}
      <section className="test-section">
        <h3 className="test-section-title">Relative Positioning</h3>
        <div className="position-demo-container">
          <div className="pos-static">Normal Flow</div>
          <div className="pos-relative offset-example">
            Relative (top: 20px, left: 30px)
          </div>
          <div className="pos-static">Normal Flow (notice the gap)</div>
        </div>
      </section>

      {/* Absolute Positioning */}
      <section className="test-section">
        <h3 className="test-section-title">Absolute Positioning</h3>
        <div className="absolute-container">
          <div className="pos-absolute abs-top-left">Top Left</div>
          <div className="pos-absolute abs-top-right">Top Right</div>
          <div className="pos-absolute abs-bottom-left">Bottom Left</div>
          <div className="pos-absolute abs-bottom-right">Bottom Right</div>
          <div className="pos-absolute abs-center">Center</div>
          <p className="placeholder-text">
            This container has position: relative, making it the positioning context
            for all absolutely positioned children.
          </p>
        </div>
      </section>

      {/* Fixed Positioning */}
      <section className="test-section">
        <h3 className="test-section-title">Fixed Positioning (Demo Box)</h3>
        <div className="fixed-demo-wrapper">
          <div className="fixed-demo-viewport">
            <div className="pos-fixed-demo fixed-top">Fixed Top</div>
            <div className="pos-fixed-demo fixed-bottom">Fixed Bottom</div>
            <div className="scrollable-content">
              <p>Scroll this container to see fixed elements stay in place.</p>
              {[...Array(10)].map((_, i) => (
                <p key={i}>Scrollable content line {i + 1}</p>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Sticky Positioning */}
      <section className="test-section">
        <h3 className="test-section-title">Sticky Positioning</h3>
        <div className="sticky-demo-container">
          {['Section A', 'Section B', 'Section C'].map((section, idx) => (
            <div key={section} className="sticky-section">
              <div className="pos-sticky sticky-header">
                {section} Header (Sticky)
              </div>
              <div className="sticky-content">
                {[...Array(4)].map((_, i) => (
                  <p key={i}>Content item {i + 1} of {section}</p>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Float Layout */}
      <section className="test-section">
        <h3 className="test-section-title">Float Layout</h3>
        <div className="float-container clearfix">
          <div className="float-left">Float Left</div>
          <div className="float-right">Float Right</div>
          <p className="float-text">
            This text wraps around the floated elements. Floats were historically used
            for page layouts before Flexbox and Grid. Notice how the text flows around
            the floated boxes. This is classic CSS behavior that your extension should
            handle correctly.
          </p>
        </div>
      </section>

      {/* Clearfix */}
      <section className="test-section">
        <h3 className="test-section-title">Float with Clear</h3>
        <div className="clear-demo">
          <div className="float-left">Float Left 1</div>
          <div className="float-left">Float Left 2</div>
          <div className="clear-both">Cleared Element</div>
          <div className="float-right">Float Right</div>
          <div className="clear-right">Clear Right Only</div>
        </div>
      </section>

      {/* Offset Properties */}
      <section className="test-section">
        <h3 className="test-section-title">Offset Properties (inset)</h3>
        <div className="inset-demo-grid">
          <div className="inset-demo">
            <span className="test-label">top: 10px</span>
            <div className="inset-container">
              <div className="pos-absolute inset-top">Top</div>
            </div>
          </div>
          <div className="inset-demo">
            <span className="test-label">right: 10px</span>
            <div className="inset-container">
              <div className="pos-absolute inset-right">Right</div>
            </div>
          </div>
          <div className="inset-demo">
            <span className="test-label">bottom: 10px</span>
            <div className="inset-container">
              <div className="pos-absolute inset-bottom">Bottom</div>
            </div>
          </div>
          <div className="inset-demo">
            <span className="test-label">left: 10px</span>
            <div className="inset-container">
              <div className="pos-absolute inset-left">Left</div>
            </div>
          </div>
          <div className="inset-demo">
            <span className="test-label">inset: 10px (all sides)</span>
            <div className="inset-container">
              <div className="pos-absolute inset-all">Inset All</div>
            </div>
          </div>
          <div className="inset-demo">
            <span className="test-label">inset: 10px 20px (y x)</span>
            <div className="inset-container">
              <div className="pos-absolute inset-yx">Inset Y/X</div>
            </div>
          </div>
        </div>
      </section>

      {/* Centering Techniques */}
      <section className="test-section">
        <h3 className="test-section-title">Centering with Position</h3>
        <div className="centering-grid">
          <div className="centering-demo">
            <span className="test-label">Transform Translate</span>
            <div className="center-container">
              <div className="pos-absolute center-transform">Centered</div>
            </div>
          </div>
          <div className="centering-demo">
            <span className="test-label">Inset 0 + Margin Auto</span>
            <div className="center-container">
              <div className="pos-absolute center-inset-margin">Centered</div>
            </div>
          </div>
          <div className="centering-demo">
            <span className="test-label">Calc Positioning</span>
            <div className="center-container">
              <div className="pos-absolute center-calc">Centered</div>
            </div>
          </div>
        </div>
      </section>

      {/* Containing Block */}
      <section className="test-section">
        <h3 className="test-section-title">Containing Block Context</h3>
        <div className="containing-outer">
          <div className="containing-middle">
            <div className="containing-inner">
              <div className="pos-absolute contained-element">
                Positioned relative to the red border (position: relative)
              </div>
              <p>Inner content. The blue box is absolutely positioned.</p>
            </div>
            Middle has position: relative (red border)
          </div>
          Outer container (gray border)
        </div>
      </section>

      {/* Multi-column Layout */}
      <section className="test-section">
        <h3 className="test-section-title">Multi-column Layout</h3>
        <div className="multicol-demo">
          <p>
            This text is laid out in multiple columns using the CSS multi-column layout.
            It automatically flows from one column to the next as the content fills up.
            This is different from Grid or Flexbox - it&apos;s specifically designed for
            text-heavy content like newspapers or magazines.
          </p>
          <p>
            Column breaks happen automatically, but can also be controlled with
            break-before and break-after properties. The gap between columns is
            controlled by column-gap.
          </p>
          <p>
            Visual editing of multi-column layouts should handle column-count,
            column-width, column-gap, and column-rule properties.
          </p>
        </div>
      </section>
    </div>
  )
}
