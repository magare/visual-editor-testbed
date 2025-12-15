import './ResponsiveElements.css'

export default function ResponsiveElements() {
  return (
    <div className="responsive-tests">
      {/* Responsive Grid */}
      <section className="test-section">
        <h3 className="test-section-title">Responsive Grid (Resize Window)</h3>
        <div className="resp-grid">
          {[1, 2, 3, 4, 5, 6, 7, 8].map(n => (
            <div key={n} className="resp-grid-item">Item {n}</div>
          ))}
        </div>
        <p className="resp-note">4 cols → 3 cols → 2 cols → 1 col</p>
      </section>

      {/* Container Queries */}
      <section className="test-section">
        <h3 className="test-section-title">Container Query Simulation</h3>
        <div className="container-query-demos">
          <div className="cq-container cq-small">
            <div className="cq-card">
              <div className="cq-image"></div>
              <div className="cq-content">
                <h4>Small Container</h4>
                <p>Card adapts to narrow width</p>
              </div>
            </div>
          </div>
          <div className="cq-container cq-medium">
            <div className="cq-card">
              <div className="cq-image"></div>
              <div className="cq-content">
                <h4>Medium Container</h4>
                <p>Card has more space</p>
              </div>
            </div>
          </div>
          <div className="cq-container cq-large">
            <div className="cq-card">
              <div className="cq-image"></div>
              <div className="cq-content">
                <h4>Large Container</h4>
                <p>Card becomes horizontal</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Fluid Typography */}
      <section className="test-section">
        <h3 className="test-section-title">Fluid Typography</h3>
        <div className="fluid-typo-demos">
          <h2 className="fluid-heading">Responsive Heading</h2>
          <p className="fluid-body">
            This paragraph uses clamp() for fluid font sizing.
            The text smoothly scales between a minimum and maximum size
            based on the viewport width.
          </p>
          <p className="fluid-small">Small fluid text for captions and metadata</p>
        </div>
      </section>

      {/* Responsive Spacing */}
      <section className="test-section">
        <h3 className="test-section-title">Responsive Spacing</h3>
        <div className="resp-spacing-demos">
          <div className="space-box space-responsive">
            Responsive padding (shrinks on mobile)
          </div>
          <div className="space-box space-fixed">
            Fixed padding (always same)
          </div>
        </div>
      </section>

      {/* Show/Hide Elements */}
      <section className="test-section">
        <h3 className="test-section-title">Show/Hide by Breakpoint</h3>
        <div className="visibility-demos">
          <div className="vis-box show-mobile">Mobile Only</div>
          <div className="vis-box show-tablet">Tablet Only</div>
          <div className="vis-box show-desktop">Desktop Only</div>
          <div className="vis-box hide-mobile">Hidden on Mobile</div>
        </div>
      </section>

      {/* Responsive Images */}
      <section className="test-section">
        <h3 className="test-section-title">Responsive Images</h3>
        <div className="resp-image-demos">
          <div className="resp-img-container">
            <div className="resp-img resp-img-fluid">
              max-width: 100%
            </div>
          </div>
          <div className="resp-img-container">
            <div className="resp-img resp-img-cover">
              object-fit: cover
            </div>
          </div>
          <div className="resp-img-container">
            <div className="resp-img resp-img-contain">
              object-fit: contain
            </div>
          </div>
        </div>
      </section>

      {/* Responsive Tables */}
      <section className="test-section">
        <h3 className="test-section-title">Responsive Table</h3>
        <div className="resp-table-container">
          <table className="resp-table">
            <thead>
              <tr>
                <th>Name</th>
                <th>Email</th>
                <th>Role</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td data-label="Name">John Doe</td>
                <td data-label="Email">john@example.com</td>
                <td data-label="Role">Admin</td>
                <td data-label="Status">Active</td>
                <td data-label="Actions">Edit | Delete</td>
              </tr>
              <tr>
                <td data-label="Name">Jane Smith</td>
                <td data-label="Email">jane@example.com</td>
                <td data-label="Role">User</td>
                <td data-label="Status">Active</td>
                <td data-label="Actions">Edit | Delete</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      {/* Responsive Navigation */}
      <section className="test-section">
        <h3 className="test-section-title">Responsive Navigation Pattern</h3>
        <nav className="resp-nav">
          <div className="resp-nav-brand">Brand</div>
          <div className="resp-nav-toggle">☰</div>
          <div className="resp-nav-links">
            <a href="#">Home</a>
            <a href="#">About</a>
            <a href="#">Services</a>
            <a href="#">Contact</a>
          </div>
        </nav>
      </section>

      {/* Aspect Ratio Responsive */}
      <section className="test-section">
        <h3 className="test-section-title">Responsive Aspect Ratios</h3>
        <div className="aspect-demos">
          <div className="aspect-container">
            <div className="aspect-box aspect-16-9">
              <span>16:9</span>
            </div>
          </div>
          <div className="aspect-container">
            <div className="aspect-box aspect-4-3">
              <span>4:3</span>
            </div>
          </div>
          <div className="aspect-container">
            <div className="aspect-box aspect-1-1">
              <span>1:1</span>
            </div>
          </div>
        </div>
      </section>

      {/* Responsive Cards */}
      <section className="test-section">
        <h3 className="test-section-title">Responsive Card Layout</h3>
        <div className="resp-cards">
          {[1, 2, 3].map(n => (
            <div key={n} className="resp-card">
              <div className="resp-card-image"></div>
              <div className="resp-card-body">
                <h4>Card Title {n}</h4>
                <p>Card description that may wrap on smaller screens.</p>
                <button>Action</button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Responsive Flexbox Wrapping */}
      <section className="test-section">
        <h3 className="test-section-title">Flex Wrap Responsive</h3>
        <div className="flex-wrap-demo">
          <div className="flex-wrap-item">Item 1</div>
          <div className="flex-wrap-item">Item 2</div>
          <div className="flex-wrap-item">Item 3</div>
          <div className="flex-wrap-item">Item 4</div>
          <div className="flex-wrap-item">Item 5</div>
        </div>
      </section>

      {/* Min/Max Width Responsive */}
      <section className="test-section">
        <h3 className="test-section-title">Min/Max Constraints</h3>
        <div className="minmax-resp-demos">
          <div className="minmax-box minmax-fluid">
            Fluid width (no constraints)
          </div>
          <div className="minmax-box minmax-constrained">
            min: 200px, max: 500px
          </div>
          <div className="minmax-box minmax-centered">
            Centered with max-width
          </div>
        </div>
      </section>

      {/* Breakpoint Indicators */}
      <section className="test-section">
        <h3 className="test-section-title">Current Breakpoint</h3>
        <div className="breakpoint-indicator">
          <span className="bp bp-xs">XS (&lt;576px)</span>
          <span className="bp bp-sm">SM (≥576px)</span>
          <span className="bp bp-md">MD (≥768px)</span>
          <span className="bp bp-lg">LG (≥992px)</span>
          <span className="bp bp-xl">XL (≥1200px)</span>
        </div>
      </section>
    </div>
  )
}
