import { Link } from 'react-router-dom';
import { popularCategories } from '../../Data/SnapxData';
import './PopularCategories.css';

const PopularCategories = () => {
  return (
    <section className="snapx-categories-section">
      <div className="snapx-container">
        <div className="section-header-row">
          <div>
            <span className="section-subtitle">POPULAR CATEGORIES</span>
            <h2 className="section-title">
              Browse <span>Popular</span> Categories
            </h2>
          </div>
          <Link to="/categories" className="snapx-primary-btn">
            Discover All Categories
          </Link>
        </div>

        <div className="categories-grid-4">
          {popularCategories.map((cat) => (
            <div className="category-card" key={cat.id}>
              <div className="category-card-top">
                <h4>{cat.title}</h4>
                <div className="category-count">
                  <span>{cat.availableContests}</span>
                  <small>Available Contests</small>
                </div>
              </div>

              <div className="category-image-box">
                <img src={cat.image} alt={cat.title} />
                <div className="category-badges">
                  <span>{cat.badge1}</span>
                  <span>{cat.badge2}</span>
                </div>
              </div>

              <Link to="/categories" className="category-outline-btn">
                Browse {cat.title.split(' ')[0]} Contests
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PopularCategories;