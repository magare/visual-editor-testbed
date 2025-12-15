import './Tables.css'

export default function Tables() {
  return (
    <div className="tables-tests">
      {/* Basic Table */}
      <section className="test-section">
        <h3 className="test-section-title">Basic Table</h3>
        <table className="table table-basic">
          <thead>
            <tr>
              <th>Name</th>
              <th>Email</th>
              <th>Role</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>John Doe</td>
              <td>john@example.com</td>
              <td>Admin</td>
              <td>Active</td>
            </tr>
            <tr>
              <td>Jane Smith</td>
              <td>jane@example.com</td>
              <td>Editor</td>
              <td>Active</td>
            </tr>
            <tr>
              <td>Bob Johnson</td>
              <td>bob@example.com</td>
              <td>Viewer</td>
              <td>Inactive</td>
            </tr>
          </tbody>
        </table>
      </section>

      {/* Striped Table */}
      <section className="test-section">
        <h3 className="test-section-title">Striped Table</h3>
        <table className="table table-striped">
          <thead>
            <tr>
              <th>#</th>
              <th>Product</th>
              <th>Category</th>
              <th>Price</th>
              <th>Stock</th>
            </tr>
          </thead>
          <tbody>
            {[1, 2, 3, 4, 5].map(i => (
              <tr key={i}>
                <td>{i}</td>
                <td>Product {i}</td>
                <td>Category {String.fromCharCode(64 + i)}</td>
                <td>${(i * 19.99).toFixed(2)}</td>
                <td>{i * 10}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>

      {/* Bordered Table */}
      <section className="test-section">
        <h3 className="test-section-title">Bordered Table</h3>
        <table className="table table-bordered">
          <thead>
            <tr>
              <th>Date</th>
              <th>Description</th>
              <th>Amount</th>
              <th>Balance</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>2024-01-15</td>
              <td>Initial Deposit</td>
              <td className="text-success">+$500.00</td>
              <td>$500.00</td>
            </tr>
            <tr>
              <td>2024-01-16</td>
              <td>Purchase - Store A</td>
              <td className="text-danger">-$45.99</td>
              <td>$454.01</td>
            </tr>
            <tr>
              <td>2024-01-17</td>
              <td>Transfer In</td>
              <td className="text-success">+$200.00</td>
              <td>$654.01</td>
            </tr>
          </tbody>
        </table>
      </section>

      {/* Hoverable Table */}
      <section className="test-section">
        <h3 className="test-section-title">Hoverable Table</h3>
        <table className="table table-hover">
          <thead>
            <tr>
              <th>ID</th>
              <th>Task</th>
              <th>Assignee</th>
              <th>Priority</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>#001</td>
              <td>Design homepage</td>
              <td>Alice</td>
              <td><span className="badge badge-danger">High</span></td>
              <td><span className="badge badge-success">Done</span></td>
            </tr>
            <tr>
              <td>#002</td>
              <td>Implement API</td>
              <td>Bob</td>
              <td><span className="badge badge-warning">Medium</span></td>
              <td><span className="badge badge-info">In Progress</span></td>
            </tr>
            <tr>
              <td>#003</td>
              <td>Write tests</td>
              <td>Charlie</td>
              <td><span className="badge badge-secondary">Low</span></td>
              <td><span className="badge badge-secondary">Pending</span></td>
            </tr>
          </tbody>
        </table>
      </section>

      {/* Compact Table */}
      <section className="test-section">
        <h3 className="test-section-title">Compact Table</h3>
        <table className="table table-compact">
          <thead>
            <tr>
              <th>File</th>
              <th>Size</th>
              <th>Modified</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {['document.pdf', 'image.png', 'data.csv', 'report.xlsx', 'notes.txt'].map((file, i) => (
              <tr key={file}>
                <td>{file}</td>
                <td>{(i + 1) * 256}KB</td>
                <td>2024-01-{15 + i}</td>
                <td>
                  <button className="table-action">Edit</button>
                  <button className="table-action">Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>

      {/* Responsive Table */}
      <section className="test-section">
        <h3 className="test-section-title">Responsive Table (Scroll Horizontally)</h3>
        <div className="table-responsive">
          <table className="table table-basic">
            <thead>
              <tr>
                <th>Column 1</th>
                <th>Column 2</th>
                <th>Column 3</th>
                <th>Column 4</th>
                <th>Column 5</th>
                <th>Column 6</th>
                <th>Column 7</th>
                <th>Column 8</th>
              </tr>
            </thead>
            <tbody>
              {[1, 2, 3].map(row => (
                <tr key={row}>
                  {[1, 2, 3, 4, 5, 6, 7, 8].map(col => (
                    <td key={col}>Data {row}-{col}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Table with Fixed Header */}
      <section className="test-section">
        <h3 className="test-section-title">Fixed Header Table</h3>
        <div className="table-fixed-header">
          <table className="table table-striped">
            <thead>
              <tr>
                <th>Name</th>
                <th>Position</th>
                <th>Office</th>
                <th>Age</th>
              </tr>
            </thead>
            <tbody>
              {Array.from({ length: 10 }, (_, i) => (
                <tr key={i}>
                  <td>Person {i + 1}</td>
                  <td>Position {String.fromCharCode(65 + (i % 5))}</td>
                  <td>Office {(i % 3) + 1}</td>
                  <td>{25 + (i % 20)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Lists */}
      <section className="test-section">
        <h3 className="test-section-title">Unordered Lists</h3>
        <div className="list-demos">
          <div className="list-demo">
            <span className="test-label">Default</span>
            <ul className="list-default">
              <li>Item One</li>
              <li>Item Two</li>
              <li>Item Three
                <ul>
                  <li>Nested Item A</li>
                  <li>Nested Item B</li>
                </ul>
              </li>
              <li>Item Four</li>
            </ul>
          </div>
          <div className="list-demo">
            <span className="test-label">Unstyled</span>
            <ul className="list-unstyled">
              <li>Item One</li>
              <li>Item Two</li>
              <li>Item Three</li>
              <li>Item Four</li>
            </ul>
          </div>
          <div className="list-demo">
            <span className="test-label">Inline</span>
            <ul className="list-inline">
              <li>Home</li>
              <li>About</li>
              <li>Contact</li>
              <li>Blog</li>
            </ul>
          </div>
        </div>
      </section>

      {/* Ordered Lists */}
      <section className="test-section">
        <h3 className="test-section-title">Ordered Lists</h3>
        <div className="list-demos">
          <div className="list-demo">
            <span className="test-label">Numbers (Default)</span>
            <ol className="list-numbered">
              <li>First item</li>
              <li>Second item</li>
              <li>Third item</li>
              <li>Fourth item</li>
            </ol>
          </div>
          <div className="list-demo">
            <span className="test-label">Letters</span>
            <ol className="list-alpha">
              <li>First item</li>
              <li>Second item</li>
              <li>Third item</li>
              <li>Fourth item</li>
            </ol>
          </div>
          <div className="list-demo">
            <span className="test-label">Roman</span>
            <ol className="list-roman">
              <li>First item</li>
              <li>Second item</li>
              <li>Third item</li>
              <li>Fourth item</li>
            </ol>
          </div>
        </div>
      </section>

      {/* Description Lists */}
      <section className="test-section">
        <h3 className="test-section-title">Description Lists</h3>
        <dl className="dl-default">
          <dt>Term 1</dt>
          <dd>Description for term 1. This explains what term 1 means.</dd>
          <dt>Term 2</dt>
          <dd>Description for term 2. This is a longer description that might span multiple lines to show how text wraps in description lists.</dd>
          <dt>Term 3</dt>
          <dd>First description for term 3.</dd>
          <dd>Second description for term 3.</dd>
        </dl>
      </section>

      {/* Horizontal Description List */}
      <section className="test-section">
        <h3 className="test-section-title">Horizontal Description List</h3>
        <dl className="dl-horizontal">
          <dt>Name</dt>
          <dd>John Doe</dd>
          <dt>Email</dt>
          <dd>john@example.com</dd>
          <dt>Phone</dt>
          <dd>+1 (555) 123-4567</dd>
          <dt>Address</dt>
          <dd>123 Main Street, City, State 12345</dd>
        </dl>
      </section>

      {/* List Group */}
      <section className="test-section">
        <h3 className="test-section-title">List Groups</h3>
        <div className="list-group-demos">
          <div className="list-group">
            <div className="list-group-item">Basic Item 1</div>
            <div className="list-group-item">Basic Item 2</div>
            <div className="list-group-item">Basic Item 3</div>
            <div className="list-group-item disabled">Disabled Item</div>
          </div>
          <div className="list-group">
            <a href="#" className="list-group-item list-group-item-action active">Active Link</a>
            <a href="#" className="list-group-item list-group-item-action">Link Item 2</a>
            <a href="#" className="list-group-item list-group-item-action">Link Item 3</a>
          </div>
          <div className="list-group">
            <div className="list-group-item list-group-item-primary">Primary</div>
            <div className="list-group-item list-group-item-success">Success</div>
            <div className="list-group-item list-group-item-warning">Warning</div>
            <div className="list-group-item list-group-item-danger">Danger</div>
          </div>
        </div>
      </section>

      {/* Complex List Group */}
      <section className="test-section">
        <h3 className="test-section-title">Complex List Group</h3>
        <div className="list-group list-group-complex">
          {[1, 2, 3].map(i => (
            <div key={i} className="list-group-item list-group-item-complex">
              <div className="list-item-avatar">{String.fromCharCode(64 + i)}</div>
              <div className="list-item-content">
                <div className="list-item-header">
                  <strong>List Item Title {i}</strong>
                  <span className="list-item-time">3 days ago</span>
                </div>
                <p className="list-item-text">
                  This is the description text for list item {i}. It can contain more details.
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}
