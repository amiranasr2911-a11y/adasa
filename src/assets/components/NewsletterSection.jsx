const avatars = [
  "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=32&h=32&fit=crop&crop=face",
  "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=32&h=32&fit=crop&crop=face",
  "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=32&h=32&fit=crop&crop=face",
];

const NewsletterSection = () => {
  return (
    <section className="section">
      <div className="section-container">
        <div className="glass-card newsletter-card">
          <div className="newsletter-glow" />
          <div className="newsletter-content">
            <h2 className="newsletter-title">اشترك في نشرتنا الإخبارية</h2>
            <p className="newsletter-subtitle">احصل على نصائح التصوير الحصرية ودروس جديدة مباشرة في بريدك الإلكتروني</p>
            <div className="newsletter-form">
              <input placeholder="بريدك الإلكتروني" />
              <button className="btn-primary-custom">اشترك الآن</button>
            </div>
            <div className="newsletter-avatars">
              <div className="avatar-stack">
                {avatars.map((src, i) => (<img key={i} src={src} alt="" />))}
              </div>
              <span>انضم لـ +10,000 مصور</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default NewsletterSection;
