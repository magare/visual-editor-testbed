import './ShadowsEffects.css'

export default function ShadowsEffects() {
  return (
    <div className="shadows-tests">
      {/* Box Shadows */}
      <section className="test-section">
        <h3 className="test-section-title">Box Shadow Sizes</h3>
        <div className="shadow-grid">
          <div className="shadow-demo">
            <span className="test-label">None</span>
            <div className="shadow-box shadow-none">No Shadow</div>
          </div>
          <div className="shadow-demo">
            <span className="test-label">Small</span>
            <div className="shadow-box shadow-sm">Small</div>
          </div>
          <div className="shadow-demo">
            <span className="test-label">Medium</span>
            <div className="shadow-box shadow-md">Medium</div>
          </div>
          <div className="shadow-demo">
            <span className="test-label">Large</span>
            <div className="shadow-box shadow-lg">Large</div>
          </div>
          <div className="shadow-demo">
            <span className="test-label">Extra Large</span>
            <div className="shadow-box shadow-xl">XL</div>
          </div>
          <div className="shadow-demo">
            <span className="test-label">2XL</span>
            <div className="shadow-box shadow-2xl">2XL</div>
          </div>
        </div>
      </section>

      {/* Shadow Colors */}
      <section className="test-section">
        <h3 className="test-section-title">Colored Shadows</h3>
        <div className="shadow-grid">
          <div className="shadow-box shadow-color-primary">Primary</div>
          <div className="shadow-box shadow-color-secondary">Secondary</div>
          <div className="shadow-box shadow-color-success">Success</div>
          <div className="shadow-box shadow-color-warning">Warning</div>
          <div className="shadow-box shadow-color-danger">Danger</div>
          <div className="shadow-box shadow-color-info">Info</div>
        </div>
      </section>

      {/* Inset Shadows */}
      <section className="test-section">
        <h3 className="test-section-title">Inset Shadows</h3>
        <div className="shadow-grid">
          <div className="shadow-demo">
            <span className="test-label">Inset Small</span>
            <div className="shadow-box inset-sm">Inset SM</div>
          </div>
          <div className="shadow-demo">
            <span className="test-label">Inset Medium</span>
            <div className="shadow-box inset-md">Inset MD</div>
          </div>
          <div className="shadow-demo">
            <span className="test-label">Inset Large</span>
            <div className="shadow-box inset-lg">Inset LG</div>
          </div>
          <div className="shadow-demo">
            <span className="test-label">Inset All Sides</span>
            <div className="shadow-box inset-all">All Sides</div>
          </div>
        </div>
      </section>

      {/* Multiple Shadows */}
      <section className="test-section">
        <h3 className="test-section-title">Multiple Shadows</h3>
        <div className="shadow-grid">
          <div className="shadow-demo">
            <span className="test-label">Layered</span>
            <div className="shadow-box multi-layered">Layered</div>
          </div>
          <div className="shadow-demo">
            <span className="test-label">Neon Glow</span>
            <div className="shadow-box multi-neon">Neon</div>
          </div>
          <div className="shadow-demo">
            <span className="test-label">3D Effect</span>
            <div className="shadow-box multi-3d">3D</div>
          </div>
          <div className="shadow-demo">
            <span className="test-label">Soft Glow</span>
            <div className="shadow-box multi-glow">Glow</div>
          </div>
        </div>
      </section>

      {/* Text Shadows */}
      <section className="test-section">
        <h3 className="test-section-title">Text Shadows</h3>
        <div className="text-shadow-demos">
          <div className="ts-demo ts-subtle">Subtle Shadow</div>
          <div className="ts-demo ts-strong">Strong Shadow</div>
          <div className="ts-demo ts-colored">Colored Shadow</div>
          <div className="ts-demo ts-neon">Neon Text</div>
          <div className="ts-demo ts-emboss">Embossed</div>
          <div className="ts-demo ts-outline">Outlined</div>
          <div className="ts-demo ts-3d">3D Text</div>
          <div className="ts-demo ts-fire">Fire Text</div>
        </div>
      </section>

      {/* Filter Effects */}
      <section className="test-section">
        <h3 className="test-section-title">CSS Filters</h3>
        <div className="filter-grid">
          <div className="filter-demo">
            <span className="test-label">Original</span>
            <div className="filter-box filter-none">
              <div className="filter-content"></div>
            </div>
          </div>
          <div className="filter-demo">
            <span className="test-label">Blur</span>
            <div className="filter-box filter-blur">
              <div className="filter-content"></div>
            </div>
          </div>
          <div className="filter-demo">
            <span className="test-label">Brightness 150%</span>
            <div className="filter-box filter-brightness">
              <div className="filter-content"></div>
            </div>
          </div>
          <div className="filter-demo">
            <span className="test-label">Contrast 200%</span>
            <div className="filter-box filter-contrast">
              <div className="filter-content"></div>
            </div>
          </div>
          <div className="filter-demo">
            <span className="test-label">Grayscale</span>
            <div className="filter-box filter-grayscale">
              <div className="filter-content"></div>
            </div>
          </div>
          <div className="filter-demo">
            <span className="test-label">Hue Rotate 90deg</span>
            <div className="filter-box filter-hue">
              <div className="filter-content"></div>
            </div>
          </div>
          <div className="filter-demo">
            <span className="test-label">Invert</span>
            <div className="filter-box filter-invert">
              <div className="filter-content"></div>
            </div>
          </div>
          <div className="filter-demo">
            <span className="test-label">Saturate 200%</span>
            <div className="filter-box filter-saturate">
              <div className="filter-content"></div>
            </div>
          </div>
          <div className="filter-demo">
            <span className="test-label">Sepia</span>
            <div className="filter-box filter-sepia">
              <div className="filter-content"></div>
            </div>
          </div>
          <div className="filter-demo">
            <span className="test-label">Drop Shadow</span>
            <div className="filter-box filter-drop-shadow">
              <div className="filter-content filter-shape"></div>
            </div>
          </div>
          <div className="filter-demo">
            <span className="test-label">Multiple Filters</span>
            <div className="filter-box filter-multi">
              <div className="filter-content"></div>
            </div>
          </div>
        </div>
      </section>

      {/* Backdrop Filter */}
      <section className="test-section">
        <h3 className="test-section-title">Backdrop Filter</h3>
        <div className="backdrop-container">
          <div className="backdrop-demo">
            <span className="test-label">blur(10px)</span>
            <div className="backdrop-overlay backdrop-blur">Backdrop Blur</div>
          </div>
          <div className="backdrop-demo">
            <span className="test-label">brightness(150%)</span>
            <div className="backdrop-overlay backdrop-bright">Brightness</div>
          </div>
          <div className="backdrop-demo">
            <span className="test-label">saturate(200%)</span>
            <div className="backdrop-overlay backdrop-saturate">Saturate</div>
          </div>
          <div className="backdrop-demo">
            <span className="test-label">grayscale(100%)</span>
            <div className="backdrop-overlay backdrop-gray">Grayscale</div>
          </div>
        </div>
      </section>

      {/* Mix Blend Mode */}
      <section className="test-section">
        <h3 className="test-section-title">Mix Blend Mode</h3>
        <div className="blend-mode-grid">
          <div className="blend-mode-demo">
            <span className="test-label">Normal</span>
            <div className="blend-mode-container">
              <div className="blend-mode-box blend-normal">Text</div>
            </div>
          </div>
          <div className="blend-mode-demo">
            <span className="test-label">Multiply</span>
            <div className="blend-mode-container">
              <div className="blend-mode-box blend-multiply-mix">Text</div>
            </div>
          </div>
          <div className="blend-mode-demo">
            <span className="test-label">Screen</span>
            <div className="blend-mode-container">
              <div className="blend-mode-box blend-screen-mix">Text</div>
            </div>
          </div>
          <div className="blend-mode-demo">
            <span className="test-label">Overlay</span>
            <div className="blend-mode-container">
              <div className="blend-mode-box blend-overlay-mix">Text</div>
            </div>
          </div>
          <div className="blend-mode-demo">
            <span className="test-label">Difference</span>
            <div className="blend-mode-container">
              <div className="blend-mode-box blend-difference">Text</div>
            </div>
          </div>
          <div className="blend-mode-demo">
            <span className="test-label">Exclusion</span>
            <div className="blend-mode-container">
              <div className="blend-mode-box blend-exclusion">Text</div>
            </div>
          </div>
        </div>
      </section>

      {/* Opacity Variations */}
      <section className="test-section">
        <h3 className="test-section-title">Opacity</h3>
        <div className="opacity-row">
          <div className="opacity-item op-100">100%</div>
          <div className="opacity-item op-80">80%</div>
          <div className="opacity-item op-60">60%</div>
          <div className="opacity-item op-40">40%</div>
          <div className="opacity-item op-20">20%</div>
          <div className="opacity-item op-0">0%</div>
        </div>
      </section>

      {/* Visibility */}
      <section className="test-section">
        <h3 className="test-section-title">Visibility vs Display vs Opacity</h3>
        <div className="visibility-demos">
          <div className="vis-demo">
            <span className="test-label">visibility: visible</span>
            <div className="vis-container">
              <div className="vis-box vis-visible">Visible</div>
            </div>
          </div>
          <div className="vis-demo">
            <span className="test-label">visibility: hidden (takes space)</span>
            <div className="vis-container">
              <div className="vis-box vis-hidden">Hidden</div>
            </div>
          </div>
          <div className="vis-demo">
            <span className="test-label">display: none (no space)</span>
            <div className="vis-container">
              <div className="vis-box vis-none">None</div>
            </div>
          </div>
          <div className="vis-demo">
            <span className="test-label">opacity: 0 (takes space, no events)</span>
            <div className="vis-container">
              <div className="vis-box vis-opacity">Opacity 0</div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
