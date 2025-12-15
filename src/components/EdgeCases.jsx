import './EdgeCases.css'

export default function EdgeCases() {
  return (
    <div className="edge-cases-tests">
      {/* Inline Styles */}
      <section className="test-section">
        <h3 className="test-section-title">Inline Styles</h3>
        <div className="inline-style-demos">
          <div style={{ backgroundColor: '#3b82f6', color: 'white', padding: '16px', borderRadius: '8px' }}>
            Element with inline background and color
          </div>
          <div style={{ border: '3px dashed #ef4444', padding: '16px', margin: '8px 0' }}>
            Inline border styling
          </div>
          <div style={{
            transform: 'rotate(5deg)',
            background: 'linear-gradient(135deg, #8b5cf6, #06b6d4)',
            color: 'white',
            padding: '16px',
            borderRadius: '8px'
          }}>
            Inline transform and gradient
          </div>
          <div style={{ boxShadow: '0 10px 40px rgba(59, 130, 246, 0.5)', padding: '16px', borderRadius: '8px' }}>
            Inline box-shadow
          </div>
        </div>
      </section>

      {/* !important Overrides */}
      <section className="test-section">
        <h3 className="test-section-title">CSS Specificity & !important</h3>
        <div className="specificity-demos">
          <div className="base-style override-important">
            This element has !important in CSS
          </div>
          <div className="base-style" id="high-specificity">
            High specificity via ID selector
          </div>
          <div className="class1 class2 class3">
            Multiple classes (class1 class2 class3)
          </div>
          <div className="base-style" style={{ color: 'red' }}>
            Inline style vs class (inline wins for color)
          </div>
        </div>
      </section>

      {/* CSS Variables */}
      <section className="test-section">
        <h3 className="test-section-title">CSS Custom Properties (Variables)</h3>
        <div className="css-var-demos">
          <div className="var-box var-primary">Using --custom-bg</div>
          <div className="var-box var-secondary">Using --custom-color</div>
          <div className="var-box var-with-fallback">With fallback value</div>
          <div className="var-box var-inherited">
            Parent
            <div className="var-child">Child inherits</div>
          </div>
        </div>
      </section>

      {/* Calculated Values */}
      <section className="test-section">
        <h3 className="test-section-title">calc(), min(), max(), clamp()</h3>
        <div className="calc-demos">
          <div className="calc-box calc-width">width: calc(100% - 100px)</div>
          <div className="calc-box calc-padding">padding: calc(1rem + 10px)</div>
          <div className="calc-box min-width">width: min(300px, 100%)</div>
          <div className="calc-box max-width">width: max(200px, 50%)</div>
          <div className="calc-box clamp-width">width: clamp(200px, 50%, 400px)</div>
        </div>
      </section>

      {/* Empty Elements */}
      <section className="test-section">
        <h3 className="test-section-title">Empty Elements</h3>
        <div className="empty-demos">
          <div className="empty-box"></div>
          <div className="empty-box empty-with-min"></div>
          <div className="empty-box empty-with-pseudo"></div>
          <div className="empty-box empty-spacer"></div>
        </div>
        <p className="empty-note">Four empty divs above with different min-height/pseudo content</p>
      </section>

      {/* Very Long Content */}
      <section className="test-section">
        <h3 className="test-section-title">Long Content Handling</h3>
        <div className="long-content-demos">
          <div className="long-box long-word">
            <span className="test-label">Long word</span>
            Supercalifragilisticexpialidociouspneumonoultramicroscopicsilicovolcanoconiosis
          </div>
          <div className="long-box long-nowrap">
            <span className="test-label">No wrap</span>
            This text is forced to stay on one line and will overflow the container boundaries.
          </div>
          <div className="long-box long-ellipsis">
            <span className="test-label">Ellipsis</span>
            This very long text will be truncated with an ellipsis at the end.
          </div>
          <div className="long-box long-url">
            <span className="test-label">Long URL</span>
            https://www.example.com/very/long/url/path/that/might/break/layout/if/not/handled/properly/index.html?param=value
          </div>
        </div>
      </section>

      {/* Special Characters */}
      <section className="test-section">
        <h3 className="test-section-title">Special Characters & Unicode</h3>
        <div className="special-char-demos">
          <div className="char-box">Quotes: &ldquo;Hello&rdquo; &lsquo;World&rsquo;</div>
          <div className="char-box">Arrows: ← ↑ → ↓ ↔ ↕ ⇐ ⇒</div>
          <div className="char-box">Math: × ÷ ± √ ∞ ≠ ≤ ≥ ∑ ∏</div>
          <div className="char-box">Currency: $ € £ ¥ ₹ ₿ ₽</div>
          <div className="char-box">Symbols: © ® ™ § ¶ † ‡ • ◆</div>
          <div className="char-box">Emoji: 😀 🎉 🚀 💡 ⚡ 🔥 ✨ 🌟</div>
          <div className="char-box">RTL: مرحبا שלום</div>
          <div className="char-box">CJK: 中文 日本語 한국어</div>
        </div>
      </section>

      {/* Zero Values */}
      <section className="test-section">
        <h3 className="test-section-title">Zero and Minimal Values</h3>
        <div className="zero-demos">
          <div className="zero-box zero-margin">margin: 0</div>
          <div className="zero-box zero-padding">padding: 0</div>
          <div className="zero-box zero-border">border-width: 0</div>
          <div className="zero-box zero-opacity">opacity: 0.01</div>
          <div className="zero-box one-px">1px everything</div>
        </div>
      </section>

      {/* Viewport Units */}
      <section className="test-section">
        <h3 className="test-section-title">Viewport Units</h3>
        <div className="viewport-demos">
          <div className="vw-box">width: 50vw (half viewport)</div>
          <div className="vh-box">height: 10vh</div>
          <div className="vmin-box">20vmin</div>
          <div className="vmax-box">20vmax</div>
        </div>
      </section>

      {/* Negative Values */}
      <section className="test-section">
        <h3 className="test-section-title">Negative Values</h3>
        <div className="negative-demos">
          <div className="neg-container">
            <div className="neg-box neg-margin-top">margin-top: -20px</div>
          </div>
          <div className="neg-container">
            <div className="neg-box neg-margin-left">margin-left: -30px</div>
          </div>
          <div className="neg-container">
            <div className="neg-box neg-translate">translate(-20px, -10px)</div>
          </div>
          <div className="neg-container">
            <div className="neg-box neg-letter-spacing">letter-spacing: -2px</div>
          </div>
        </div>
      </section>

      {/* Inherited vs Non-inherited */}
      <section className="test-section">
        <h3 className="test-section-title">CSS Inheritance</h3>
        <div className="inherit-parent">
          <p>Parent: color (inherited) + border (not inherited)</p>
          <div className="inherit-child">
            <p>Child inherits color but not border</p>
            <div className="inherit-grandchild">
              <p>Grandchild also inherits</p>
            </div>
          </div>
        </div>
      </section>

      {/* Percentage Values */}
      <section className="test-section">
        <h3 className="test-section-title">Percentage Values</h3>
        <div className="percent-demos">
          <div className="percent-container">
            <div className="percent-box percent-10">10%</div>
            <div className="percent-box percent-25">25%</div>
            <div className="percent-box percent-50">50%</div>
            <div className="percent-box percent-75">75%</div>
            <div className="percent-box percent-100">100%</div>
          </div>
          <div className="percent-height-container">
            <div className="percent-height-box">height: 50% (of parent 200px)</div>
          </div>
        </div>
      </section>

      {/* Display None vs Visibility Hidden */}
      <section className="test-section">
        <h3 className="test-section-title">Display None vs Visibility Hidden</h3>
        <div className="display-demos">
          <div className="display-row">
            <div className="display-box">Visible 1</div>
            <div className="display-box display-none">Display None</div>
            <div className="display-box">Visible 2</div>
          </div>
          <div className="display-row">
            <div className="display-box">Visible 1</div>
            <div className="display-box visibility-hidden">Hidden</div>
            <div className="display-box">Visible 2</div>
          </div>
        </div>
        <p className="display-note">First row: display:none removes from flow. Second row: visibility:hidden preserves space.</p>
      </section>

      {/* Floats Edge Cases */}
      <section className="test-section">
        <h3 className="test-section-title">Float Clearing</h3>
        <div className="float-edge-demos">
          <div className="float-container no-clearfix">
            <div className="float-child">Float</div>
            <p>Container without clearfix - may collapse</p>
          </div>
          <div className="float-container with-clearfix">
            <div className="float-child">Float</div>
            <p>Container with clearfix - proper height</p>
          </div>
          <div className="float-container overflow-hidden">
            <div className="float-child">Float</div>
            <p>Container with overflow:hidden - also clears</p>
          </div>
        </div>
      </section>

      {/* Box Model Edge Cases */}
      <section className="test-section">
        <h3 className="test-section-title">Box Model Quirks</h3>
        <div className="box-quirk-demos">
          <div className="quirk-box content-box">
            content-box: 200px + padding + border
          </div>
          <div className="quirk-box border-box">
            border-box: 200px total
          </div>
          <div className="quirk-box outline-vs-border">
            Outline doesn&apos;t affect layout
          </div>
        </div>
      </section>
    </div>
  )
}
