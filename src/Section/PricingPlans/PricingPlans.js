import { Link } from 'react-router-dom';
import { pricingPlans } from '../../Data/SnapxData';
import './PricingPlans.css';

const PricingPlans = () => {
  return (
    <section className="snapx-pricing-section">
      <div className="snapx-container">
        <div className="pricing-header-center">
          <span className="section-subtitle">PRICING PLANS</span>
          <h2 className="section-title">
            Find a <span>Plan</span> To Be Part Of <span>SnapX</span> Contest
          </h2>
        </div>

        <div className="pricing-grid-3">
          {pricingPlans.map((plan) => (
            <div
              className={`pricing-card ${plan.featured ? 'featured' : ''}`}
              key={plan.id}
            >
              <div className="pricing-img-box">
                <img src={plan.image} alt={plan.title} />
              </div>

              <h4>{plan.title}</h4>

              <div className="pricing-amount">
                <span>{plan.price}</span>
                <small>{plan.period}</small>
              </div>

              <ul className="pricing-features-list">
                {plan.features.map((feat, index) => (
                  <li key={index}>{feat}</li>
                ))}
              </ul>

              <Link to="/users" className="pricing-select-btn">
                Choose {plan.title}
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PricingPlans;