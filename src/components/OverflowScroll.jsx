import './OverflowScroll.css'

export default function OverflowScroll() {
  return (
    <div className="overflow-tests">
      {/* Overflow Values */}
      <section className="test-section">
        <h3 className="test-section-title">Overflow Property Values</h3>
        <div className="overflow-values-demo">
          <div className="overflow-box overflow-visible">
            <span className="overflow-label">overflow: visible</span>
            <div className="overflow-content">This content overflows the container and remains visible outside.</div>
          </div>
          <div className="overflow-box overflow-hidden">
            <span className="overflow-label">overflow: hidden</span>
            <div className="overflow-content">This content overflows the container but is clipped and hidden.</div>
          </div>
          <div className="overflow-box overflow-scroll">
            <span className="overflow-label">overflow: scroll</span>
            <div className="overflow-content">This content has scrollbars always visible even if content fits.</div>
          </div>
          <div className="overflow-box overflow-auto">
            <span className="overflow-label">overflow: auto</span>
            <div className="overflow-content">This shows scrollbars only when content actually overflows the container.</div>
          </div>
        </div>
      </section>

      {/* Overflow X/Y */}
      <section className="test-section">
        <h3 className="test-section-title">Overflow X and Y Separately</h3>
        <div className="overflow-xy-demo">
          <div className="overflow-xy-box overflow-x-scroll">
            <span className="overflow-label">overflow-x: scroll</span>
            <div className="overflow-x-content">
              This is a very long line of text that will definitely overflow horizontally and require scrolling to see all of it.
            </div>
          </div>
          <div className="overflow-xy-box overflow-y-scroll">
            <span className="overflow-label">overflow-y: scroll</span>
            <div className="overflow-y-content">
              <p>Line 1</p><p>Line 2</p><p>Line 3</p><p>Line 4</p>
              <p>Line 5</p><p>Line 6</p><p>Line 7</p><p>Line 8</p>
            </div>
          </div>
          <div className="overflow-xy-box overflow-x-hidden-y-scroll">
            <span className="overflow-label">overflow-x: hidden, overflow-y: auto</span>
            <div className="overflow-mixed-content">
              <p>Content with vertical scroll only.</p>
              <p>Any horizontal overflow is hidden.</p>
              <p>More lines for scrolling.</p>
              <p>Even more content here.</p>
              <p>And some more text.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Scroll Behavior */}
      <section className="test-section">
        <h3 className="test-section-title">Scroll Behavior</h3>
        <div className="scroll-behavior-demo">
          <div className="scroll-container scroll-auto">
            <span className="scroll-behavior-label">scroll-behavior: auto</span>
            <div id="section-auto-1" className="scroll-section">Section 1</div>
            <div id="section-auto-2" className="scroll-section">Section 2</div>
            <div id="section-auto-3" className="scroll-section">Section 3</div>
            <div className="scroll-links">
              <a href="#section-auto-1">Go to 1</a>
              <a href="#section-auto-2">Go to 2</a>
              <a href="#section-auto-3">Go to 3</a>
            </div>
          </div>
          <div className="scroll-container scroll-smooth">
            <span className="scroll-behavior-label">scroll-behavior: smooth</span>
            <div id="section-smooth-1" className="scroll-section">Section 1</div>
            <div id="section-smooth-2" className="scroll-section">Section 2</div>
            <div id="section-smooth-3" className="scroll-section">Section 3</div>
            <div className="scroll-links">
              <a href="#section-smooth-1">Go to 1</a>
              <a href="#section-smooth-2">Go to 2</a>
              <a href="#section-smooth-3">Go to 3</a>
            </div>
          </div>
        </div>
      </section>

      {/* Scrollbar Styling */}
      <section className="test-section">
        <h3 className="test-section-title">Custom Scrollbar Styling</h3>
        <div className="scrollbar-style-demo">
          <div className="scrollbar-box scrollbar-default">
            <span className="scrollbar-label">Default Scrollbar</span>
            <div className="scrollbar-content">
              {Array.from({length: 20}, (_, i) => <p key={i}>Item {i + 1}</p>)}
            </div>
          </div>
          <div className="scrollbar-box scrollbar-thin">
            <span className="scrollbar-label">Thin Scrollbar</span>
            <div className="scrollbar-content thin">
              {Array.from({length: 20}, (_, i) => <p key={i}>Item {i + 1}</p>)}
            </div>
          </div>
          <div className="scrollbar-box scrollbar-custom">
            <span className="scrollbar-label">Custom Styled</span>
            <div className="scrollbar-content custom">
              {Array.from({length: 20}, (_, i) => <p key={i}>Item {i + 1}</p>)}
            </div>
          </div>
          <div className="scrollbar-box scrollbar-hidden">
            <span className="scrollbar-label">Hidden Scrollbar</span>
            <div className="scrollbar-content hidden-scroll">
              {Array.from({length: 20}, (_, i) => <p key={i}>Item {i + 1}</p>)}
            </div>
          </div>
        </div>
      </section>

      {/* Text Overflow */}
      <section className="test-section">
        <h3 className="test-section-title">Text Overflow</h3>
        <div className="text-overflow-demo">
          <div className="text-overflow-box text-clip">
            <span className="text-label">text-overflow: clip</span>
            <p className="text-sample">This is a very long text that will be clipped when it overflows.</p>
          </div>
          <div className="text-overflow-box text-ellipsis">
            <span className="text-label">text-overflow: ellipsis</span>
            <p className="text-sample">This is a very long text that will show ellipsis when it overflows.</p>
          </div>
          <div className="text-overflow-box text-multiline">
            <span className="text-label">Line Clamp (2 lines)</span>
            <p className="text-sample-multiline">
              This is a longer text that spans multiple lines and will be clamped
              after two lines with an ellipsis at the end of the second line.
            </p>
          </div>
        </div>
      </section>

      {/* Overscroll Behavior */}
      <section className="test-section">
        <h3 className="test-section-title">Overscroll Behavior</h3>
        <div className="overscroll-demo">
          <div className="overscroll-box overscroll-auto">
            <span className="overscroll-label">overscroll-behavior: auto</span>
            <div className="overscroll-content">
              {Array.from({length: 15}, (_, i) => <p key={i}>Scroll item {i + 1}</p>)}
            </div>
          </div>
          <div className="overscroll-box overscroll-contain">
            <span className="overscroll-label">overscroll-behavior: contain</span>
            <div className="overscroll-content contain">
              {Array.from({length: 15}, (_, i) => <p key={i}>Scroll item {i + 1}</p>)}
            </div>
          </div>
          <div className="overscroll-box overscroll-none">
            <span className="overscroll-label">overscroll-behavior: none</span>
            <div className="overscroll-content none-overscroll">
              {Array.from({length: 15}, (_, i) => <p key={i}>Scroll item {i + 1}</p>)}
            </div>
          </div>
        </div>
      </section>

      {/* Scroll Snap */}
      <section className="test-section">
        <h3 className="test-section-title">Scroll Snap</h3>
        <div className="scroll-snap-demo">
          <div className="snap-container snap-x">
            <span className="snap-label">scroll-snap-type: x mandatory</span>
            <div className="snap-scroller snap-x-scroll">
              <div className="snap-item snap-start">Snap Start 1</div>
              <div className="snap-item snap-start">Snap Start 2</div>
              <div className="snap-item snap-start">Snap Start 3</div>
              <div className="snap-item snap-start">Snap Start 4</div>
              <div className="snap-item snap-start">Snap Start 5</div>
            </div>
          </div>
          <div className="snap-container snap-y">
            <span className="snap-label">scroll-snap-type: y proximity</span>
            <div className="snap-scroller snap-y-scroll">
              <div className="snap-item-y snap-center">Center 1</div>
              <div className="snap-item-y snap-center">Center 2</div>
              <div className="snap-item-y snap-center">Center 3</div>
              <div className="snap-item-y snap-center">Center 4</div>
            </div>
          </div>
        </div>
      </section>

      {/* Scroll Padding/Margin */}
      <section className="test-section">
        <h3 className="test-section-title">Scroll Padding & Margin</h3>
        <div className="scroll-padding-demo">
          <div className="scroll-padding-container">
            <span className="scroll-padding-label">scroll-padding: 20px (fixed header sim)</span>
            <div className="fixed-header-sim">Fixed Header</div>
            <div className="scroll-padding-content">
              <div id="sp-section1" className="sp-section">Section 1 - Scroll padding accounts for fixed header</div>
              <div id="sp-section2" className="sp-section">Section 2 - Content visible below header</div>
              <div id="sp-section3" className="sp-section">Section 3 - Proper scroll position</div>
            </div>
            <div className="sp-links">
              <a href="#sp-section1">1</a>
              <a href="#sp-section2">2</a>
              <a href="#sp-section3">3</a>
            </div>
          </div>
        </div>
      </section>

      {/* Overflow Clip */}
      <section className="test-section">
        <h3 className="test-section-title">Overflow: Clip vs Hidden</h3>
        <div className="overflow-clip-demo">
          <div className="clip-box overflow-clip-hidden">
            <span className="clip-label">overflow: hidden</span>
            <div className="clip-content">
              <div className="clip-inner absolute-child">Absolute positioned (hidden)</div>
            </div>
          </div>
          <div className="clip-box overflow-clip-clip">
            <span className="clip-label">overflow: clip</span>
            <div className="clip-content">
              <div className="clip-inner absolute-child">Absolute positioned (clipped)</div>
            </div>
          </div>
        </div>
        <p className="clip-note">overflow: clip doesn't create a scroll container</p>
      </section>

      {/* Nested Scrolling */}
      <section className="test-section">
        <h3 className="test-section-title">Nested Scrolling Containers</h3>
        <div className="nested-scroll-demo">
          <div className="outer-scroll">
            <span className="nested-label">Outer (vertical)</span>
            <div className="inner-scroll">
              <span className="nested-label">Inner (horizontal)</span>
              <div className="inner-scroll-content">
                <div className="inner-item">Item 1</div>
                <div className="inner-item">Item 2</div>
                <div className="inner-item">Item 3</div>
                <div className="inner-item">Item 4</div>
                <div className="inner-item">Item 5</div>
              </div>
            </div>
            <div className="outer-item">Outer Item A</div>
            <div className="outer-item">Outer Item B</div>
            <div className="outer-item">Outer Item C</div>
          </div>
        </div>
      </section>

      {/* Horizontal Scroll Gallery */}
      <section className="test-section">
        <h3 className="test-section-title">Horizontal Scroll Gallery</h3>
        <div className="h-gallery-demo">
          <div className="h-gallery">
            {Array.from({length: 10}, (_, i) => (
              <div key={i} className="gallery-item">
                <div className="gallery-img">Image {i + 1}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Virtual Scroll Placeholder */}
      <section className="test-section">
        <h3 className="test-section-title">Large Content Scroll</h3>
        <div className="large-scroll-demo">
          <div className="large-scroll-container">
            {Array.from({length: 50}, (_, i) => (
              <div key={i} className="large-scroll-item">
                Row {i + 1} - Lorem ipsum dolor sit amet
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
