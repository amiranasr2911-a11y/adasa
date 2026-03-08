import { ArrowLeft, Info, Pen, Layers, Users, BookOpen } from "lucide-react";

const stats = [
  { icon: BookOpen, value: "+50", label: "مقالة" },
  { icon: Users, value: "+10ألف", label: "قارئ" },
  { icon: Layers, value: "4", label: "تصنيفات" },
  { icon: Pen, value: "6", label: "كاتب" },
];

const HeroSection = () => {
  return (
    <section className="hero-section">
      <div className="hero-bg-gradient" />
      <div className="hero-bg-glow" />
      <div className="hero-content">
        <div className="hero-badge">
          <span className="dot" />
          <span className="dot dot-faded" />
          <span>مرحباً بك في عدسة</span>
        </div>
        <h1 className="hero-title">
          اكتشف <span className="text-gradient-orange">فن</span> التصوير الفوتوغرافي
        </h1>
        <p className="hero-subtitle">انغمس في أسرار المحترفين ونصائح عملية لتطوير مهاراتك في التصوير.</p>
        <div className="hero-actions">
          <button className="btn-primary-custom btn-lg">استكشف المقالات <ArrowLeft style={{ width: 16, height: 16 }} /></button>
          <button className="btn-outline-custom btn-lg">اعرف المزيد <Info style={{ width: 16, height: 16 }} /></button>
        </div>
        <div className="stats-grid">
          {stats.map((stat) => (
            <div key={stat.label} className="stat-card">
              <stat.icon className="stat-icon" />
              <span className="stat-value">{stat.value}</span>
              <span className="stat-label">{stat.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
