import './Typography.css'

export default function Typography() {
  return (
    <div className="typography-tests">
      {/* Headings */}
      <section className="test-section">
        <h3 className="test-section-title">Headings</h3>
        <div className="headings-demo">
          <h1 className="heading-h1">Heading 1 - The Quick Brown Fox</h1>
          <h2 className="heading-h2">Heading 2 - The Quick Brown Fox</h2>
          <h3 className="heading-h3">Heading 3 - The Quick Brown Fox</h3>
          <h4 className="heading-h4">Heading 4 - The Quick Brown Fox</h4>
          <h5 className="heading-h5">Heading 5 - The Quick Brown Fox</h5>
          <h6 className="heading-h6">Heading 6 - The Quick Brown Fox</h6>
        </div>
      </section>

      {/* Font Sizes */}
      <section className="test-section">
        <h3 className="test-section-title">Font Sizes</h3>
        <div className="font-size-demos">
          <span className="fs-xs">12px - Extra Small</span>
          <span className="fs-sm">14px - Small</span>
          <span className="fs-base">16px - Base</span>
          <span className="fs-lg">18px - Large</span>
          <span className="fs-xl">20px - Extra Large</span>
          <span className="fs-2xl">24px - 2XL</span>
          <span className="fs-3xl">30px - 3XL</span>
          <span className="fs-4xl">36px - 4XL</span>
        </div>
      </section>

      {/* Font Weights */}
      <section className="test-section">
        <h3 className="test-section-title">Font Weights</h3>
        <div className="font-weight-demos">
          <p className="fw-100">Weight 100 - Thin</p>
          <p className="fw-200">Weight 200 - Extra Light</p>
          <p className="fw-300">Weight 300 - Light</p>
          <p className="fw-400">Weight 400 - Normal</p>
          <p className="fw-500">Weight 500 - Medium</p>
          <p className="fw-600">Weight 600 - Semibold</p>
          <p className="fw-700">Weight 700 - Bold</p>
          <p className="fw-800">Weight 800 - Extra Bold</p>
          <p className="fw-900">Weight 900 - Black</p>
        </div>
      </section>

      {/* Font Families */}
      <section className="test-section">
        <h3 className="test-section-title">Font Families</h3>
        <div className="font-family-demos">
          <p className="ff-sans">Sans-serif: The quick brown fox jumps over the lazy dog</p>
          <p className="ff-serif">Serif: The quick brown fox jumps over the lazy dog</p>
          <p className="ff-mono">Monospace: The quick brown fox jumps over the lazy dog</p>
          <p className="ff-cursive">Cursive: The quick brown fox jumps over the lazy dog</p>
          <p className="ff-system">System UI: The quick brown fox jumps over the lazy dog</p>
        </div>
      </section>

      {/* Line Height */}
      <section className="test-section">
        <h3 className="test-section-title">Line Height</h3>
        <div className="line-height-grid">
          <div className="lh-demo">
            <span className="test-label">line-height: 1</span>
            <p className="lh-1">This paragraph has a line height of 1 (no spacing). Multiple lines will be very tight together. This makes text hard to read.</p>
          </div>
          <div className="lh-demo">
            <span className="test-label">line-height: 1.5</span>
            <p className="lh-1-5">This paragraph has a line height of 1.5 (standard). Multiple lines will have comfortable spacing. This is the default for body text.</p>
          </div>
          <div className="lh-demo">
            <span className="test-label">line-height: 2</span>
            <p className="lh-2">This paragraph has a line height of 2 (double spaced). Multiple lines will have generous spacing between them. Often used in documents.</p>
          </div>
        </div>
      </section>

      {/* Letter Spacing */}
      <section className="test-section">
        <h3 className="test-section-title">Letter Spacing</h3>
        <div className="letter-spacing-demos">
          <p className="ls-tighter">Tighter: -0.05em letter spacing</p>
          <p className="ls-tight">Tight: -0.025em letter spacing</p>
          <p className="ls-normal">Normal: 0 letter spacing</p>
          <p className="ls-wide">Wide: 0.025em letter spacing</p>
          <p className="ls-wider">Wider: 0.05em letter spacing</p>
          <p className="ls-widest">Widest: 0.1em letter spacing</p>
        </div>
      </section>

      {/* Text Alignment */}
      <section className="test-section">
        <h3 className="test-section-title">Text Alignment</h3>
        <div className="text-align-demos">
          <div className="ta-demo">
            <span className="test-label">text-align: left</span>
            <p className="ta-left">Left aligned text flows naturally from left to right.</p>
          </div>
          <div className="ta-demo">
            <span className="test-label">text-align: center</span>
            <p className="ta-center">Center aligned text is balanced on both sides.</p>
          </div>
          <div className="ta-demo">
            <span className="test-label">text-align: right</span>
            <p className="ta-right">Right aligned text flows from right to left.</p>
          </div>
          <div className="ta-demo">
            <span className="test-label">text-align: justify</span>
            <p className="ta-justify">Justified text stretches to fill the entire width of the container, creating even edges on both sides like a newspaper column.</p>
          </div>
        </div>
      </section>

      {/* Text Decoration */}
      <section className="test-section">
        <h3 className="test-section-title">Text Decoration</h3>
        <div className="text-decoration-demos">
          <span className="td-none">No decoration</span>
          <span className="td-underline">Underline</span>
          <span className="td-overline">Overline</span>
          <span className="td-line-through">Line Through</span>
          <span className="td-underline-wavy">Wavy Underline</span>
          <span className="td-underline-dotted">Dotted Underline</span>
          <span className="td-underline-dashed">Dashed Underline</span>
          <span className="td-underline-double">Double Underline</span>
        </div>
      </section>

      {/* Text Transform */}
      <section className="test-section">
        <h3 className="test-section-title">Text Transform</h3>
        <div className="text-transform-demos">
          <p className="tt-none">none - The Quick Brown Fox</p>
          <p className="tt-uppercase">uppercase - The Quick Brown Fox</p>
          <p className="tt-lowercase">lowercase - The Quick Brown Fox</p>
          <p className="tt-capitalize">capitalize - the quick brown fox</p>
        </div>
      </section>

      {/* Font Style */}
      <section className="test-section">
        <h3 className="test-section-title">Font Style</h3>
        <div className="font-style-demos">
          <p className="fst-normal">Normal - The quick brown fox</p>
          <p className="fst-italic">Italic - The quick brown fox</p>
          <p className="fst-oblique">Oblique - The quick brown fox</p>
        </div>
      </section>

      {/* Text Color */}
      <section className="test-section">
        <h3 className="test-section-title">Text Colors</h3>
        <div className="text-color-demos">
          <span className="tc-primary">Primary Color</span>
          <span className="tc-secondary">Secondary Color</span>
          <span className="tc-success">Success Color</span>
          <span className="tc-warning">Warning Color</span>
          <span className="tc-danger">Danger Color</span>
          <span className="tc-info">Info Color</span>
          <span className="tc-muted">Muted Color</span>
          <span className="tc-gradient">Gradient Text</span>
        </div>
      </section>

      {/* Inline Elements */}
      <section className="test-section">
        <h3 className="test-section-title">Inline Text Elements</h3>
        <div className="inline-demos">
          <p>
            This is <strong>strong/bold</strong> text and this is <em>emphasized/italic</em> text.
            You can also use <b>b tag</b> and <i>i tag</i>.
          </p>
          <p>
            Here is <mark>highlighted/marked</mark> text and <del>deleted</del> text.
            Also <ins>inserted</ins> text and <s>strikethrough</s> text.
          </p>
          <p>
            Subscript: H<sub>2</sub>O and Superscript: E=mc<sup>2</sup>
          </p>
          <p>
            <small>Small text</small> and <code>inline code</code> and
            <abbr title="Abbreviation">ABBR</abbr> and <kbd>Keyboard</kbd> input.
          </p>
          <p>
            <q>This is a short inline quote</q> and variable: <var>x</var> = 5
          </p>
        </div>
      </section>

      {/* Text Overflow */}
      <section className="test-section">
        <h3 className="test-section-title">Text Overflow</h3>
        <div className="text-overflow-demos">
          <div className="to-demo">
            <span className="test-label">text-overflow: ellipsis</span>
            <p className="to-ellipsis">This is a very long text that will be truncated with an ellipsis when it overflows the container boundaries.</p>
          </div>
          <div className="to-demo">
            <span className="test-label">text-overflow: clip</span>
            <p className="to-clip">This is a very long text that will be clipped without any indication when it overflows the container.</p>
          </div>
          <div className="to-demo">
            <span className="test-label">Multi-line clamp (3 lines)</span>
            <p className="to-clamp">This is a longer text that spans multiple lines. It will be clamped to show only a maximum of three lines with an ellipsis at the end. This technique uses -webkit-line-clamp which is widely supported.</p>
          </div>
        </div>
      </section>

      {/* White Space */}
      <section className="test-section">
        <h3 className="test-section-title">White Space Handling</h3>
        <div className="white-space-demos">
          <div className="ws-demo">
            <span className="test-label">white-space: normal</span>
            <p className="ws-normal">This    text     has    multiple     spaces    and
a line break that will be normalized.</p>
          </div>
          <div className="ws-demo">
            <span className="test-label">white-space: nowrap</span>
            <p className="ws-nowrap">This text will not wrap to the next line no matter how long it gets and will overflow.</p>
          </div>
          <div className="ws-demo">
            <span className="test-label">white-space: pre</span>
            <p className="ws-pre">This    text     preserves    spaces
and line breaks exactly.</p>
          </div>
          <div className="ws-demo">
            <span className="test-label">white-space: pre-wrap</span>
            <p className="ws-pre-wrap">This    text     preserves    spaces    and    wraps
when needed to fit the container.</p>
          </div>
        </div>
      </section>

      {/* Word Break */}
      <section className="test-section">
        <h3 className="test-section-title">Word Break</h3>
        <div className="word-break-demos">
          <div className="wb-demo">
            <span className="test-label">word-break: normal</span>
            <p className="wb-normal">Supercalifragilisticexpialidocious antidisestablishmentarianism</p>
          </div>
          <div className="wb-demo">
            <span className="test-label">word-break: break-all</span>
            <p className="wb-break-all">Supercalifragilisticexpialidocious antidisestablishmentarianism</p>
          </div>
          <div className="wb-demo">
            <span className="test-label">overflow-wrap: break-word</span>
            <p className="wb-break-word">Supercalifragilisticexpialidocious antidisestablishmentarianism</p>
          </div>
        </div>
      </section>
    </div>
  )
}
