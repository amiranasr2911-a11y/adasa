import { useState } from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import ArticleCard from "../components/ArticleCard";
import { allArticles, categories } from "../data/articles";
import { Link } from "react-router-dom";

const ITEMS_PER_PAGE = 6;

const Blog = () => {
  const [activeCategory, setActiveCategory] = useState("الكل");
  const [currentPage, setCurrentPage] = useState(1);

  const filtered = activeCategory === "الكل" ? allArticles : allArticles.filter((a) => a.category === activeCategory);
  const totalPages = Math.ceil(filtered.length / ITEMS_PER_PAGE);
  const paginatedArticles = filtered.slice((currentPage - 1) * ITEMS_PER_PAGE, currentPage * ITEMS_PER_PAGE);

  const handleCategoryChange = (cat) => {
    setActiveCategory(cat);
    setCurrentPage(1);
  };

  return (
    <div>
      <Navbar />
      <section className="blog-header">
        <div className="section-container" style={{ textAlign: 'center' }}>
          <div style={{ marginBottom: '3rem' }}>
            <span style={{ color: 'var(--primary)', fontSize: '0.875rem', fontWeight: 500 }}>المدونة</span>
            <h1 style={{ fontSize: '2.25rem', fontWeight: 700, marginTop: '0.75rem' }}>جميع المقالات</h1>
            <p style={{ color: 'var(--muted-fg)', marginTop: '0.75rem', maxWidth: '500px', marginLeft: 'auto', marginRight: 'auto' }}>
              اكتشف مقالات متنوعة في عالم التصوير الفوتوغرافي
            </p>
          </div>
          <div className="filter-buttons">
            {categories.map((cat) => (
              <button key={cat} onClick={() => handleCategoryChange(cat)} className={`filter-btn ${activeCategory === cat ? 'active' : ''}`}>{cat}</button>
            ))}
          </div>
          {paginatedArticles.length > 0 ? (
            <>
              <div className="articles-grid">
                {paginatedArticles.map((article) => (
                  <Link key={article.slug} to={`/blog/${article.slug}`}>
                    <ArticleCard {...article} description={article.excerpt} authorImage={article.author.avatar} authorName={article.author.name} badge={article.featured ? "مميز" : undefined} />
                  </Link>
                ))}
              </div>
              {totalPages > 1 && (
                <div className="pagination">
                  {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
                    <button key={page} onClick={() => { setCurrentPage(page); window.scrollTo({ top: 0, behavior: "smooth" }); }} className={`page-btn ${currentPage === page ? 'active' : ''}`}>{page}</button>
                  ))}
                </div>
              )}
            </>
          ) : (
            <p style={{ color: 'var(--muted-fg)', padding: '5rem 0', textAlign: 'center' }}>لا توجد مقالات في هذا التصنيف حالياً</p>
          )}
        </div>
      </section>
      <Footer />
    </div>
  );
};

export default Blog;
