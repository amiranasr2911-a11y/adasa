import { useParams, Link } from "react-router-dom";
import { useMemo } from "react";
import { Home, Calendar, Clock, Camera, Tag, Share2, Link as LinkIcon, Mail, List, ArrowLeft, Twitter, Linkedin, Images } from "lucide-react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import ArticleCard from "../components/ArticleCard";
import { allArticles } from "../data/articles";

const BlogPost = () => {
  const { id } = useParams();
  const article = allArticles.find((a) => a.slug === id);

  const headings = useMemo(() => {
    if (!article) return [];
    const matches = article.content.match(/## .+/g);
    return matches ? matches.map((h) => h.replace("## ", "")) : [];
  }, [article]);

  const relatedArticles = useMemo(() => {
    if (!article) return [];
    return allArticles.filter((a) => a.category === article.category && a.slug !== article.slug).slice(0, 3);
  }, [article]);

  if (!article) {
    return (
      <div>
        <Navbar />
        <div className="not-found">
          <div>
            <h1>المقال غير موجود</h1>
            <Link to="/blog" style={{ color: 'var(--primary)' }}>العودة إلى المدونة</Link>
          </div>
        </div>
        <Footer />
      </div>
    );
  }

  const handleCopyLink = () => { navigator.clipboard.writeText(window.location.href); };
  const shareUrl = encodeURIComponent(window.location.href);
  const shareTitle = encodeURIComponent(article.title);
  const dateObj = new Date(article.date);
  const dateDisplay = `${dateObj.getDate()} ${dateObj.toLocaleDateString("ar-EG", { month: "long" })}`;

  return (
    <div>
      <Navbar />

      <section className="post-hero">
        <img className="hero-bg" src={article.image} alt={article.title} />
        <div className="hero-overlay" />
        <div className="hero-inner">
          <div className="breadcrumb-custom">
            <div className="breadcrumb-inner">
              <Link to="/"><Home style={{ width: 16, height: 16 }} /></Link>
              <span style={{ color: 'var(--muted-fg)' }}>&lt;</span>
              <Link to="/blog">المدونة</Link>
              <span style={{ color: 'var(--muted-fg)' }}>&lt;</span>
              <span style={{ color: 'var(--primary)' }}>{article.category}</span>
            </div>
          </div>
          <div style={{ maxWidth: '900px', marginRight: 'auto', textAlign: 'right' }}>
            <div className="post-meta-row">
              <span className="post-category-badge">{article.category}</span>
              <div className="post-meta-item"><Calendar style={{ width: 16, height: 16 }} /><span>{dateDisplay}</span></div>
              <div className="post-meta-item"><Clock style={{ width: 16, height: 16 }} /><span>{article.readTime}</span></div>
            </div>
            <h1 className="post-title">{article.title}</h1>
            <div className="post-author-card">
              <img src={article.author.avatar} alt={article.author.name} />
              <div>
                <p className="author-name">{article.author.name}</p>
                <p className="author-role">{article.author.role}</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="section-container">
          <div className="post-content-layout">
            <aside className="post-sidebar">
              <div className="sticky-wrapper">
                <div className="glass-card sidebar-card">
                  <div className="sidebar-card-header">
                    <div className="sidebar-icon-box"><List style={{ width: 20, height: 20 }} /></div>
                    <h3 style={{ fontWeight: 700, fontSize: '1.125rem' }}>محتويات المقال</h3>
                  </div>
                  <nav>
                    {headings.map((heading, i) => (
                      <a key={i} href={`#heading-${i}`} className="toc-link">
                        <span className="toc-number">{i + 1}</span>
                        {heading}
                      </a>
                    ))}
                  </nav>
                </div>

                <div className="mini-stats-grid">
                  <div className="glass-card mini-stat">
                    <Clock style={{ width: 24, height: 24 }} />
                    <p className="mini-stat-value">{article.readTime.replace(" للقراءة", "")}</p>
                    <p className="mini-stat-label">وقت القراءة</p>
                  </div>
                  <div className="glass-card mini-stat">
                    <Calendar style={{ width: 24, height: 24 }} />
                    <p className="mini-stat-value">{dateDisplay}</p>
                    <p className="mini-stat-label">تاريخ النشر</p>
                  </div>
                </div>

                <div className="glass-card sidebar-cta">
                  <div className="cta-icon"><Mail style={{ width: 24, height: 24, color: 'var(--primary)' }} /></div>
                  <h4>لا تفوّت جديدنا</h4>
                  <p>اشترك للحصول على أحدث المقالات</p>
                  <Link to="/blog" className="cta-btn">تصفح المزيد</Link>
                </div>
              </div>
            </aside>

            <div className="post-main">
              <div className="glass-card post-excerpt-box">
                <p>"{article.excerpt}"</p>
              </div>

              <div className="post-body">
                {article.content.split("\n\n").map((paragraph, i) => {
                  if (paragraph.startsWith("## ")) {
                    const headingText = paragraph.replace("## ", "");
                    const headingIndex = headings.indexOf(headingText);
                    return <h2 key={i} id={`heading-${headingIndex}`}><Camera />{headingText}</h2>;
                  }
                  if (paragraph.includes("\n- ")) {
                    const items = paragraph.split("\n- ").filter(Boolean);
                    return <ul key={i}>{items.map((item, j) => <li key={j}>{item.replace("- ", "")}</li>)}</ul>;
                  }
                  return <p key={i}>{paragraph}</p>;
                })}
              </div>

              {article.tags && article.tags.length > 0 && (
                <div className="glass-card tags-section">
                  <div className="sidebar-card-header">
                    <div className="sidebar-icon-box"><Tag style={{ width: 20, height: 20 }} /></div>
                    <h3 style={{ fontWeight: 700, fontSize: '1.125rem' }}>الوسوم</h3>
                  </div>
                  <div className="tags-list">
                    {article.tags.map((tag) => <span key={tag} className="tag-chip">#{tag}</span>)}
                  </div>
                </div>
              )}

              <div className="glass-card share-section">
                <div className="sidebar-card-header">
                  <div className="sidebar-icon-box"><Share2 style={{ width: 20, height: 20 }} /></div>
                  <h3 style={{ fontWeight: 700, fontSize: '1.125rem' }}>شارك المقال</h3>
                </div>
                <div className="share-buttons">
                  <a href={`https://twitter.com/intent/tweet?url=${shareUrl}&text=${shareTitle}`} target="_blank" rel="noopener noreferrer" className="share-btn"><Twitter style={{ width: 20, height: 20 }} /></a>
                  <a href={`https://www.linkedin.com/sharing/share-offsite/?url=${shareUrl}`} target="_blank" rel="noopener noreferrer" className="share-btn"><Linkedin style={{ width: 20, height: 20 }} /></a>
                  <a href={`https://wa.me/?text=${shareTitle}%20${shareUrl}`} target="_blank" rel="noopener noreferrer" className="share-btn"><Share2 style={{ width: 20, height: 20 }} /></a>
                  <button onClick={handleCopyLink} className="share-btn"><LinkIcon style={{ width: 20, height: 20 }} /></button>
                </div>
              </div>

              <div className="glass-card author-bio-section">
                <p style={{ color: 'var(--primary)', fontSize: '0.875rem', fontWeight: 500, marginBottom: '0.75rem' }}>كاتب المقال</p>
                <div className="bio-header">
                  <img src={article.author.avatar} alt={article.author.name} />
                  <div>
                    <h4 style={{ fontWeight: 700, fontSize: '1.125rem' }}>{article.author.name}</h4>
                    <p style={{ fontSize: '0.875rem', color: 'var(--muted-fg)' }}>{article.author.role}</p>
                  </div>
                </div>
                <p style={{ color: 'var(--muted-fg)', lineHeight: 1.7 }}>مصور محترف شغوف بمشاركة المعرفة والخبرات في عالم التصوير الفوتوغرافي.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {relatedArticles.length > 0 && (
        <section className="related-section">
          <div className="section-container">
            <div className="related-header">
              <div className="related-info">
                <div className="related-icon"><Images style={{ width: 24, height: 24 }} /></div>
                <div>
                  <h2 style={{ fontSize: '1.5rem', fontWeight: 700 }}>مقالات قد تعجبك</h2>
                  <p style={{ color: 'var(--muted-fg)', fontSize: '0.875rem' }}>استكشف المزيد من المحتوى المميز</p>
                </div>
              </div>
              <Link to="/blog" className="view-all"><ArrowLeft style={{ width: 16, height: 16 }} />عرض الكل</Link>
            </div>
            <div className="articles-grid">
              {relatedArticles.map((a) => (
                <Link key={a.slug} to={`/blog/${a.slug}`}>
                  <ArticleCard {...a} description={a.excerpt} authorImage={a.author.avatar} authorName={a.author.name} badge={a.category} />
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}
      <Footer />
    </div>
  );
};

export default BlogPost;
