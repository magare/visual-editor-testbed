import './NestedComplexity.css'

export default function NestedComplexity() {
  return (
    <div className="nested-tests">
      {/* Deeply Nested Elements */}
      <section className="test-section">
        <h3 className="test-section-title">Deep Nesting (10 Levels)</h3>
        <div className="nest-level level-1">
          Level 1
          <div className="nest-level level-2">
            Level 2
            <div className="nest-level level-3">
              Level 3
              <div className="nest-level level-4">
                Level 4
                <div className="nest-level level-5">
                  Level 5
                  <div className="nest-level level-6">
                    Level 6
                    <div className="nest-level level-7">
                      Level 7
                      <div className="nest-level level-8">
                        Level 8
                        <div className="nest-level level-9">
                          Level 9
                          <div className="nest-level level-10">
                            Level 10 (Deepest)
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Nested Flex Containers */}
      <section className="test-section">
        <h3 className="test-section-title">Nested Flexbox</h3>
        <div className="nested-flex-outer">
          <div className="nested-flex-header">
            <div className="nf-logo">Logo</div>
            <div className="nf-nav">
              <span>Link 1</span>
              <span>Link 2</span>
              <span>Link 3</span>
            </div>
            <div className="nf-actions">
              <button>Login</button>
              <button>Sign Up</button>
            </div>
          </div>
          <div className="nested-flex-body">
            <div className="nf-sidebar">
              <div className="nf-menu-item">Menu 1</div>
              <div className="nf-menu-item">Menu 2</div>
              <div className="nf-menu-item">
                Menu 3
                <div className="nf-submenu">
                  <div className="nf-submenu-item">Sub 1</div>
                  <div className="nf-submenu-item">Sub 2</div>
                </div>
              </div>
            </div>
            <div className="nf-content">
              <div className="nf-cards">
                <div className="nf-card">
                  <div className="nf-card-header">Card 1</div>
                  <div className="nf-card-body">Content</div>
                </div>
                <div className="nf-card">
                  <div className="nf-card-header">Card 2</div>
                  <div className="nf-card-body">Content</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Nested Grid Containers */}
      <section className="test-section">
        <h3 className="test-section-title">Nested CSS Grid</h3>
        <div className="nested-grid-outer">
          <div className="ng-header">Header</div>
          <div className="ng-sidebar">
            <div className="ng-sidebar-grid">
              <div className="ng-sidebar-item">A</div>
              <div className="ng-sidebar-item">B</div>
              <div className="ng-sidebar-item">C</div>
              <div className="ng-sidebar-item">D</div>
            </div>
          </div>
          <div className="ng-main">
            <div className="ng-main-grid">
              <div className="ng-main-item ng-featured">
                <div className="ng-inner-grid">
                  <div className="ng-inner-item">1</div>
                  <div className="ng-inner-item">2</div>
                  <div className="ng-inner-item">3</div>
                  <div className="ng-inner-item">4</div>
                </div>
              </div>
              <div className="ng-main-item">Item 2</div>
              <div className="ng-main-item">Item 3</div>
              <div className="ng-main-item">Item 4</div>
            </div>
          </div>
          <div className="ng-footer">Footer</div>
        </div>
      </section>

      {/* Complex Component Tree */}
      <section className="test-section">
        <h3 className="test-section-title">Complex Component Hierarchy</h3>
        <div className="complex-dashboard">
          <header className="cd-header">
            <div className="cd-brand">
              <span className="cd-logo">◆</span>
              <span className="cd-name">Dashboard</span>
            </div>
            <nav className="cd-nav">
              <a href="#" className="cd-nav-link active">Overview</a>
              <a href="#" className="cd-nav-link">Analytics</a>
              <a href="#" className="cd-nav-link">Reports</a>
            </nav>
            <div className="cd-user">
              <div className="cd-avatar">JD</div>
              <div className="cd-dropdown">
                <span>John Doe</span>
                <span className="cd-arrow">▼</span>
              </div>
            </div>
          </header>
          <main className="cd-main">
            <aside className="cd-sidebar">
              <div className="cd-section">
                <h4>Main</h4>
                <ul>
                  <li className="active">Dashboard</li>
                  <li>Projects</li>
                  <li>Team</li>
                </ul>
              </div>
              <div className="cd-section">
                <h4>Settings</h4>
                <ul>
                  <li>Profile</li>
                  <li>Security</li>
                </ul>
              </div>
            </aside>
            <div className="cd-content">
              <div className="cd-stats">
                <div className="cd-stat">
                  <span className="stat-icon">$</span>
                  <div className="stat-info">
                    <span className="stat-value">$12,500</span>
                    <span className="stat-label">Revenue</span>
                  </div>
                </div>
                <div className="cd-stat">
                  <span className="stat-icon">U</span>
                  <div className="stat-info">
                    <span className="stat-value">1,234</span>
                    <span className="stat-label">Users</span>
                  </div>
                </div>
                <div className="cd-stat">
                  <span className="stat-icon">O</span>
                  <div className="stat-info">
                    <span className="stat-value">456</span>
                    <span className="stat-label">Orders</span>
                  </div>
                </div>
              </div>
              <div className="cd-charts">
                <div className="cd-chart">
                  <h4>Revenue Chart</h4>
                  <div className="chart-placeholder">
                    <div className="chart-bars">
                      {[60, 80, 45, 90, 70, 85, 95].map((h, i) => (
                        <div key={i} className="chart-bar" style={{ height: `${h}%` }}></div>
                      ))}
                    </div>
                  </div>
                </div>
                <div className="cd-chart">
                  <h4>User Activity</h4>
                  <div className="chart-placeholder">
                    <div className="chart-line"></div>
                  </div>
                </div>
              </div>
            </div>
          </main>
        </div>
      </section>

      {/* Nested Forms */}
      <section className="test-section">
        <h3 className="test-section-title">Nested Form Structure</h3>
        <form className="nested-form">
          <fieldset className="nform-fieldset">
            <legend>Personal Information</legend>
            <div className="nform-row">
              <div className="nform-group">
                <label>First Name</label>
                <input type="text" placeholder="John" />
              </div>
              <div className="nform-group">
                <label>Last Name</label>
                <input type="text" placeholder="Doe" />
              </div>
            </div>
            <fieldset className="nform-fieldset-inner">
              <legend>Address</legend>
              <div className="nform-group">
                <label>Street</label>
                <input type="text" placeholder="123 Main St" />
              </div>
              <div className="nform-row">
                <div className="nform-group">
                  <label>City</label>
                  <input type="text" placeholder="City" />
                </div>
                <div className="nform-group">
                  <label>State</label>
                  <select>
                    <option>Select</option>
                    <option>CA</option>
                    <option>NY</option>
                  </select>
                </div>
                <div className="nform-group">
                  <label>ZIP</label>
                  <input type="text" placeholder="12345" />
                </div>
              </div>
            </fieldset>
          </fieldset>
          <fieldset className="nform-fieldset">
            <legend>Contact Preferences</legend>
            <div className="nform-checkboxes">
              <label><input type="checkbox" /> Email</label>
              <label><input type="checkbox" /> Phone</label>
              <label><input type="checkbox" /> SMS</label>
            </div>
          </fieldset>
        </form>
      </section>

      {/* Nested Tables */}
      <section className="test-section">
        <h3 className="test-section-title">Nested Tables</h3>
        <table className="nested-table">
          <thead>
            <tr>
              <th>Category</th>
              <th>Details</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Category A</td>
              <td>
                <table className="inner-table">
                  <thead>
                    <tr>
                      <th>Item</th>
                      <th>Value</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr><td>Item 1</td><td>$100</td></tr>
                    <tr><td>Item 2</td><td>$200</td></tr>
                  </tbody>
                </table>
              </td>
              <td>Active</td>
            </tr>
            <tr>
              <td>Category B</td>
              <td>
                <table className="inner-table">
                  <thead>
                    <tr>
                      <th>Item</th>
                      <th>Value</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr><td>Item 3</td><td>$300</td></tr>
                  </tbody>
                </table>
              </td>
              <td>Pending</td>
            </tr>
          </tbody>
        </table>
      </section>

      {/* Mixed Nested Layouts */}
      <section className="test-section">
        <h3 className="test-section-title">Mixed Layout Nesting</h3>
        <div className="mixed-layout">
          <div className="ml-grid-container">
            <div className="ml-grid-item ml-flex-inside">
              <div className="ml-flex-child">A</div>
              <div className="ml-flex-child">B</div>
              <div className="ml-flex-child">C</div>
            </div>
            <div className="ml-grid-item ml-position-inside">
              <div className="ml-positioned ml-pos-tl">TL</div>
              <div className="ml-positioned ml-pos-br">BR</div>
              <span>Position Container</span>
            </div>
            <div className="ml-grid-item ml-grid-inside">
              <div className="ml-inner-grid-item">1</div>
              <div className="ml-inner-grid-item">2</div>
              <div className="ml-inner-grid-item">3</div>
              <div className="ml-inner-grid-item">4</div>
            </div>
            <div className="ml-grid-item ml-float-inside">
              <div className="ml-float-left">Float L</div>
              <div className="ml-float-right">Float R</div>
              <p>Text wrapping around floated elements inside a grid item.</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
