import './FormsInputs.css'

export default function FormsInputs() {
  return (
    <div className="forms-tests">
      {/* Text Inputs */}
      <section className="test-section">
        <h3 className="test-section-title">Text Inputs</h3>
        <div className="input-grid">
          <div className="input-demo">
            <label className="input-label">Default Input</label>
            <input type="text" className="input-default" placeholder="Enter text..." />
          </div>
          <div className="input-demo">
            <label className="input-label">With Value</label>
            <input type="text" className="input-default" defaultValue="Hello World" />
          </div>
          <div className="input-demo">
            <label className="input-label">Disabled</label>
            <input type="text" className="input-default" disabled placeholder="Disabled input" />
          </div>
          <div className="input-demo">
            <label className="input-label">Readonly</label>
            <input type="text" className="input-default" readOnly defaultValue="Read only value" />
          </div>
          <div className="input-demo">
            <label className="input-label">With Error</label>
            <input type="text" className="input-error" placeholder="Error state" />
            <span className="error-message">This field has an error</span>
          </div>
          <div className="input-demo">
            <label className="input-label">With Success</label>
            <input type="text" className="input-success" defaultValue="Valid input" />
            <span className="success-message">Looks good!</span>
          </div>
        </div>
      </section>

      {/* Input Sizes */}
      <section className="test-section">
        <h3 className="test-section-title">Input Sizes</h3>
        <div className="size-demos">
          <div className="input-demo">
            <label className="input-label">Small</label>
            <input type="text" className="input-sm" placeholder="Small input" />
          </div>
          <div className="input-demo">
            <label className="input-label">Medium (Default)</label>
            <input type="text" className="input-md" placeholder="Medium input" />
          </div>
          <div className="input-demo">
            <label className="input-label">Large</label>
            <input type="text" className="input-lg" placeholder="Large input" />
          </div>
        </div>
      </section>

      {/* Input Types */}
      <section className="test-section">
        <h3 className="test-section-title">Input Types</h3>
        <div className="input-grid">
          <div className="input-demo">
            <label className="input-label">Email</label>
            <input type="email" className="input-default" placeholder="email@example.com" />
          </div>
          <div className="input-demo">
            <label className="input-label">Password</label>
            <input type="password" className="input-default" placeholder="Enter password" />
          </div>
          <div className="input-demo">
            <label className="input-label">Number</label>
            <input type="number" className="input-default" placeholder="0" min="0" max="100" />
          </div>
          <div className="input-demo">
            <label className="input-label">Tel</label>
            <input type="tel" className="input-default" placeholder="+1 (555) 000-0000" />
          </div>
          <div className="input-demo">
            <label className="input-label">URL</label>
            <input type="url" className="input-default" placeholder="https://example.com" />
          </div>
          <div className="input-demo">
            <label className="input-label">Search</label>
            <input type="search" className="input-default" placeholder="Search..." />
          </div>
          <div className="input-demo">
            <label className="input-label">Date</label>
            <input type="date" className="input-default" />
          </div>
          <div className="input-demo">
            <label className="input-label">Time</label>
            <input type="time" className="input-default" />
          </div>
          <div className="input-demo">
            <label className="input-label">DateTime Local</label>
            <input type="datetime-local" className="input-default" />
          </div>
          <div className="input-demo">
            <label className="input-label">Month</label>
            <input type="month" className="input-default" />
          </div>
          <div className="input-demo">
            <label className="input-label">Week</label>
            <input type="week" className="input-default" />
          </div>
          <div className="input-demo">
            <label className="input-label">Color</label>
            <input type="color" className="input-color" defaultValue="#3b82f6" />
          </div>
        </div>
      </section>

      {/* Textarea */}
      <section className="test-section">
        <h3 className="test-section-title">Textarea</h3>
        <div className="textarea-demos">
          <div className="input-demo">
            <label className="input-label">Default Textarea</label>
            <textarea className="textarea-default" placeholder="Enter your message..." rows="4"></textarea>
          </div>
          <div className="input-demo">
            <label className="input-label">Resizable</label>
            <textarea className="textarea-resizable" placeholder="Drag corner to resize" rows="4"></textarea>
          </div>
          <div className="input-demo">
            <label className="input-label">Auto-height (min/max)</label>
            <textarea className="textarea-auto" placeholder="Auto adjusts height" rows="2"></textarea>
          </div>
        </div>
      </section>

      {/* Select */}
      <section className="test-section">
        <h3 className="test-section-title">Select Dropdowns</h3>
        <div className="input-grid">
          <div className="input-demo">
            <label className="input-label">Default Select</label>
            <select className="select-default">
              <option value="">Choose an option</option>
              <option value="1">Option 1</option>
              <option value="2">Option 2</option>
              <option value="3">Option 3</option>
            </select>
          </div>
          <div className="input-demo">
            <label className="input-label">With Selected</label>
            <select className="select-default" defaultValue="2">
              <option value="1">Option 1</option>
              <option value="2">Option 2</option>
              <option value="3">Option 3</option>
            </select>
          </div>
          <div className="input-demo">
            <label className="input-label">Disabled</label>
            <select className="select-default" disabled>
              <option>Disabled option</option>
            </select>
          </div>
          <div className="input-demo">
            <label className="input-label">With Groups</label>
            <select className="select-default">
              <optgroup label="Group 1">
                <option>Option 1.1</option>
                <option>Option 1.2</option>
              </optgroup>
              <optgroup label="Group 2">
                <option>Option 2.1</option>
                <option>Option 2.2</option>
              </optgroup>
            </select>
          </div>
          <div className="input-demo">
            <label className="input-label">Multiple Select</label>
            <select className="select-multiple" multiple size="4">
              <option value="1">Option 1</option>
              <option value="2">Option 2</option>
              <option value="3">Option 3</option>
              <option value="4">Option 4</option>
              <option value="5">Option 5</option>
            </select>
          </div>
        </div>
      </section>

      {/* Checkboxes */}
      <section className="test-section">
        <h3 className="test-section-title">Checkboxes</h3>
        <div className="checkbox-demos">
          <label className="checkbox-label">
            <input type="checkbox" className="checkbox-default" />
            <span>Default Checkbox</span>
          </label>
          <label className="checkbox-label">
            <input type="checkbox" className="checkbox-default" defaultChecked />
            <span>Checked Checkbox</span>
          </label>
          <label className="checkbox-label">
            <input type="checkbox" className="checkbox-default" disabled />
            <span>Disabled Checkbox</span>
          </label>
          <label className="checkbox-label">
            <input type="checkbox" className="checkbox-default" disabled defaultChecked />
            <span>Disabled Checked</span>
          </label>
          <label className="checkbox-label checkbox-custom">
            <input type="checkbox" className="checkbox-hidden" />
            <span className="checkbox-indicator"></span>
            <span>Custom Styled</span>
          </label>
        </div>
      </section>

      {/* Radio Buttons */}
      <section className="test-section">
        <h3 className="test-section-title">Radio Buttons</h3>
        <div className="radio-demos">
          <div className="radio-group">
            <label className="radio-label">
              <input type="radio" name="radio-group-1" className="radio-default" defaultChecked />
              <span>Option A</span>
            </label>
            <label className="radio-label">
              <input type="radio" name="radio-group-1" className="radio-default" />
              <span>Option B</span>
            </label>
            <label className="radio-label">
              <input type="radio" name="radio-group-1" className="radio-default" />
              <span>Option C</span>
            </label>
          </div>
          <div className="radio-group">
            <label className="radio-label">
              <input type="radio" name="radio-group-2" className="radio-default" disabled />
              <span>Disabled Option</span>
            </label>
            <label className="radio-label radio-custom">
              <input type="radio" name="radio-group-3" className="radio-hidden" />
              <span className="radio-indicator"></span>
              <span>Custom Styled</span>
            </label>
          </div>
        </div>
      </section>

      {/* Range Slider */}
      <section className="test-section">
        <h3 className="test-section-title">Range Sliders</h3>
        <div className="range-demos">
          <div className="input-demo">
            <label className="input-label">Default Range</label>
            <input type="range" className="range-default" min="0" max="100" defaultValue="50" />
          </div>
          <div className="input-demo">
            <label className="input-label">With Steps</label>
            <input type="range" className="range-default" min="0" max="100" step="10" defaultValue="30" />
          </div>
          <div className="input-demo">
            <label className="input-label">Custom Styled</label>
            <input type="range" className="range-custom" min="0" max="100" defaultValue="70" />
          </div>
        </div>
      </section>

      {/* File Input */}
      <section className="test-section">
        <h3 className="test-section-title">File Input</h3>
        <div className="input-grid">
          <div className="input-demo">
            <label className="input-label">Default File</label>
            <input type="file" className="file-default" />
          </div>
          <div className="input-demo">
            <label className="input-label">Multiple Files</label>
            <input type="file" className="file-default" multiple />
          </div>
          <div className="input-demo">
            <label className="input-label">Accept Images</label>
            <input type="file" className="file-default" accept="image/*" />
          </div>
          <div className="input-demo">
            <label className="file-custom">
              <input type="file" className="file-hidden" />
              <span className="file-button">Choose File</span>
              <span className="file-text">No file chosen</span>
            </label>
          </div>
        </div>
      </section>

      {/* Buttons */}
      <section className="test-section">
        <h3 className="test-section-title">Buttons</h3>
        <div className="button-demos">
          <button className="btn btn-primary">Primary</button>
          <button className="btn btn-secondary">Secondary</button>
          <button className="btn btn-success">Success</button>
          <button className="btn btn-warning">Warning</button>
          <button className="btn btn-danger">Danger</button>
          <button className="btn btn-info">Info</button>
          <button className="btn btn-outline">Outline</button>
          <button className="btn btn-ghost">Ghost</button>
          <button className="btn btn-link">Link</button>
          <button className="btn btn-primary" disabled>Disabled</button>
        </div>
      </section>

      {/* Button Sizes */}
      <section className="test-section">
        <h3 className="test-section-title">Button Sizes</h3>
        <div className="button-sizes">
          <button className="btn btn-primary btn-xs">Extra Small</button>
          <button className="btn btn-primary btn-sm">Small</button>
          <button className="btn btn-primary btn-md">Medium</button>
          <button className="btn btn-primary btn-lg">Large</button>
          <button className="btn btn-primary btn-xl">Extra Large</button>
        </div>
      </section>

      {/* Button Variants */}
      <section className="test-section">
        <h3 className="test-section-title">Button Variants</h3>
        <div className="button-variants">
          <button className="btn btn-primary btn-rounded">Rounded</button>
          <button className="btn btn-primary btn-pill">Pill Shape</button>
          <button className="btn btn-primary btn-square">Square</button>
          <button className="btn btn-primary btn-icon">+</button>
          <button className="btn btn-primary btn-loading">Loading...</button>
          <button className="btn btn-primary btn-block">Full Width Button</button>
        </div>
      </section>

      {/* Input Groups */}
      <section className="test-section">
        <h3 className="test-section-title">Input Groups</h3>
        <div className="input-group-demos">
          <div className="input-group">
            <span className="input-addon">@</span>
            <input type="text" className="input-default" placeholder="Username" />
          </div>
          <div className="input-group">
            <input type="text" className="input-default" placeholder="Search..." />
            <button className="btn btn-primary">Search</button>
          </div>
          <div className="input-group">
            <span className="input-addon">$</span>
            <input type="number" className="input-default" placeholder="0.00" />
            <span className="input-addon">.00</span>
          </div>
          <div className="input-group">
            <select className="select-default">
              <option>HTTP</option>
              <option>HTTPS</option>
            </select>
            <input type="text" className="input-default" placeholder="example.com" />
          </div>
        </div>
      </section>

      {/* Form Layout */}
      <section className="test-section">
        <h3 className="test-section-title">Form Layouts</h3>
        <div className="form-layout-demos">
          <form className="form-vertical">
            <h4>Vertical Form</h4>
            <div className="form-group">
              <label>Name</label>
              <input type="text" className="input-default" placeholder="Your name" />
            </div>
            <div className="form-group">
              <label>Email</label>
              <input type="email" className="input-default" placeholder="your@email.com" />
            </div>
            <button className="btn btn-primary">Submit</button>
          </form>
          <form className="form-horizontal">
            <h4>Horizontal Form</h4>
            <div className="form-row">
              <label>Name</label>
              <input type="text" className="input-default" placeholder="Your name" />
            </div>
            <div className="form-row">
              <label>Email</label>
              <input type="email" className="input-default" placeholder="your@email.com" />
            </div>
            <div className="form-row">
              <label></label>
              <button className="btn btn-primary">Submit</button>
            </div>
          </form>
          <form className="form-inline">
            <h4>Inline Form</h4>
            <div className="form-inline-content">
              <input type="text" className="input-default" placeholder="Name" />
              <input type="email" className="input-default" placeholder="Email" />
              <button className="btn btn-primary">Submit</button>
            </div>
          </form>
        </div>
      </section>
    </div>
  )
}
