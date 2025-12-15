import './PseudoElements.css'

export default function PseudoElements() {
  return (
    <div className="pseudo-tests">
      {/* Before and After Basics */}
      <section className="test-section">
        <h3 className="test-section-title">::before and ::after Basics</h3>
        <div className="before-after-demo">
          <div className="pseudo-box before-text">Before adds prefix</div>
          <div className="pseudo-box after-text">After adds suffix</div>
          <div className="pseudo-box both-text">Both before and after</div>
          <div className="pseudo-box icon-before">Icon prefix</div>
        </div>
      </section>

      {/* Decorative Elements */}
      <section className="test-section">
        <h3 className="test-section-title">Decorative Pseudo Elements</h3>
        <div className="decorative-demo">
          <div className="deco-box deco-underline">Custom Underline</div>
          <div className="deco-box deco-border-gradient">Gradient Border</div>
          <div className="deco-box deco-corner">Corner Decoration</div>
          <div className="deco-box deco-ribbon">Ribbon Effect</div>
        </div>
      </section>

      {/* Quote Styling */}
      <section className="test-section">
        <h3 className="test-section-title">Quote Styling with Pseudo</h3>
        <div className="quote-demo">
          <blockquote className="styled-quote">
            This is a blockquote with decorative quotation marks using pseudo elements.
          </blockquote>
          <blockquote className="fancy-quote">
            A fancy quote with background and large quote symbols.
          </blockquote>
        </div>
      </section>

      {/* First-letter and First-line */}
      <section className="test-section">
        <h3 className="test-section-title">::first-letter and ::first-line</h3>
        <div className="first-demo">
          <p className="first-letter-styled">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit.
            Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.
          </p>
          <p className="first-line-styled">
            This paragraph has its first line styled differently.
            The second line and beyond have normal styling.
            You can see the difference clearly here.
          </p>
          <p className="drop-cap">
            Once upon a time, in a land far away, there lived a programmer who loved CSS.
            They spent their days crafting beautiful interfaces and exploring new styling techniques.
          </p>
        </div>
      </section>

      {/* Selection Styling */}
      <section className="test-section">
        <h3 className="test-section-title">::selection Styling</h3>
        <div className="selection-demo">
          <p className="selection-default">
            Select this text to see the default selection color.
          </p>
          <p className="selection-custom">
            Select this text to see a custom selection color (pink background).
          </p>
          <p className="selection-primary">
            Select this text to see primary color selection styling.
          </p>
        </div>
      </section>

      {/* Placeholder Styling */}
      <section className="test-section">
        <h3 className="test-section-title">::placeholder Styling</h3>
        <div className="placeholder-demo">
          <input type="text" className="placeholder-default" placeholder="Default placeholder" />
          <input type="text" className="placeholder-styled" placeholder="Styled placeholder" />
          <input type="text" className="placeholder-italic" placeholder="Italic placeholder" />
          <textarea className="placeholder-custom" placeholder="Custom styled textarea placeholder"></textarea>
        </div>
      </section>

      {/* List Markers */}
      <section className="test-section">
        <h3 className="test-section-title">::marker Styling</h3>
        <div className="marker-demo">
          <ul className="marker-colored">
            <li>Colored marker</li>
            <li>Second item</li>
            <li>Third item</li>
          </ul>
          <ul className="marker-emoji">
            <li>Emoji marker</li>
            <li>Another item</li>
            <li>Last item</li>
          </ul>
          <ol className="marker-styled">
            <li>Styled number</li>
            <li>Second number</li>
            <li>Third number</li>
          </ol>
        </div>
      </section>

      {/* Tooltip with Pseudo */}
      <section className="test-section">
        <h3 className="test-section-title">Tooltips with Pseudo Elements</h3>
        <div className="tooltip-demo">
          <span className="tooltip-trigger" data-tooltip="This is a tooltip!">
            Hover for tooltip (top)
          </span>
          <span className="tooltip-trigger tooltip-bottom" data-tooltip="Bottom tooltip">
            Hover for tooltip (bottom)
          </span>
          <span className="tooltip-trigger tooltip-left" data-tooltip="Left side">
            Hover for tooltip (left)
          </span>
          <span className="tooltip-trigger tooltip-right" data-tooltip="Right side">
            Hover for tooltip (right)
          </span>
        </div>
      </section>

      {/* Badges and Labels */}
      <section className="test-section">
        <h3 className="test-section-title">Badges with Pseudo Elements</h3>
        <div className="badge-pseudo-demo">
          <span className="badge-required">Required Field</span>
          <span className="badge-new">New Feature</span>
          <span className="badge-count" data-count="5">Notifications</span>
          <span className="badge-beta">Beta</span>
        </div>
      </section>

      {/* Form Labels */}
      <section className="test-section">
        <h3 className="test-section-title">Form Labels with Pseudo</h3>
        <div className="form-label-demo">
          <label className="label-required">Username</label>
          <input type="text" className="label-input" />

          <label className="label-optional">Nickname</label>
          <input type="text" className="label-input" />

          <label className="label-info">Email (for notifications)</label>
          <input type="email" className="label-input" />
        </div>
      </section>

      {/* Clearfix and Floats */}
      <section className="test-section">
        <h3 className="test-section-title">Clearfix with Pseudo</h3>
        <div className="clearfix-demo">
          <div className="float-container clearfix-pseudo">
            <div className="float-box">Float Left</div>
            <div className="float-box float-right-box">Float Right</div>
          </div>
          <p className="after-float">This text appears correctly after the floated elements due to clearfix.</p>
        </div>
      </section>

      {/* Shapes with Pseudo */}
      <section className="test-section">
        <h3 className="test-section-title">CSS Shapes with Pseudo Elements</h3>
        <div className="shapes-demo">
          <div className="shape-arrow">Arrow</div>
          <div className="shape-speech">Speech Bubble</div>
          <div className="shape-ribbon-banner">Ribbon Banner</div>
          <div className="shape-tag">Price Tag</div>
        </div>
      </section>

      {/* Animated Pseudo */}
      <section className="test-section">
        <h3 className="test-section-title">Animated Pseudo Elements</h3>
        <div className="animated-pseudo-demo">
          <button className="btn-shine">Shine Effect</button>
          <button className="btn-border-animate">Animated Border</button>
          <button className="btn-fill">Fill on Hover</button>
          <button className="btn-underline-animate">Underline Grow</button>
        </div>
      </section>

      {/* Content Attribute */}
      <section className="test-section">
        <h3 className="test-section-title">Content from Attributes</h3>
        <div className="attr-demo">
          <a href="https://example.com" className="link-with-url">External Link</a>
          <div className="data-display" data-label="Name" data-value="John Doe"></div>
          <div className="data-display" data-label="Status" data-value="Active"></div>
          <abbr className="abbr-styled" title="Cascading Style Sheets">CSS</abbr>
        </div>
      </section>

      {/* Counter with Pseudo */}
      <section className="test-section">
        <h3 className="test-section-title">CSS Counters with Pseudo</h3>
        <div className="counter-demo">
          <ol className="custom-counter">
            <li>First item with custom counter</li>
            <li>Second item</li>
            <li>Third item</li>
            <li>Fourth item</li>
          </ol>
          <div className="section-counter">
            <h4 className="section-heading">Section One</h4>
            <h4 className="section-heading">Section Two</h4>
            <h4 className="section-heading">Section Three</h4>
          </div>
        </div>
      </section>

      {/* Focus and Active States */}
      <section className="test-section">
        <h3 className="test-section-title">Focus States with Pseudo</h3>
        <div className="focus-pseudo-demo">
          <input type="text" className="focus-indicator" placeholder="Focus ring indicator" />
          <input type="text" className="focus-underline-grow" placeholder="Underline grows on focus" />
          <input type="text" className="focus-label-float" placeholder=" " />
          <label className="floating-label">Floating Label</label>
        </div>
      </section>

      {/* Checkbox and Radio Custom */}
      <section className="test-section">
        <h3 className="test-section-title">Custom Checkbox/Radio with Pseudo</h3>
        <div className="custom-check-demo">
          <label className="custom-check">
            <input type="checkbox" />
            <span className="checkmark-custom"></span>
            Custom Checkbox
          </label>
          <label className="custom-check">
            <input type="checkbox" defaultChecked />
            <span className="checkmark-custom"></span>
            Checked State
          </label>
          <label className="custom-radio-el">
            <input type="radio" name="custom-radio" />
            <span className="radiomark-custom"></span>
            Radio Option 1
          </label>
          <label className="custom-radio-el">
            <input type="radio" name="custom-radio" defaultChecked />
            <span className="radiomark-custom"></span>
            Radio Option 2
          </label>
        </div>
      </section>
    </div>
  )
}
