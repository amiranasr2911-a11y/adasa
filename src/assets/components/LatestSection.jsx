import { Link } from "react-router-dom";
import ArticleCard from "./ArticleCard";
import { allArticles } from "../data/articles";

const LatestSection = () => {
  const latestArticles = allArticles.filter((a) => !a.featured).slice(0, 3);
  return (
    <section className="section">
      <div className="section-container">
        <div className="section-header section-header-row">
          <div>
            <div className="section-label">الأحدث</div>
            <h2 className="section-title">أحدث المقالات</h2>
            <p className="section-subtitle">محتوى جديد طازج من المطبعة</p>
          </div>
          <Link to="/blog" className="section-link">عرض جميع المقالات</Link>
        </div>
        <div className="articles-grid">
          {latestArticles.map((article) => (
            <Link key={article.slug} to={`/blog/${article.slug}`}>
              <ArticleCard {...article} description={article.excerpt} authorImage={article.author.avatar} authorName={article.author.name} />
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};

export default LatestSection;
