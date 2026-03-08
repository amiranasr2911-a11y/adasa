const ArticleCard = ({ image, badge, category, readTime, title, excerpt, description, author, authorImage, authorName, date }) => {
  const displayDescription = excerpt || description || "";
  const displayAuthorImage = author?.avatar || authorImage || "";
  const displayAuthorName = author?.name || authorName || "";

  return (
    <div className="article-card">
      <div className="card-image">
        <img src={image} alt={title} />
        {badge && <span className="card-badge">{badge}</span>}
      </div>
      <div className="card-body">
        <div className="card-meta">
          <span className="card-category">{category}</span>
          <span>{readTime}</span>
        </div>
        <h3 className="card-title">{title}</h3>
        <p className="card-excerpt">{displayDescription}</p>
        <div className="card-author">
          <img src={displayAuthorImage} alt={displayAuthorName} />
          <div>
            <div className="author-name">{displayAuthorName}</div>
            <div className="author-date">{date}</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ArticleCard;
