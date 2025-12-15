import './TransformsAnimations.css'

export default function TransformsAnimations() {
  return (
    <div className="transforms-tests">
      {/* Translate */}
      <section className="test-section">
        <h3 className="test-section-title">Transform: Translate</h3>
        <div className="transform-grid">
          <div className="transform-demo">
            <span className="test-label">translateX(20px)</span>
            <div className="transform-container">
              <div className="transform-box translate-x">X</div>
            </div>
          </div>
          <div className="transform-demo">
            <span className="test-label">translateY(20px)</span>
            <div className="transform-container">
              <div className="transform-box translate-y">Y</div>
            </div>
          </div>
          <div className="transform-demo">
            <span className="test-label">translate(20px, 20px)</span>
            <div className="transform-container">
              <div className="transform-box translate-xy">XY</div>
            </div>
          </div>
          <div className="transform-demo">
            <span className="test-label">translateX(-50%)</span>
            <div className="transform-container">
              <div className="transform-box translate-percent">-50%</div>
            </div>
          </div>
        </div>
      </section>

      {/* Scale */}
      <section className="test-section">
        <h3 className="test-section-title">Transform: Scale</h3>
        <div className="transform-grid">
          <div className="transform-demo">
            <span className="test-label">scale(0.5)</span>
            <div className="transform-container">
              <div className="transform-box scale-down">0.5</div>
            </div>
          </div>
          <div className="transform-demo">
            <span className="test-label">scale(1.5)</span>
            <div className="transform-container">
              <div className="transform-box scale-up">1.5</div>
            </div>
          </div>
          <div className="transform-demo">
            <span className="test-label">scaleX(1.5)</span>
            <div className="transform-container">
              <div className="transform-box scale-x">X</div>
            </div>
          </div>
          <div className="transform-demo">
            <span className="test-label">scaleY(1.5)</span>
            <div className="transform-container">
              <div className="transform-box scale-y">Y</div>
            </div>
          </div>
        </div>
      </section>

      {/* Rotate */}
      <section className="test-section">
        <h3 className="test-section-title">Transform: Rotate</h3>
        <div className="transform-grid">
          <div className="transform-demo">
            <span className="test-label">rotate(45deg)</span>
            <div className="transform-container">
              <div className="transform-box rotate-45">45°</div>
            </div>
          </div>
          <div className="transform-demo">
            <span className="test-label">rotate(90deg)</span>
            <div className="transform-container">
              <div className="transform-box rotate-90">90°</div>
            </div>
          </div>
          <div className="transform-demo">
            <span className="test-label">rotate(180deg)</span>
            <div className="transform-container">
              <div className="transform-box rotate-180">180°</div>
            </div>
          </div>
          <div className="transform-demo">
            <span className="test-label">rotate(-45deg)</span>
            <div className="transform-container">
              <div className="transform-box rotate-neg">-45°</div>
            </div>
          </div>
        </div>
      </section>

      {/* Skew */}
      <section className="test-section">
        <h3 className="test-section-title">Transform: Skew</h3>
        <div className="transform-grid">
          <div className="transform-demo">
            <span className="test-label">skewX(15deg)</span>
            <div className="transform-container">
              <div className="transform-box skew-x">X</div>
            </div>
          </div>
          <div className="transform-demo">
            <span className="test-label">skewY(15deg)</span>
            <div className="transform-container">
              <div className="transform-box skew-y">Y</div>
            </div>
          </div>
          <div className="transform-demo">
            <span className="test-label">skew(15deg, 10deg)</span>
            <div className="transform-container">
              <div className="transform-box skew-xy">XY</div>
            </div>
          </div>
        </div>
      </section>

      {/* Transform Origin */}
      <section className="test-section">
        <h3 className="test-section-title">Transform Origin (rotate 45deg)</h3>
        <div className="transform-grid">
          <div className="transform-demo">
            <span className="test-label">center (default)</span>
            <div className="transform-container">
              <div className="transform-box origin-center">Center</div>
            </div>
          </div>
          <div className="transform-demo">
            <span className="test-label">top left</span>
            <div className="transform-container">
              <div className="transform-box origin-top-left">TL</div>
            </div>
          </div>
          <div className="transform-demo">
            <span className="test-label">top right</span>
            <div className="transform-container">
              <div className="transform-box origin-top-right">TR</div>
            </div>
          </div>
          <div className="transform-demo">
            <span className="test-label">bottom</span>
            <div className="transform-container">
              <div className="transform-box origin-bottom">Bottom</div>
            </div>
          </div>
        </div>
      </section>

      {/* 3D Transforms */}
      <section className="test-section">
        <h3 className="test-section-title">3D Transforms</h3>
        <div className="transform-grid-3d">
          <div className="transform-demo">
            <span className="test-label">rotateX(45deg)</span>
            <div className="transform-container-3d">
              <div className="transform-box-3d rotate-x-3d">X</div>
            </div>
          </div>
          <div className="transform-demo">
            <span className="test-label">rotateY(45deg)</span>
            <div className="transform-container-3d">
              <div className="transform-box-3d rotate-y-3d">Y</div>
            </div>
          </div>
          <div className="transform-demo">
            <span className="test-label">rotateZ(45deg)</span>
            <div className="transform-container-3d">
              <div className="transform-box-3d rotate-z-3d">Z</div>
            </div>
          </div>
          <div className="transform-demo">
            <span className="test-label">perspective</span>
            <div className="transform-container-3d perspective-demo">
              <div className="transform-box-3d rotate-y-3d">Persp</div>
            </div>
          </div>
        </div>
      </section>

      {/* Combined Transforms */}
      <section className="test-section">
        <h3 className="test-section-title">Combined Transforms</h3>
        <div className="transform-grid">
          <div className="transform-demo">
            <span className="test-label">rotate + scale</span>
            <div className="transform-container">
              <div className="transform-box combined-1">R+S</div>
            </div>
          </div>
          <div className="transform-demo">
            <span className="test-label">translate + rotate</span>
            <div className="transform-container">
              <div className="transform-box combined-2">T+R</div>
            </div>
          </div>
          <div className="transform-demo">
            <span className="test-label">all combined</span>
            <div className="transform-container">
              <div className="transform-box combined-all">All</div>
            </div>
          </div>
        </div>
      </section>

      {/* Transitions */}
      <section className="test-section">
        <h3 className="test-section-title">CSS Transitions (Hover to see)</h3>
        <div className="transition-grid">
          <div className="transition-box trans-linear">Linear</div>
          <div className="transition-box trans-ease">Ease</div>
          <div className="transition-box trans-ease-in">Ease In</div>
          <div className="transition-box trans-ease-out">Ease Out</div>
          <div className="transition-box trans-ease-in-out">Ease In Out</div>
          <div className="transition-box trans-bounce">Cubic Bezier</div>
        </div>
      </section>

      {/* Transition Properties */}
      <section className="test-section">
        <h3 className="test-section-title">Transition Properties (Hover)</h3>
        <div className="transition-grid">
          <div className="transition-prop trans-color">Color</div>
          <div className="transition-prop trans-bg">Background</div>
          <div className="transition-prop trans-transform">Transform</div>
          <div className="transition-prop trans-shadow">Shadow</div>
          <div className="transition-prop trans-border">Border</div>
          <div className="transition-prop trans-all">All</div>
        </div>
      </section>

      {/* Keyframe Animations */}
      <section className="test-section">
        <h3 className="test-section-title">Keyframe Animations</h3>
        <div className="animation-grid">
          <div className="animation-demo">
            <span className="test-label">Bounce</span>
            <div className="anim-box anim-bounce">B</div>
          </div>
          <div className="animation-demo">
            <span className="test-label">Pulse</span>
            <div className="anim-box anim-pulse">P</div>
          </div>
          <div className="animation-demo">
            <span className="test-label">Spin</span>
            <div className="anim-box anim-spin">S</div>
          </div>
          <div className="animation-demo">
            <span className="test-label">Ping</span>
            <div className="anim-box anim-ping">!</div>
          </div>
          <div className="animation-demo">
            <span className="test-label">Shake</span>
            <div className="anim-box anim-shake">~</div>
          </div>
          <div className="animation-demo">
            <span className="test-label">Fade</span>
            <div className="anim-box anim-fade">F</div>
          </div>
        </div>
      </section>

      {/* Animation Properties */}
      <section className="test-section">
        <h3 className="test-section-title">Animation Properties</h3>
        <div className="anim-props-grid">
          <div className="anim-prop-demo">
            <span className="test-label">Infinite</span>
            <div className="anim-box anim-infinite">∞</div>
          </div>
          <div className="anim-prop-demo">
            <span className="test-label">Alternate</span>
            <div className="anim-box anim-alternate">↔</div>
          </div>
          <div className="anim-prop-demo">
            <span className="test-label">Reverse</span>
            <div className="anim-box anim-reverse">←</div>
          </div>
          <div className="anim-prop-demo">
            <span className="test-label">Paused (hover to play)</span>
            <div className="anim-box anim-paused">▶</div>
          </div>
          <div className="anim-prop-demo">
            <span className="test-label">Delayed (2s)</span>
            <div className="anim-box anim-delayed">⏱</div>
          </div>
          <div className="anim-prop-demo">
            <span className="test-label">Steps</span>
            <div className="anim-box anim-steps">⬛</div>
          </div>
        </div>
      </section>

      {/* Hover Animations */}
      <section className="test-section">
        <h3 className="test-section-title">Hover Animations</h3>
        <div className="hover-anim-grid">
          <div className="hover-box hover-grow">Grow</div>
          <div className="hover-box hover-shrink">Shrink</div>
          <div className="hover-box hover-rotate">Rotate</div>
          <div className="hover-box hover-tilt">Tilt</div>
          <div className="hover-box hover-float">Float</div>
          <div className="hover-box hover-glow">Glow</div>
          <div className="hover-box hover-wobble">Wobble</div>
          <div className="hover-box hover-flip">Flip</div>
        </div>
      </section>
    </div>
  )
}
