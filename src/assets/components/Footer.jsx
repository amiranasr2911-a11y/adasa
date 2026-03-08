import { Link } from "react-router-dom";
import { Twitter, Github, Linkedin, Youtube } from "lucide-react";

const Footer = () => {
  return (
    <footer className="footer-custom">
      <div className="section-container">
        <div className="footer-grid">
          <div>
            <div className="footer-brand">
              <div className="brand-icon">ع</div>
              <span>عدسة</span>
            </div>
            <p className="footer-desc">مدونة متخصصة في فن التصوير الفوتوغرافي. نشارك معكم أسرار المحترفين ونصائح عملية لتطوير مهاراتكم.</p>
            <div className="social-links">
              <a href="#" className="social-link"><Twitter style={{ width: 16, height: 16 }} /></a>
              <a href="#" className="social-link"><Github style={{ width: 16, height: 16 }} /></a>
              <a href="#" className="social-link"><Linkedin style={{ width: 16, height: 16 }} /></a>
              <a href="#" className="social-link"><Youtube style={{ width: 16, height: 16 }} /></a>
            </div>
          </div>
          <div>
            <div className="footer-section-title"><h3>استكشف</h3><div className="line" /></div>
            <nav className="footer-nav">
              <Link to="/">الرئيسية</Link>
              <Link to="/blog">المدونة</Link>
              <Link to="/about">من نحن</Link>
            </nav>
          </div>
          <div>
            <div className="footer-section-title"><h3>التصنيفات</h3><div className="line" /></div>
            <nav className="footer-nav">
              <Link to="/blog">إضاءة</Link>
              <Link to="/blog">بورتريه</Link>
              <Link to="/blog">مناظر طبيعية</Link>
              <Link to="/blog">تقنيات</Link>
              <Link to="/blog">معدات</Link>
            </nav>
          </div>
          <div>
            <div className="footer-section-title"><h3>ابقَ على اطلاع</h3><div className="line" /></div>
            <p className="footer-desc">اشترك للحصول على أحدث المقالات والتحديثات.</p>
            <input type="email" placeholder="أدخل بريدك الإلكتروني" className="footer-email-input" />
            <button className="footer-subscribe-btn">اشترك</button>
          </div>
        </div>
        <div className="footer-bottom">
          <p>© 2026 عدسة. جميع الحقوق محفوظة.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
