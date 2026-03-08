import { Search } from "lucide-react";
import { Link, useLocation } from "react-router-dom";

const Navbar = () => {
  const location = useLocation();
  const currentPath = location.pathname;

  const navLinks = [
    { label: "الرئيسية", path: "/" },
    { label: "المدونة", path: "/blog" },
    { label: "من نحن", path: "/about" },
  ];

  return (
    <nav className="navbar-custom">
      <div className="nav-inner">
        <Link to="/" className="brand">
          <div className="brand-icon">ع</div>
          <div className="brand-text" style={{ textAlign: 'right' }}>
            <h1>عدسة</h1>
            <p>عالم التصوير الفوتوغرافي</p>
          </div>
        </Link>

        <div className="nav-links">
          {navLinks.map((link) => (
            <Link key={link.path} to={link.path}>
              <button className={`nav-link-btn ${currentPath === link.path ? 'active' : ''}`}>
                {link.label}
              </button>
            </Link>
          ))}
        </div>

        <div className="nav-actions">
          <button className="btn-ghost"><Search style={{ width: 20, height: 20 }} /></button>
          <Link to="/blog"><button className="btn-primary-custom">ابدأ القراءة</button></Link>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
