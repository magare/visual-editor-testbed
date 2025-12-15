import './Cards.css'

export default function Cards() {
  return (
    <div className="cards-tests">
      {/* Basic Cards */}
      <section className="test-section">
        <h3 className="test-section-title">Basic Cards</h3>
        <div className="card-grid">
          <div className="card card-basic">
            <div className="card-body">
              <h4 className="card-title">Simple Card</h4>
              <p className="card-text">Basic card with just a body. Perfect for simple content blocks.</p>
            </div>
          </div>
          <div className="card card-basic">
            <div className="card-header">Card Header</div>
            <div className="card-body">
              <p className="card-text">Card with header and body sections.</p>
            </div>
          </div>
          <div className="card card-basic">
            <div className="card-body">
              <h4 className="card-title">Card with Footer</h4>
              <p className="card-text">This card has a footer section too.</p>
            </div>
            <div className="card-footer">Card Footer</div>
          </div>
        </div>
      </section>

      {/* Image Cards */}
      <section className="test-section">
        <h3 className="test-section-title">Image Cards</h3>
        <div className="card-grid">
          <div className="card card-image">
            <div className="card-img-top"></div>
            <div className="card-body">
              <h4 className="card-title">Image on Top</h4>
              <p className="card-text">Card with image positioned at the top.</p>
            </div>
          </div>
          <div className="card card-image">
            <div className="card-body">
              <h4 className="card-title">Image on Bottom</h4>
              <p className="card-text">Card with image positioned at the bottom.</p>
            </div>
            <div className="card-img-bottom"></div>
          </div>
          <div className="card card-image-overlay">
            <div className="card-img-bg"></div>
            <div className="card-body-overlay">
              <h4 className="card-title">Image Overlay</h4>
              <p className="card-text">Text overlaid on the image with gradient.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Horizontal Card */}
      <section className="test-section">
        <h3 className="test-section-title">Horizontal Cards</h3>
        <div className="card card-horizontal">
          <div className="card-img-side"></div>
          <div className="card-body">
            <h4 className="card-title">Horizontal Layout</h4>
            <p className="card-text">Card with image on the side. Great for list items or featured content.</p>
            <button className="card-btn">Learn More</button>
          </div>
        </div>
      </section>

      {/* Interactive Cards */}
      <section className="test-section">
        <h3 className="test-section-title">Interactive Cards</h3>
        <div className="card-grid">
          <div className="card card-hover">
            <div className="card-body">
              <h4 className="card-title">Hover Effect</h4>
              <p className="card-text">Card with shadow elevation on hover.</p>
            </div>
          </div>
          <div className="card card-clickable">
            <div className="card-body">
              <h4 className="card-title">Clickable Card</h4>
              <p className="card-text">Entire card is a clickable link.</p>
            </div>
          </div>
          <div className="card card-selectable">
            <div className="card-body">
              <h4 className="card-title">Selectable</h4>
              <p className="card-text">Click to toggle selection state.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Colored Cards */}
      <section className="test-section">
        <h3 className="test-section-title">Colored Cards</h3>
        <div className="card-grid">
          <div className="card card-primary">
            <div className="card-body">
              <h4 className="card-title">Primary Card</h4>
              <p className="card-text">Card with primary color scheme.</p>
            </div>
          </div>
          <div className="card card-success">
            <div className="card-body">
              <h4 className="card-title">Success Card</h4>
              <p className="card-text">Card with success color scheme.</p>
            </div>
          </div>
          <div className="card card-warning">
            <div className="card-body">
              <h4 className="card-title">Warning Card</h4>
              <p className="card-text">Card with warning color scheme.</p>
            </div>
          </div>
          <div className="card card-danger">
            <div className="card-body">
              <h4 className="card-title">Danger Card</h4>
              <p className="card-text">Card with danger color scheme.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Outline Cards */}
      <section className="test-section">
        <h3 className="test-section-title">Outline Cards</h3>
        <div className="card-grid">
          <div className="card card-outline-primary">
            <div className="card-body">
              <h4 className="card-title">Primary Outline</h4>
              <p className="card-text">Card with primary border color.</p>
            </div>
          </div>
          <div className="card card-outline-success">
            <div className="card-body">
              <h4 className="card-title">Success Outline</h4>
              <p className="card-text">Card with success border color.</p>
            </div>
          </div>
          <div className="card card-outline-danger">
            <div className="card-body">
              <h4 className="card-title">Danger Outline</h4>
              <p className="card-text">Card with danger border color.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Product Card */}
      <section className="test-section">
        <h3 className="test-section-title">Product Cards</h3>
        <div className="card-grid">
          <div className="card card-product">
            <div className="product-badge">Sale</div>
            <div className="product-image"></div>
            <div className="card-body">
              <span className="product-category">Electronics</span>
              <h4 className="card-title">Product Name</h4>
              <div className="product-rating">★★★★☆ (42)</div>
              <div className="product-price">
                <span className="price-current">$99.99</span>
                <span className="price-original">$149.99</span>
              </div>
              <button className="product-btn">Add to Cart</button>
            </div>
          </div>
          <div className="card card-product card-product-horizontal">
            <div className="product-image-side"></div>
            <div className="card-body">
              <span className="product-category">Fashion</span>
              <h4 className="card-title">Another Product</h4>
              <p className="card-text">Brief product description goes here.</p>
              <div className="product-price">
                <span className="price-current">$49.99</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Profile Card */}
      <section className="test-section">
        <h3 className="test-section-title">Profile Cards</h3>
        <div className="card-grid">
          <div className="card card-profile">
            <div className="profile-header">
              <div className="profile-avatar"></div>
            </div>
            <div className="card-body">
              <h4 className="card-title">John Doe</h4>
              <p className="profile-role">Software Engineer</p>
              <div className="profile-stats">
                <div className="stat">
                  <span className="stat-value">142</span>
                  <span className="stat-label">Posts</span>
                </div>
                <div className="stat">
                  <span className="stat-value">1.2K</span>
                  <span className="stat-label">Followers</span>
                </div>
                <div className="stat">
                  <span className="stat-value">890</span>
                  <span className="stat-label">Following</span>
                </div>
              </div>
              <button className="profile-btn">Follow</button>
            </div>
          </div>
          <div className="card card-team-member">
            <div className="team-avatar"></div>
            <h4 className="card-title">Jane Smith</h4>
            <p className="team-role">Product Designer</p>
            <div className="team-social">
              <a href="#" className="social-link">T</a>
              <a href="#" className="social-link">L</a>
              <a href="#" className="social-link">G</a>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing Cards */}
      <section className="test-section">
        <h3 className="test-section-title">Pricing Cards</h3>
        <div className="pricing-grid">
          <div className="card card-pricing">
            <div className="card-body">
              <h4 className="pricing-tier">Basic</h4>
              <div className="pricing-price">
                <span className="price-currency">$</span>
                <span className="price-amount">9</span>
                <span className="price-period">/mo</span>
              </div>
              <ul className="pricing-features">
                <li className="feature-included">5 Projects</li>
                <li className="feature-included">10GB Storage</li>
                <li className="feature-included">Email Support</li>
                <li className="feature-excluded">API Access</li>
                <li className="feature-excluded">Custom Domain</li>
              </ul>
              <button className="pricing-btn">Get Started</button>
            </div>
          </div>
          <div className="card card-pricing card-pricing-popular">
            <div className="popular-badge">Popular</div>
            <div className="card-body">
              <h4 className="pricing-tier">Pro</h4>
              <div className="pricing-price">
                <span className="price-currency">$</span>
                <span className="price-amount">29</span>
                <span className="price-period">/mo</span>
              </div>
              <ul className="pricing-features">
                <li className="feature-included">Unlimited Projects</li>
                <li className="feature-included">100GB Storage</li>
                <li className="feature-included">Priority Support</li>
                <li className="feature-included">API Access</li>
                <li className="feature-excluded">Custom Domain</li>
              </ul>
              <button className="pricing-btn pricing-btn-primary">Get Started</button>
            </div>
          </div>
          <div className="card card-pricing">
            <div className="card-body">
              <h4 className="pricing-tier">Enterprise</h4>
              <div className="pricing-price">
                <span className="price-currency">$</span>
                <span className="price-amount">99</span>
                <span className="price-period">/mo</span>
              </div>
              <ul className="pricing-features">
                <li className="feature-included">Unlimited Everything</li>
                <li className="feature-included">1TB Storage</li>
                <li className="feature-included">24/7 Support</li>
                <li className="feature-included">API Access</li>
                <li className="feature-included">Custom Domain</li>
              </ul>
              <button className="pricing-btn">Contact Sales</button>
            </div>
          </div>
        </div>
      </section>

      {/* Stat Cards */}
      <section className="test-section">
        <h3 className="test-section-title">Stat Cards</h3>
        <div className="stat-grid">
          <div className="card card-stat">
            <div className="stat-icon stat-icon-primary">$</div>
            <div className="stat-content">
              <span className="stat-value-lg">$24,500</span>
              <span className="stat-label">Total Revenue</span>
              <span className="stat-change positive">+12.5%</span>
            </div>
          </div>
          <div className="card card-stat">
            <div className="stat-icon stat-icon-success">U</div>
            <div className="stat-content">
              <span className="stat-value-lg">1,234</span>
              <span className="stat-label">Active Users</span>
              <span className="stat-change positive">+8.2%</span>
            </div>
          </div>
          <div className="card card-stat">
            <div className="stat-icon stat-icon-warning">O</div>
            <div className="stat-content">
              <span className="stat-value-lg">567</span>
              <span className="stat-label">Orders</span>
              <span className="stat-change negative">-2.4%</span>
            </div>
          </div>
          <div className="card card-stat">
            <div className="stat-icon stat-icon-danger">!</div>
            <div className="stat-content">
              <span className="stat-value-lg">23</span>
              <span className="stat-label">Issues</span>
              <span className="stat-change negative">+15.8%</span>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
