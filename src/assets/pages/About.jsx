import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { Camera, Target, Heart, Users, Twitter, Github, Linkedin, Mail, BookOpen, Pen, Newspaper, UsersRound } from "lucide-react";
import { Link } from "react-router-dom";

const team = [
  { name: "سالم أحمد", role: "مؤسس ورئيس التحرير", image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&h=300&fit=crop&crop=face", social: { twitter: "#", github: "#", linkedin: "#" } },
  { name: "محمد علي", role: "مصور بورتريه", image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=300&h=300&fit=crop&crop=face", social: { twitter: "#", github: "#", linkedin: "#" } },
  { name: "إبراهيم حسن", role: "مصور مناظر طبيعية", image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=300&h=300&fit=crop&crop=face", social: { twitter: "#", github: "#", linkedin: "#" } },
  { name: "داود خالد", role: "مدرب تصوير", image: "https://images.unsplash.com/photo-1560250097-0b93528c311a?w=300&h=300&fit=crop&crop=face", social: { twitter: "#", github: "#", linkedin: "#" } },
  { name: "ليث محمود", role: "فنان بصري", image: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=300&h=300&fit=crop&crop=face", social: { twitter: "#", github: "#", linkedin: "#" } },
  { name: "جمال عبدالله", role: "مصور ومراجع تقني", image: "https://images.unsplash.com/photo-1463453091185-61582044d556?w=300&h=300&fit=crop&crop=face", social: { twitter: "#", github: "#", linkedin: "#" } },
];

const values = [
  { icon: Target, title: "الجودة أولاً", description: "محتوى مدروس ومكتوب بخبرة" },
  { icon: Camera, title: "تركيز عملي", description: "أمثلة واقعية يمكنك تطبيقها اليوم" },
  { icon: Users, title: "المجتمع", description: "تعلم مع آلاف المصورين" },
  { icon: Heart, title: "دائماً محدث", description: "أحدث الاتجاهات وأفضل الممارسات" },
];

const socialIcons = [
  { key: "twitter", icon: Twitter, label: "X" },
  { key: "github", icon: Github, label: "GitHub" },
  { key: "linkedin", icon: Linkedin, label: "LinkedIn" },
];

const About = () => {
  return (
    <div>
      <Navbar />

      <section className="about-hero">
        <div className="section-container">
          <div className="about-badge">
            <span className="dot" /><span className="dot" /><span>من نحن</span>
          </div>
          <h1 className="about-title">مهمتنا هي <span className="text-gradient-orange">الإعلام والإلهام</span></h1>
          <p className="about-desc">مدونة متخصصة في فن التصوير الفوتوغرافي، نشاركم معكم أسرار المحترفين ونصائح عملية لتطوير مهاراتكم. نحن شغوفون بمشاركة المعرفة ومساعدة المصورين على تنمية مهاراتهم من خلال محتوى عالي الجودة.</p>
          <div className="about-stats">
            <div className="glass-card about-stat-card"><UsersRound /><p className="stat-number text-gradient-orange">+2مليون</p><p className="stat-label">قارئ شهرياً</p></div>
            <div className="glass-card about-stat-card"><Newspaper /><p className="stat-number text-gradient-orange">+500</p><p className="stat-label">مقالة منشورة</p></div>
            <div className="glass-card about-stat-card"><Pen /><p className="stat-number text-gradient-orange">+50</p><p className="stat-label">كاتب خبير</p></div>
            <div className="glass-card about-stat-card"><BookOpen /><p className="stat-number text-gradient-orange">+15</p><p className="stat-label">تصنيف</p></div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="section-container">
          <div className="values-header">
            <div className="values-title-row">
              <span className="bar" />
              <h2 style={{ fontSize: '1.875rem', fontWeight: 700 }}>قيمنا</h2>
              <span className="bar" />
            </div>
            <p style={{ color: 'var(--muted-fg)', fontSize: '1.125rem' }}>المبادئ التي توجه كل ما نقوم بإنشائه</p>
          </div>
          <div className="values-grid">
            {values.map((val) => (
              <div key={val.title} className="glass-card value-card">
                <val.icon />
                <h3>{val.title}</h3>
                <p>{val.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="section-container">
          <div className="team-header">
            <div className="about-badge">
              <span className="dot" /><span>فريقنا</span>
            </div>
            <h2 style={{ fontSize: '1.875rem', fontWeight: 700, marginBottom: '0.75rem' }}>تعرف على كتابنا</h2>
            <p style={{ color: 'var(--muted-fg)', fontSize: '1.125rem', maxWidth: '600px', margin: '0 auto' }}>فريقنا من المصورين والكتاب ذوي الخبرة شغوفون بمشاركة معرفتهم مع المجتمع.</p>
          </div>
          <div className="team-grid">
            {team.map((member) => (
              <div key={member.name} className="glass-card team-card">
                <div className="member-image">
                  <img src={member.image} alt={member.name} />
                  <span className="verify-badge">
                    <svg fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}><path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" /></svg>
                  </span>
                </div>
                <h3>{member.name}</h3>
                <p className="member-role">{member.role}</p>
                <div className="member-socials">
                  {socialIcons.map((s) => (
                    <a key={s.key} href={member.social[s.key]} target="_blank" rel="noopener noreferrer" aria-label={s.label} className="social-link">
                      <s.icon style={{ width: 20, height: 20 }} />
                    </a>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section style={{ padding: 0 }}>
        <div className="cta-section">
          <div className="cta-inner">
            <h2>لديك أسئلة؟ دعنا نتحدث!</h2>
            <p>نحب أن نسمع منك. سواء كان لديك سؤال حول محتوانا، أو تريد المساهمة، أو تريد فقط إلقاء التحية، لا تتردد في التواصل.</p>
            <div className="cta-actions">
              <a href="mailto:hello@adasah.com" className="cta-btn-dark"><Mail style={{ width: 20, height: 20 }} />تواصل معنا</a>
              <Link to="/blog" className="cta-btn-outline-white">تصفح المقالات</Link>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default About;
