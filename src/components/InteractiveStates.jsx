import './InteractiveStates.css'

export default function InteractiveStates() {
  return (
    <div className="interactive-tests">
      {/* Hover States */}
      <section className="test-section">
        <h3 className="test-section-title">Hover States</h3>
        <div className="hover-demos">
          <button className="hover-btn hover-bg">Background Change</button>
          <button className="hover-btn hover-color">Color Change</button>
          <button className="hover-btn hover-scale">Scale Transform</button>
          <button className="hover-btn hover-shadow">Shadow Elevation</button>
          <button className="hover-btn hover-border">Border Change</button>
          <button className="hover-btn hover-underline">Underline</button>
        </div>
      </section>

      {/* Focus States */}
      <section className="test-section">
        <h3 className="test-section-title">Focus States (Tab/Click)</h3>
        <div className="focus-demos">
          <input type="text" className="focus-input focus-ring" placeholder="Focus ring" />
          <input type="text" className="focus-input focus-border" placeholder="Focus border" />
          <input type="text" className="focus-input focus-glow" placeholder="Focus glow" />
          <input type="text" className="focus-input focus-underline" placeholder="Focus underline" />
          <button className="focus-btn">Focus Button</button>
        </div>
      </section>

      {/* Active States */}
      <section className="test-section">
        <h3 className="test-section-title">Active States (Click & Hold)</h3>
        <div className="active-demos">
          <button className="active-btn active-scale">Press Me</button>
          <button className="active-btn active-color">Press Me</button>
          <button className="active-btn active-shadow">Press Me</button>
          <button className="active-btn active-translate">Press Me</button>
        </div>
      </section>

      {/* Disabled States */}
      <section className="test-section">
        <h3 className="test-section-title">Disabled States</h3>
        <div className="disabled-demos">
          <button className="disabled-btn" disabled>Disabled Button</button>
          <input type="text" className="disabled-input" disabled placeholder="Disabled Input" />
          <select className="disabled-select" disabled>
            <option>Disabled Select</option>
          </select>
          <label className="disabled-checkbox">
            <input type="checkbox" disabled /> Disabled Checkbox
          </label>
        </div>
      </section>

      {/* Checked States */}
      <section className="test-section">
        <h3 className="test-section-title">Checked States</h3>
        <div className="checked-demos">
          <label className="custom-checkbox">
            <input type="checkbox" />
            <span className="checkmark"></span>
            Custom Checkbox
          </label>
          <label className="custom-checkbox">
            <input type="checkbox" defaultChecked />
            <span className="checkmark"></span>
            Checked by Default
          </label>
          <label className="custom-radio">
            <input type="radio" name="radio-demo" />
            <span className="radiomark"></span>
            Radio Option 1
          </label>
          <label className="custom-radio">
            <input type="radio" name="radio-demo" defaultChecked />
            <span className="radiomark"></span>
            Radio Option 2
          </label>
        </div>
      </section>

      {/* Toggle Switches */}
      <section className="test-section">
        <h3 className="test-section-title">Toggle Switches</h3>
        <div className="toggle-demos">
          <label className="toggle-switch">
            <input type="checkbox" />
            <span className="toggle-slider"></span>
            Off
          </label>
          <label className="toggle-switch">
            <input type="checkbox" defaultChecked />
            <span className="toggle-slider"></span>
            On
          </label>
          <label className="toggle-switch toggle-lg">
            <input type="checkbox" />
            <span className="toggle-slider"></span>
            Large Toggle
          </label>
        </div>
      </section>

      {/* Link States */}
      <section className="test-section">
        <h3 className="test-section-title">Link States</h3>
        <div className="link-demos">
          <a href="#" className="link-default">Default Link</a>
          <a href="#" className="link-underline">Underline on Hover</a>
          <a href="#" className="link-color">Color Change</a>
          <a href="#" className="link-animated">Animated Underline</a>
          <a href="#" className="link-visited">Visited Style Link</a>
        </div>
      </section>

      {/* Button States Combined */}
      <section className="test-section">
        <h3 className="test-section-title">Complete Button States</h3>
        <div className="button-state-demos">
          <div className="state-group">
            <span className="test-label">Primary</span>
            <button className="state-btn state-primary">Normal</button>
            <button className="state-btn state-primary state-hover">:hover</button>
            <button className="state-btn state-primary state-focus">:focus</button>
            <button className="state-btn state-primary state-active">:active</button>
            <button className="state-btn state-primary" disabled>:disabled</button>
          </div>
          <div className="state-group">
            <span className="test-label">Secondary</span>
            <button className="state-btn state-secondary">Normal</button>
            <button className="state-btn state-secondary state-hover">:hover</button>
            <button className="state-btn state-secondary state-focus">:focus</button>
            <button className="state-btn state-secondary state-active">:active</button>
            <button className="state-btn state-secondary" disabled>:disabled</button>
          </div>
        </div>
      </section>

      {/* Form Validation States */}
      <section className="test-section">
        <h3 className="test-section-title">Form Validation States</h3>
        <div className="validation-demos">
          <div className="validation-group">
            <label>Valid Input</label>
            <input type="text" className="valid-input" defaultValue="Correct value" />
            <span className="validation-message valid">Looks good!</span>
          </div>
          <div className="validation-group">
            <label>Invalid Input</label>
            <input type="text" className="invalid-input" defaultValue="Wrong" />
            <span className="validation-message invalid">Please enter a valid value</span>
          </div>
          <div className="validation-group">
            <label>Warning Input</label>
            <input type="text" className="warning-input" defaultValue="Check this" />
            <span className="validation-message warning">This might need attention</span>
          </div>
        </div>
      </section>

      {/* Loading States */}
      <section className="test-section">
        <h3 className="test-section-title">Loading States</h3>
        <div className="loading-demos">
          <button className="loading-btn loading">
            <span className="spinner"></span>
            Loading...
          </button>
          <button className="loading-btn loading-dots">
            Saving
            <span className="dots"></span>
          </button>
          <div className="skeleton-box"></div>
          <div className="skeleton-text">
            <div className="skeleton-line"></div>
            <div className="skeleton-line short"></div>
          </div>
        </div>
      </section>

      {/* Progress States */}
      <section className="test-section">
        <h3 className="test-section-title">Progress Indicators</h3>
        <div className="progress-demos">
          <div className="progress-bar-container">
            <div className="progress-bar" style={{ width: '25%' }}></div>
          </div>
          <div className="progress-bar-container">
            <div className="progress-bar" style={{ width: '50%' }}></div>
          </div>
          <div className="progress-bar-container">
            <div className="progress-bar" style={{ width: '75%' }}></div>
          </div>
          <div className="progress-bar-container">
            <div className="progress-bar progress-striped" style={{ width: '60%' }}></div>
          </div>
          <div className="progress-bar-container">
            <div className="progress-bar progress-animated" style={{ width: '40%' }}></div>
          </div>
        </div>
      </section>

      {/* Selection States */}
      <section className="test-section">
        <h3 className="test-section-title">Selection States</h3>
        <div className="selection-demos">
          <div className="selectable-item">Click to Select 1</div>
          <div className="selectable-item selected">Selected Item</div>
          <div className="selectable-item">Click to Select 3</div>
          <div className="multi-select-group">
            <div className="multi-item">Multi A</div>
            <div className="multi-item selected">Multi B</div>
            <div className="multi-item selected">Multi C</div>
            <div className="multi-item">Multi D</div>
          </div>
        </div>
      </section>

      {/* Expandable/Collapsible */}
      <section className="test-section">
        <h3 className="test-section-title">Expandable States</h3>
        <div className="expandable-demos">
          <details className="accordion">
            <summary className="accordion-header">Accordion Item 1</summary>
            <div className="accordion-content">
              This is the expanded content for accordion item 1.
            </div>
          </details>
          <details className="accordion" open>
            <summary className="accordion-header">Accordion Item 2 (Open)</summary>
            <div className="accordion-content">
              This accordion is open by default to show expanded state.
            </div>
          </details>
          <details className="accordion">
            <summary className="accordion-header">Accordion Item 3</summary>
            <div className="accordion-content">
              Content for the third accordion item.
            </div>
          </details>
        </div>
      </section>

      {/* Draggable States */}
      <section className="test-section">
        <h3 className="test-section-title">Drag States (Visual Only)</h3>
        <div className="drag-demos">
          <div className="draggable-item drag-idle">Idle State</div>
          <div className="draggable-item drag-hover">Hover/Grab State</div>
          <div className="draggable-item drag-active">Dragging State</div>
          <div className="drop-zone">
            Drop Zone
          </div>
          <div className="drop-zone drop-hover">
            Drop Zone (Hover)
          </div>
        </div>
      </section>
    </div>
  )
}
