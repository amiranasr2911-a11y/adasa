import { Sun, User, Mountain, Settings, Camera } from "lucide-react";

const categories = [
  { name: "إضاءة", count: 3, icon: Sun },
  { name: "بورتريه", count: 3, icon: User },
  { name: "مناظر طبيعية", count: 2, icon: Mountain },
  { name: "تقنيات", count: 5, icon: Settings },
  { name: "معدات", count: 3, icon: Camera },
];

const CategoriesSection = () => {
  return (
    <section className="section">
      <div className="section-container">
        <div className="section-header" style={{ textAlign: 'center' }}>
          <div className="section-label">التصنيفات</div>
          <h2 className="section-title">استكشف حسب الموضوع</h2>
          <p className="section-subtitle">اعثر على محتوى مصمم حسب اهتماماتك</p>
        </div>
        <div className="categories-grid">
          {categories.map((cat) => (
            <div key={cat.name} className="glass-card category-card">
              <cat.icon className="cat-icon" />
              <h3>{cat.name}</h3>
              <p>{cat.count} مقالة</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CategoriesSection;
