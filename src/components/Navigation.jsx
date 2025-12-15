import './Navigation.css'

export default function Navigation() {
  return (
    <div className="navigation-tests">
      {/* Horizontal Nav */}
      <section className="test-section">
        <h3 className="test-section-title">Horizontal Navigation</h3>
        <nav className="nav-horizontal">
          <a href="#" className="nav-link active">Home</a>
          <a href="#" className="nav-link">Products</a>
          <a href="#" className="nav-link">Services</a>
          <a href="#" className="nav-link">About</a>
          <a href="#" className="nav-link">Contact</a>
        </nav>
      </section>

      {/* Nav with Logo */}
      <section className="test-section">
        <h3 className="test-section-title">Navigation Bar with Logo</h3>
        <nav className="navbar">
          <div className="navbar-brand">Logo</div>
          <div className="navbar-links">
            <a href="#" className="nav-link">Home</a>
            <a href="#" className="nav-link">Features</a>
            <a href="#" className="nav-link">Pricing</a>
          </div>
          <div className="navbar-actions">
            <button className="btn btn-outline-nav">Login</button>
            <button className="btn btn-nav-primary">Sign Up</button>
          </div>
        </nav>
      </section>

      {/* Vertical Nav */}
      <section className="test-section">
        <h3 className="test-section-title">Vertical Navigation</h3>
        <div className="nav-vertical-demo">
          <nav className="nav-vertical">
            <a href="#" className="nav-v-link active">Dashboard</a>
            <a href="#" className="nav-v-link">Analytics</a>
            <a href="#" className="nav-v-link">Reports</a>
            <a href="#" className="nav-v-link">Settings</a>
            <a href="#" className="nav-v-link disabled">Disabled</a>
          </nav>
          <div className="nav-content-placeholder">
            Content Area
          </div>
        </div>
      </section>

      {/* Pills Navigation */}
      <section className="test-section">
        <h3 className="test-section-title">Pills Navigation</h3>
        <nav className="nav-pills">
          <a href="#" className="pill-link active">All</a>
          <a href="#" className="pill-link">Active</a>
          <a href="#" className="pill-link">Pending</a>
          <a href="#" className="pill-link">Completed</a>
        </nav>
      </section>

      {/* Tabs */}
      <section className="test-section">
        <h3 className="test-section-title">Tabs</h3>
        <div className="tabs-container">
          <div className="tabs-header">
            <button className="tab-btn active">Tab 1</button>
            <button className="tab-btn">Tab 2</button>
            <button className="tab-btn">Tab 3</button>
            <button className="tab-btn" disabled>Disabled</button>
          </div>
          <div className="tabs-content">
            <p>Tab content goes here. This is the content for Tab 1.</p>
          </div>
        </div>
      </section>

      {/* Underline Tabs */}
      <section className="test-section">
        <h3 className="test-section-title">Underline Tabs</h3>
        <div className="tabs-underline">
          <button className="tab-underline active">Overview</button>
          <button className="tab-underline">Details</button>
          <button className="tab-underline">Reviews</button>
          <button className="tab-underline">FAQ</button>
        </div>
      </section>

      {/* Breadcrumbs */}
      <section className="test-section">
        <h3 className="test-section-title">Breadcrumbs</h3>
        <div className="breadcrumb-demos">
          <nav className="breadcrumb breadcrumb-slash">
            <a href="#">Home</a>
            <a href="#">Category</a>
            <a href="#">Subcategory</a>
            <span>Current Page</span>
          </nav>
          <nav className="breadcrumb breadcrumb-arrow">
            <a href="#">Home</a>
            <a href="#">Products</a>
            <a href="#">Electronics</a>
            <span>Smartphones</span>
          </nav>
          <nav className="breadcrumb breadcrumb-dot">
            <a href="#">Dashboard</a>
            <a href="#">Settings</a>
            <span>Profile</span>
          </nav>
        </div>
      </section>

      {/* Pagination */}
      <section className="test-section">
        <h3 className="test-section-title">Pagination</h3>
        <div className="pagination-demos">
          <nav className="pagination">
            <button className="page-btn" disabled>Prev</button>
            <button className="page-btn">1</button>
            <button className="page-btn active">2</button>
            <button className="page-btn">3</button>
            <span className="page-ellipsis">...</span>
            <button className="page-btn">10</button>
            <button className="page-btn">Next</button>
          </nav>
          <nav className="pagination pagination-simple">
            <button className="page-simple-btn">Previous</button>
            <span className="page-info">Page 2 of 10</span>
            <button className="page-simple-btn">Next</button>
          </nav>
        </div>
      </section>

      {/* Dropdown Menu */}
      <section className="test-section">
        <h3 className="test-section-title">Dropdown Menus</h3>
        <div className="dropdown-demos">
          <div className="dropdown">
            <button className="dropdown-trigger">Dropdown</button>
            <div className="dropdown-menu">
              <a href="#" className="dropdown-item">Action 1</a>
              <a href="#" className="dropdown-item">Action 2</a>
              <a href="#" className="dropdown-item">Action 3</a>
              <hr className="dropdown-divider" />
              <a href="#" className="dropdown-item danger">Delete</a>
            </div>
          </div>
          <div className="dropdown dropdown-right">
            <button className="dropdown-trigger">Right Aligned</button>
            <div className="dropdown-menu">
              <a href="#" className="dropdown-item">Option A</a>
              <a href="#" className="dropdown-item">Option B</a>
              <a href="#" className="dropdown-item">Option C</a>
            </div>
          </div>
        </div>
      </section>

      {/* Side Menu with Groups */}
      <section className="test-section">
        <h3 className="test-section-title">Grouped Side Menu</h3>
        <nav className="side-menu">
          <div className="menu-group">
            <div className="menu-group-title">Main</div>
            <a href="#" className="menu-item active">Dashboard</a>
            <a href="#" className="menu-item">Analytics</a>
            <a href="#" className="menu-item">Reports</a>
          </div>
          <div className="menu-group">
            <div className="menu-group-title">Management</div>
            <a href="#" className="menu-item">Users</a>
            <a href="#" className="menu-item">Teams</a>
            <a href="#" className="menu-item">Permissions</a>
          </div>
          <div className="menu-group">
            <div className="menu-group-title">Settings</div>
            <a href="#" className="menu-item">General</a>
            <a href="#" className="menu-item">Security</a>
            <a href="#" className="menu-item">Notifications</a>
          </div>
        </nav>
      </section>

      {/* Steps / Stepper */}
      <section className="test-section">
        <h3 className="test-section-title">Steps / Stepper</h3>
        <div className="stepper">
          <div className="step completed">
            <div className="step-indicator">1</div>
            <div className="step-label">Account</div>
          </div>
          <div className="step-connector completed"></div>
          <div className="step active">
            <div className="step-indicator">2</div>
            <div className="step-label">Profile</div>
          </div>
          <div className="step-connector"></div>
          <div className="step">
            <div className="step-indicator">3</div>
            <div className="step-label">Review</div>
          </div>
          <div className="step-connector"></div>
          <div className="step">
            <div className="step-indicator">4</div>
            <div className="step-label">Complete</div>
          </div>
        </div>
      </section>

      {/* Mega Menu */}
      <section className="test-section">
        <h3 className="test-section-title">Mega Menu (Hover Products)</h3>
        <nav className="mega-nav">
          <a href="#" className="mega-link">Home</a>
          <div className="mega-dropdown">
            <a href="#" className="mega-link">Products</a>
            <div className="mega-content">
              <div className="mega-column">
                <h4>Category 1</h4>
                <a href="#">Product A</a>
                <a href="#">Product B</a>
                <a href="#">Product C</a>
              </div>
              <div className="mega-column">
                <h4>Category 2</h4>
                <a href="#">Product D</a>
                <a href="#">Product E</a>
                <a href="#">Product F</a>
              </div>
              <div className="mega-column">
                <h4>Category 3</h4>
                <a href="#">Product G</a>
                <a href="#">Product H</a>
                <a href="#">Product I</a>
              </div>
            </div>
          </div>
          <a href="#" className="mega-link">About</a>
          <a href="#" className="mega-link">Contact</a>
        </nav>
      </section>
    </div>
  )
}
