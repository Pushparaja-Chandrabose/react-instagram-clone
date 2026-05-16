const navItems = [
  "Home",
  "Search",
  "Explore",
  "Reels",
  "Messages",
  "Notifications",
  "Create",
  "Profile",
];

function Rightside() {
  return (
    <div className="sidebar-card">
      <div className="brand-block">
        <i className="fa-brands fa-instagram"></i>
        <div>
          <p className="brand-title">Instagram</p>
        </div>
      </div>

      <nav className="sidebar-nav" aria-label="Primary">
        {navItems.map((item, index) => (
          <button
            key={item}
            className={`sidebar-link${index === 0 ? " is-active" : ""}`}
            type="button"
          >
            <span aria-hidden="true" />
            <span>{item}</span>
          </button>
        ))}
      </nav>

      <div className="sidebar-footer">
        <button className="sidebar-link" type="button">
          <span aria-hidden="true" />
          <span>Threads</span>
        </button>
        <button className="sidebar-link" type="button">
          <span aria-hidden="true" />
          <span>More</span>
        </button>
      </div>
    </div>
  );
}

export default Rightside;
