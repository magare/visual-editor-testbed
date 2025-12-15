import './ColorsBackgrounds.css'

export default function ColorsBackgrounds() {
  return (
    <div className="colors-tests">
      {/* Solid Colors */}
      <section className="test-section">
        <h3 className="test-section-title">Solid Background Colors</h3>
        <div className="color-grid">
          <div className="color-box bg-primary">Primary</div>
          <div className="color-box bg-secondary">Secondary</div>
          <div className="color-box bg-success">Success</div>
          <div className="color-box bg-warning">Warning</div>
          <div className="color-box bg-danger">Danger</div>
          <div className="color-box bg-info">Info</div>
          <div className="color-box bg-dark">Dark</div>
          <div className="color-box bg-light text-dark">Light</div>
        </div>
      </section>

      {/* Color Palette */}
      <section className="test-section">
        <h3 className="test-section-title">Gray Scale</h3>
        <div className="color-palette">
          <div className="palette-color bg-gray-50">50</div>
          <div className="palette-color bg-gray-100">100</div>
          <div className="palette-color bg-gray-200">200</div>
          <div className="palette-color bg-gray-300">300</div>
          <div className="palette-color bg-gray-400">400</div>
          <div className="palette-color bg-gray-500 text-white">500</div>
          <div className="palette-color bg-gray-600 text-white">600</div>
          <div className="palette-color bg-gray-700 text-white">700</div>
          <div className="palette-color bg-gray-800 text-white">800</div>
          <div className="palette-color bg-gray-900 text-white">900</div>
        </div>
      </section>

      {/* Opacity */}
      <section className="test-section">
        <h3 className="test-section-title">Background Opacity</h3>
        <div className="opacity-demos">
          <div className="opacity-box opacity-100">100%</div>
          <div className="opacity-box opacity-75">75%</div>
          <div className="opacity-box opacity-50">50%</div>
          <div className="opacity-box opacity-25">25%</div>
          <div className="opacity-box opacity-10">10%</div>
        </div>
      </section>

      {/* RGBA Colors */}
      <section className="test-section">
        <h3 className="test-section-title">RGBA Colors</h3>
        <div className="rgba-container">
          <div className="rgba-demos">
            <div className="rgba-box rgba-1">rgba(59, 130, 246, 1)</div>
            <div className="rgba-box rgba-08">rgba(59, 130, 246, 0.8)</div>
            <div className="rgba-box rgba-06">rgba(59, 130, 246, 0.6)</div>
            <div className="rgba-box rgba-04">rgba(59, 130, 246, 0.4)</div>
            <div className="rgba-box rgba-02">rgba(59, 130, 246, 0.2)</div>
          </div>
        </div>
      </section>

      {/* Linear Gradients */}
      <section className="test-section">
        <h3 className="test-section-title">Linear Gradients</h3>
        <div className="gradient-grid">
          <div className="gradient-demo">
            <span className="test-label">to right</span>
            <div className="gradient-box lg-right"></div>
          </div>
          <div className="gradient-demo">
            <span className="test-label">to left</span>
            <div className="gradient-box lg-left"></div>
          </div>
          <div className="gradient-demo">
            <span className="test-label">to bottom</span>
            <div className="gradient-box lg-bottom"></div>
          </div>
          <div className="gradient-demo">
            <span className="test-label">to top</span>
            <div className="gradient-box lg-top"></div>
          </div>
          <div className="gradient-demo">
            <span className="test-label">45deg</span>
            <div className="gradient-box lg-45"></div>
          </div>
          <div className="gradient-demo">
            <span className="test-label">135deg</span>
            <div className="gradient-box lg-135"></div>
          </div>
          <div className="gradient-demo">
            <span className="test-label">Multi-color</span>
            <div className="gradient-box lg-multi"></div>
          </div>
          <div className="gradient-demo">
            <span className="test-label">Color stops</span>
            <div className="gradient-box lg-stops"></div>
          </div>
        </div>
      </section>

      {/* Radial Gradients */}
      <section className="test-section">
        <h3 className="test-section-title">Radial Gradients</h3>
        <div className="gradient-grid">
          <div className="gradient-demo">
            <span className="test-label">Circle</span>
            <div className="gradient-box rg-circle"></div>
          </div>
          <div className="gradient-demo">
            <span className="test-label">Ellipse</span>
            <div className="gradient-box rg-ellipse"></div>
          </div>
          <div className="gradient-demo">
            <span className="test-label">At top left</span>
            <div className="gradient-box rg-top-left"></div>
          </div>
          <div className="gradient-demo">
            <span className="test-label">At bottom right</span>
            <div className="gradient-box rg-bottom-right"></div>
          </div>
        </div>
      </section>

      {/* Conic Gradients */}
      <section className="test-section">
        <h3 className="test-section-title">Conic Gradients</h3>
        <div className="gradient-grid">
          <div className="gradient-demo">
            <span className="test-label">Basic conic</span>
            <div className="gradient-box cg-basic"></div>
          </div>
          <div className="gradient-demo">
            <span className="test-label">From 90deg</span>
            <div className="gradient-box cg-90"></div>
          </div>
          <div className="gradient-demo">
            <span className="test-label">Pie chart style</span>
            <div className="gradient-box cg-pie"></div>
          </div>
          <div className="gradient-demo">
            <span className="test-label">Rainbow</span>
            <div className="gradient-box cg-rainbow"></div>
          </div>
        </div>
      </section>

      {/* Background Image */}
      <section className="test-section">
        <h3 className="test-section-title">Background Image Properties</h3>
        <div className="bg-image-grid">
          <div className="bg-demo">
            <span className="test-label">background-size: cover</span>
            <div className="bg-box bg-cover"></div>
          </div>
          <div className="bg-demo">
            <span className="test-label">background-size: contain</span>
            <div className="bg-box bg-contain"></div>
          </div>
          <div className="bg-demo">
            <span className="test-label">background-size: 50%</span>
            <div className="bg-box bg-50"></div>
          </div>
          <div className="bg-demo">
            <span className="test-label">background-repeat: no-repeat</span>
            <div className="bg-box bg-no-repeat"></div>
          </div>
          <div className="bg-demo">
            <span className="test-label">background-repeat: repeat</span>
            <div className="bg-box bg-repeat"></div>
          </div>
          <div className="bg-demo">
            <span className="test-label">background-position: center</span>
            <div className="bg-box bg-center"></div>
          </div>
        </div>
      </section>

      {/* Multiple Backgrounds */}
      <section className="test-section">
        <h3 className="test-section-title">Multiple Backgrounds</h3>
        <div className="multi-bg-demo">
          <div className="multi-bg-box">Multiple layered backgrounds (gradient + pattern)</div>
        </div>
      </section>

      {/* Background Blend Mode */}
      <section className="test-section">
        <h3 className="test-section-title">Background Blend Mode</h3>
        <div className="blend-grid">
          <div className="blend-demo">
            <span className="test-label">multiply</span>
            <div className="blend-box blend-multiply"></div>
          </div>
          <div className="blend-demo">
            <span className="test-label">screen</span>
            <div className="blend-box blend-screen"></div>
          </div>
          <div className="blend-demo">
            <span className="test-label">overlay</span>
            <div className="blend-box blend-overlay"></div>
          </div>
          <div className="blend-demo">
            <span className="test-label">darken</span>
            <div className="blend-box blend-darken"></div>
          </div>
          <div className="blend-demo">
            <span className="test-label">lighten</span>
            <div className="blend-box blend-lighten"></div>
          </div>
          <div className="blend-demo">
            <span className="test-label">color-dodge</span>
            <div className="blend-box blend-dodge"></div>
          </div>
        </div>
      </section>

      {/* Background Attachment */}
      <section className="test-section">
        <h3 className="test-section-title">Background Attachment</h3>
        <div className="attachment-demos">
          <div className="attachment-demo">
            <span className="test-label">scroll (default)</span>
            <div className="attachment-box attachment-scroll">
              <p>Scroll down to see the background scroll with content.</p>
              {[...Array(5)].map((_, i) => <p key={i}>Content line {i + 1}</p>)}
            </div>
          </div>
          <div className="attachment-demo">
            <span className="test-label">local</span>
            <div className="attachment-box attachment-local">
              <p>Background scrolls with the content inside this box.</p>
              {[...Array(5)].map((_, i) => <p key={i}>Content line {i + 1}</p>)}
            </div>
          </div>
        </div>
      </section>

      {/* Background Clip */}
      <section className="test-section">
        <h3 className="test-section-title">Background Clip</h3>
        <div className="clip-grid">
          <div className="clip-demo">
            <span className="test-label">border-box</span>
            <div className="clip-box clip-border">Border Box</div>
          </div>
          <div className="clip-demo">
            <span className="test-label">padding-box</span>
            <div className="clip-box clip-padding">Padding Box</div>
          </div>
          <div className="clip-demo">
            <span className="test-label">content-box</span>
            <div className="clip-box clip-content">Content Box</div>
          </div>
          <div className="clip-demo">
            <span className="test-label">text (webkit)</span>
            <div className="clip-box clip-text">Clipped to Text</div>
          </div>
        </div>
      </section>

      {/* CSS Patterns */}
      <section className="test-section">
        <h3 className="test-section-title">CSS Patterns (Pure CSS)</h3>
        <div className="pattern-grid">
          <div className="pattern-demo">
            <span className="test-label">Stripes</span>
            <div className="pattern-box pattern-stripes"></div>
          </div>
          <div className="pattern-demo">
            <span className="test-label">Diagonal Stripes</span>
            <div className="pattern-box pattern-diagonal"></div>
          </div>
          <div className="pattern-demo">
            <span className="test-label">Dots</span>
            <div className="pattern-box pattern-dots"></div>
          </div>
          <div className="pattern-demo">
            <span className="test-label">Checkerboard</span>
            <div className="pattern-box pattern-checker"></div>
          </div>
          <div className="pattern-demo">
            <span className="test-label">Grid</span>
            <div className="pattern-box pattern-grid"></div>
          </div>
          <div className="pattern-demo">
            <span className="test-label">Zigzag</span>
            <div className="pattern-box pattern-zigzag"></div>
          </div>
        </div>
      </section>
    </div>
  )
}
