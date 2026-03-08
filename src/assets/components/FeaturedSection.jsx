import { Link } from "react-router-dom";
import ArticleCard from "./ArticleCard";
import { allArticles } from "../data/articles";

const FeaturedSection = () => {
  const featuredArticles = allArticles.filter((a) => a.featured);
  return (
    <section className="section">
      <div className="section-container">
        <div className="section-header section-header-row">
          <div>
            <div className="section-label">مميز</div>
            <h2 className="section-title">مقالات مختارة</h2>
            <p className="section-subtitle">محتوى منتقى لبدء رحلة تعلمك</p>
          </div>
          <Link to="/blog" className="section-link">عرض الكل</Link>
        </div>
        <div className="articles-grid">
          {featuredArticles.map((article) => (
            <Link key={article.slug} to={`/blog/${article.slug}`}>
              <ArticleCard {...article} badge="مميز" description={article.excerpt} authorImage={article.author.avatar} authorName={article.author.name} />
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturedSection;
