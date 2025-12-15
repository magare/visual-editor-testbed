import './BoxModel.css'

export default function BoxModel() {
  return (
    <div className="boxmodel-tests">
      {/* Visual Box Model */}
      <section className="test-section">
        <h3 className="test-section-title">Visual Box Model</h3>
        <div className="box-model-visual">
          <div className="bm-margin">
            <span className="bm-label">Margin</span>
            <div className="bm-border">
              <span className="bm-label">Border</span>
              <div className="bm-padding">
                <span className="bm-label">Padding</span>
                <div className="bm-content">
                  Content
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Margin Variations */}
      <section className="test-section">
        <h3 className="test-section-title">Margin</h3>
        <div className="margin-demos">
          <div className="margin-demo">
            <span className="test-label">margin: 0</span>
            <div className="margin-wrapper">
              <div className="box m-0">No Margin</div>
            </div>
          </div>
          <div className="margin-demo">
            <span className="test-label">margin: 8px</span>
            <div className="margin-wrapper">
              <div className="box m-8">8px All</div>
            </div>
          </div>
          <div className="margin-demo">
            <span className="test-label">margin: 16px</span>
            <div className="margin-wrapper">
              <div className="box m-16">16px All</div>
            </div>
          </div>
          <div className="margin-demo">
            <span className="test-label">margin: 8px 16px (y x)</span>
            <div className="margin-wrapper">
              <div className="box m-yx">8px/16px</div>
            </div>
          </div>
          <div className="margin-demo">
            <span className="test-label">margin: 8px 16px 24px 32px</span>
            <div className="margin-wrapper">
              <div className="box m-trbl">T8 R16 B24 L32</div>
            </div>
          </div>
          <div className="margin-demo">
            <span className="test-label">margin: auto (centered)</span>
            <div className="margin-wrapper">
              <div className="box m-auto">Auto Centered</div>
            </div>
          </div>
        </div>
      </section>

      {/* Negative Margins */}
      <section className="test-section">
        <h3 className="test-section-title">Negative Margins</h3>
        <div className="negative-margin-demo">
          <div className="nm-container">
            <div className="box nm-normal">Normal</div>
            <div className="box nm-negative">Negative Top Margin (-16px)</div>
            <div className="box nm-normal">Normal</div>
          </div>
        </div>
      </section>

      {/* Margin Collapse */}
      <section className="test-section">
        <h3 className="test-section-title">Margin Collapse</h3>
        <div className="margin-collapse-demo">
          <div className="mc-box mc-bottom">margin-bottom: 24px</div>
          <div className="mc-box mc-top">margin-top: 16px</div>
          <p className="mc-note">Note: The gap between these boxes is 24px (larger margin wins), not 40px</p>
        </div>
      </section>

      {/* Padding Variations */}
      <section className="test-section">
        <h3 className="test-section-title">Padding</h3>
        <div className="padding-demos">
          <div className="padding-demo">
            <span className="test-label">padding: 0</span>
            <div className="box p-0">No Padding</div>
          </div>
          <div className="padding-demo">
            <span className="test-label">padding: 8px</span>
            <div className="box p-8">8px All</div>
          </div>
          <div className="padding-demo">
            <span className="test-label">padding: 16px</span>
            <div className="box p-16">16px All</div>
          </div>
          <div className="padding-demo">
            <span className="test-label">padding: 24px</span>
            <div className="box p-24">24px All</div>
          </div>
          <div className="padding-demo">
            <span className="test-label">padding: 8px 24px</span>
            <div className="box p-yx">8px/24px</div>
          </div>
          <div className="padding-demo">
            <span className="test-label">padding: 8px 16px 24px 32px</span>
            <div className="box p-trbl">T8 R16 B24 L32</div>
          </div>
        </div>
      </section>

      {/* Width & Height */}
      <section className="test-section">
        <h3 className="test-section-title">Width & Height</h3>
        <div className="size-demos">
          <div className="size-demo">
            <span className="test-label">width: auto</span>
            <div className="box w-auto">Auto Width</div>
          </div>
          <div className="size-demo">
            <span className="test-label">width: 100px</span>
            <div className="box w-100">100px</div>
          </div>
          <div className="size-demo">
            <span className="test-label">width: 200px</span>
            <div className="box w-200">200px</div>
          </div>
          <div className="size-demo">
            <span className="test-label">width: 50%</span>
            <div className="box w-50p">50%</div>
          </div>
          <div className="size-demo">
            <span className="test-label">width: 100%</span>
            <div className="box w-100p">100%</div>
          </div>
          <div className="size-demo">
            <span className="test-label">height: 100px</span>
            <div className="box h-100">100px tall</div>
          </div>
        </div>
      </section>

      {/* Min/Max Width & Height */}
      <section className="test-section">
        <h3 className="test-section-title">Min/Max Constraints</h3>
        <div className="minmax-demos">
          <div className="minmax-demo">
            <span className="test-label">min-width: 150px</span>
            <div className="box min-w-150">Min 150px</div>
          </div>
          <div className="minmax-demo">
            <span className="test-label">max-width: 150px</span>
            <div className="box max-w-150">Max 150px (long content that overflows)</div>
          </div>
          <div className="minmax-demo">
            <span className="test-label">min-height: 80px</span>
            <div className="box min-h-80">Min Height 80px</div>
          </div>
          <div className="minmax-demo">
            <span className="test-label">max-height: 60px</span>
            <div className="box max-h-60">Max Height 60px with overflow content</div>
          </div>
        </div>
      </section>

      {/* Box Sizing */}
      <section className="test-section">
        <h3 className="test-section-title">Box Sizing</h3>
        <div className="box-sizing-demos">
          <div className="bs-demo">
            <span className="test-label">content-box (default)</span>
            <div className="box bs-content-box">
              200px + 20px padding + 2px border = 244px total
            </div>
          </div>
          <div className="bs-demo">
            <span className="test-label">border-box</span>
            <div className="box bs-border-box">
              200px total (content shrinks to fit padding + border)
            </div>
          </div>
        </div>
      </section>

      {/* Border */}
      <section className="test-section">
        <h3 className="test-section-title">Border Styles</h3>
        <div className="border-demos">
          <div className="box b-solid">solid</div>
          <div className="box b-dashed">dashed</div>
          <div className="box b-dotted">dotted</div>
          <div className="box b-double">double</div>
          <div className="box b-groove">groove</div>
          <div className="box b-ridge">ridge</div>
          <div className="box b-inset">inset</div>
          <div className="box b-outset">outset</div>
        </div>
      </section>

      {/* Border Width */}
      <section className="test-section">
        <h3 className="test-section-title">Border Width</h3>
        <div className="border-width-demos">
          <div className="box bw-1">1px</div>
          <div className="box bw-2">2px</div>
          <div className="box bw-4">4px</div>
          <div className="box bw-8">8px</div>
          <div className="box bw-mixed">Mixed widths</div>
        </div>
      </section>

      {/* Border Radius */}
      <section className="test-section">
        <h3 className="test-section-title">Border Radius</h3>
        <div className="border-radius-demos">
          <div className="box br-0">0</div>
          <div className="box br-4">4px</div>
          <div className="box br-8">8px</div>
          <div className="box br-16">16px</div>
          <div className="box br-full">50%</div>
          <div className="box br-mixed">Mixed</div>
          <div className="box br-pill">Pill Shape</div>
        </div>
      </section>

      {/* Outline */}
      <section className="test-section">
        <h3 className="test-section-title">Outline (vs Border)</h3>
        <div className="outline-demos">
          <div className="outline-demo">
            <span className="test-label">Border (takes space)</span>
            <div className="box ol-border">Border</div>
          </div>
          <div className="outline-demo">
            <span className="test-label">Outline (no space)</span>
            <div className="box ol-outline">Outline</div>
          </div>
          <div className="outline-demo">
            <span className="test-label">Outline Offset</span>
            <div className="box ol-offset">Offset</div>
          </div>
        </div>
      </section>

      {/* Aspect Ratio */}
      <section className="test-section">
        <h3 className="test-section-title">Aspect Ratio</h3>
        <div className="aspect-ratio-demos">
          <div className="ar-demo">
            <span className="test-label">1:1 (Square)</span>
            <div className="box ar-1-1">1:1</div>
          </div>
          <div className="ar-demo">
            <span className="test-label">16:9 (Video)</span>
            <div className="box ar-16-9">16:9</div>
          </div>
          <div className="ar-demo">
            <span className="test-label">4:3 (Photo)</span>
            <div className="box ar-4-3">4:3</div>
          </div>
          <div className="ar-demo">
            <span className="test-label">2:1 (Wide)</span>
            <div className="box ar-2-1">2:1</div>
          </div>
        </div>
      </section>
    </div>
  )
}
