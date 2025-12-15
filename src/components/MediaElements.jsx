import './MediaElements.css'

export default function MediaElements() {
  return (
    <div className="media-tests">
      {/* Image Basics */}
      <section className="test-section">
        <h3 className="test-section-title">Image Sizing</h3>
        <div className="image-grid">
          <div className="image-demo">
            <span className="test-label">Fixed Size (100x100)</span>
            <div className="image-placeholder img-fixed-100"></div>
          </div>
          <div className="image-demo">
            <span className="test-label">Fixed Size (200x150)</span>
            <div className="image-placeholder img-fixed-200"></div>
          </div>
          <div className="image-demo">
            <span className="test-label">Full Width</span>
            <div className="image-placeholder img-full-width"></div>
          </div>
          <div className="image-demo">
            <span className="test-label">Max Width 100%</span>
            <div className="image-placeholder img-responsive"></div>
          </div>
        </div>
      </section>

      {/* Object Fit */}
      <section className="test-section">
        <h3 className="test-section-title">Object Fit</h3>
        <div className="object-fit-grid">
          <div className="of-demo">
            <span className="test-label">object-fit: fill</span>
            <div className="of-container">
              <div className="of-image of-fill"></div>
            </div>
          </div>
          <div className="of-demo">
            <span className="test-label">object-fit: contain</span>
            <div className="of-container">
              <div className="of-image of-contain"></div>
            </div>
          </div>
          <div className="of-demo">
            <span className="test-label">object-fit: cover</span>
            <div className="of-container">
              <div className="of-image of-cover"></div>
            </div>
          </div>
          <div className="of-demo">
            <span className="test-label">object-fit: none</span>
            <div className="of-container">
              <div className="of-image of-none"></div>
            </div>
          </div>
          <div className="of-demo">
            <span className="test-label">object-fit: scale-down</span>
            <div className="of-container">
              <div className="of-image of-scale-down"></div>
            </div>
          </div>
        </div>
      </section>

      {/* Object Position */}
      <section className="test-section">
        <h3 className="test-section-title">Object Position (with cover)</h3>
        <div className="object-pos-grid">
          <div className="op-demo">
            <span className="test-label">top left</span>
            <div className="op-container">
              <div className="op-image op-top-left"></div>
            </div>
          </div>
          <div className="op-demo">
            <span className="test-label">top center</span>
            <div className="op-container">
              <div className="op-image op-top-center"></div>
            </div>
          </div>
          <div className="op-demo">
            <span className="test-label">top right</span>
            <div className="op-container">
              <div className="op-image op-top-right"></div>
            </div>
          </div>
          <div className="op-demo">
            <span className="test-label">center</span>
            <div className="op-container">
              <div className="op-image op-center"></div>
            </div>
          </div>
          <div className="op-demo">
            <span className="test-label">bottom</span>
            <div className="op-container">
              <div className="op-image op-bottom"></div>
            </div>
          </div>
        </div>
      </section>

      {/* Image Shapes */}
      <section className="test-section">
        <h3 className="test-section-title">Image Shapes</h3>
        <div className="shape-grid">
          <div className="shape-demo">
            <span className="test-label">Square</span>
            <div className="shape-image shape-square"></div>
          </div>
          <div className="shape-demo">
            <span className="test-label">Rounded</span>
            <div className="shape-image shape-rounded"></div>
          </div>
          <div className="shape-demo">
            <span className="test-label">Circle</span>
            <div className="shape-image shape-circle"></div>
          </div>
          <div className="shape-demo">
            <span className="test-label">Oval</span>
            <div className="shape-image shape-oval"></div>
          </div>
          <div className="shape-demo">
            <span className="test-label">Custom Radius</span>
            <div className="shape-image shape-custom"></div>
          </div>
        </div>
      </section>

      {/* Figure with Caption */}
      <section className="test-section">
        <h3 className="test-section-title">Figure with Caption</h3>
        <div className="figure-demos">
          <figure className="figure">
            <div className="figure-image"></div>
            <figcaption className="figure-caption">
              Figure 1: This is a caption describing the image above.
            </figcaption>
          </figure>
          <figure className="figure figure-right">
            <div className="figure-image"></div>
            <figcaption className="figure-caption">
              Right-aligned caption text.
            </figcaption>
          </figure>
        </div>
      </section>

      {/* Image Gallery */}
      <section className="test-section">
        <h3 className="test-section-title">Image Gallery</h3>
        <div className="gallery-grid">
          {[1, 2, 3, 4, 5, 6].map(i => (
            <div key={i} className="gallery-item">
              <div className="gallery-image" style={{
                background: `hsl(${i * 50}, 70%, 60%)`
              }}></div>
            </div>
          ))}
        </div>
      </section>

      {/* Masonry-style Gallery */}
      <section className="test-section">
        <h3 className="test-section-title">Masonry Gallery</h3>
        <div className="masonry-grid">
          <div className="masonry-item masonry-tall">
            <div className="masonry-image"></div>
          </div>
          <div className="masonry-item">
            <div className="masonry-image"></div>
          </div>
          <div className="masonry-item">
            <div className="masonry-image"></div>
          </div>
          <div className="masonry-item masonry-wide">
            <div className="masonry-image"></div>
          </div>
          <div className="masonry-item">
            <div className="masonry-image"></div>
          </div>
          <div className="masonry-item masonry-tall">
            <div className="masonry-image"></div>
          </div>
        </div>
      </section>

      {/* Avatar Sizes */}
      <section className="test-section">
        <h3 className="test-section-title">Avatar Sizes</h3>
        <div className="avatar-demos">
          <div className="avatar avatar-xs">XS</div>
          <div className="avatar avatar-sm">SM</div>
          <div className="avatar avatar-md">MD</div>
          <div className="avatar avatar-lg">LG</div>
          <div className="avatar avatar-xl">XL</div>
        </div>
      </section>

      {/* Avatar Group */}
      <section className="test-section">
        <h3 className="test-section-title">Avatar Group</h3>
        <div className="avatar-group">
          <div className="avatar avatar-md avatar-group-item">A</div>
          <div className="avatar avatar-md avatar-group-item">B</div>
          <div className="avatar avatar-md avatar-group-item">C</div>
          <div className="avatar avatar-md avatar-group-item">D</div>
          <div className="avatar avatar-md avatar-group-item avatar-more">+5</div>
        </div>
      </section>

      {/* Avatar with Badge */}
      <section className="test-section">
        <h3 className="test-section-title">Avatar with Status</h3>
        <div className="avatar-status-demos">
          <div className="avatar-wrapper">
            <div className="avatar avatar-md">U</div>
            <span className="avatar-badge badge-online"></span>
          </div>
          <div className="avatar-wrapper">
            <div className="avatar avatar-md">U</div>
            <span className="avatar-badge badge-offline"></span>
          </div>
          <div className="avatar-wrapper">
            <div className="avatar avatar-md">U</div>
            <span className="avatar-badge badge-busy"></span>
          </div>
          <div className="avatar-wrapper">
            <div className="avatar avatar-md">U</div>
            <span className="avatar-badge badge-away"></span>
          </div>
        </div>
      </section>

      {/* Video Placeholder */}
      <section className="test-section">
        <h3 className="test-section-title">Video Aspect Ratios</h3>
        <div className="video-grid">
          <div className="video-demo">
            <span className="test-label">16:9 (Widescreen)</span>
            <div className="video-container video-16-9">
              <div className="video-placeholder">16:9</div>
            </div>
          </div>
          <div className="video-demo">
            <span className="test-label">4:3 (Standard)</span>
            <div className="video-container video-4-3">
              <div className="video-placeholder">4:3</div>
            </div>
          </div>
          <div className="video-demo">
            <span className="test-label">1:1 (Square)</span>
            <div className="video-container video-1-1">
              <div className="video-placeholder">1:1</div>
            </div>
          </div>
          <div className="video-demo">
            <span className="test-label">9:16 (Vertical)</span>
            <div className="video-container video-9-16">
              <div className="video-placeholder">9:16</div>
            </div>
          </div>
        </div>
      </section>

      {/* Embed Container */}
      <section className="test-section">
        <h3 className="test-section-title">Responsive Embed</h3>
        <div className="embed-container">
          <div className="embed-placeholder">
            Responsive iframe/embed container (16:9)
          </div>
        </div>
      </section>

      {/* SVG Icons */}
      <section className="test-section">
        <h3 className="test-section-title">Icon Sizes</h3>
        <div className="icon-demos">
          <div className="icon-demo">
            <div className="icon icon-xs">★</div>
            <span>12px</span>
          </div>
          <div className="icon-demo">
            <div className="icon icon-sm">★</div>
            <span>16px</span>
          </div>
          <div className="icon-demo">
            <div className="icon icon-md">★</div>
            <span>24px</span>
          </div>
          <div className="icon-demo">
            <div className="icon icon-lg">★</div>
            <span>32px</span>
          </div>
          <div className="icon-demo">
            <div className="icon icon-xl">★</div>
            <span>48px</span>
          </div>
        </div>
      </section>

      {/* Icon Buttons */}
      <section className="test-section">
        <h3 className="test-section-title">Icon Buttons</h3>
        <div className="icon-btn-demos">
          <button className="icon-btn icon-btn-primary">✓</button>
          <button className="icon-btn icon-btn-secondary">✕</button>
          <button className="icon-btn icon-btn-outline">+</button>
          <button className="icon-btn icon-btn-ghost">⋯</button>
          <button className="icon-btn icon-btn-circle">♥</button>
        </div>
      </section>

      {/* Media Object */}
      <section className="test-section">
        <h3 className="test-section-title">Media Objects</h3>
        <div className="media-object-demos">
          <div className="media-object">
            <div className="media-object-image"></div>
            <div className="media-object-content">
              <h4>Media Object Title</h4>
              <p>This is the media object pattern. It features an image on the left and content on the right. Very common for comments, list items, etc.</p>
            </div>
          </div>
          <div className="media-object media-object-reverse">
            <div className="media-object-content">
              <h4>Reversed Media Object</h4>
              <p>Same pattern but with the image on the right side instead of the left.</p>
            </div>
            <div className="media-object-image"></div>
          </div>
          <div className="media-object media-object-centered">
            <div className="media-object-image"></div>
            <div className="media-object-content">
              <h4>Vertically Centered</h4>
              <p>Content is centered vertically.</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
