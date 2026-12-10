import { Link } from 'react-router-dom';
import { previousWinners } from '../../Data/SnapxData';
import './PreviousWinners.css';

const PreviousWinners = () => {
  return (
    <section id="winners" className="snapx-winners-section">
      <div className="snapx-container">
        <div className="winners-header-center">
          <span className="section-subtitle">CLOSED PHOTO CONTESTS</span>
          <h2 className="section-title">
            Previous Contests <span>Winners</span> &amp; Special Awards
          </h2>
        </div>

        <div className="winners-grid-3">
          {previousWinners.map((item) => (
            <article className="winner-card" key={item.id}>
              <div className="winner-img-wrap">
                <img src={item.image} alt={item.title} />
              </div>

              <div className="winner-card-body">
                <h4>{item.title}</h4>
                <div className="winner-meta-row">
                  <span>
                    Winner: <strong>{item.winnerName}</strong>
                  </span>
                  <span>
                    Category: <strong>{item.category}</strong>
                  </span>
                </div>

                <div className="winner-stats-box">
                  <div>
                    <small>Award</small>
                    <strong>{item.award}</strong>
                  </div>
                  <div>
                    <small>Total Pics</small>
                    <strong>{item.totalPics}</strong>
                  </div>
                </div>

                <Link to="/contest-details" className="winner-more-btn">
                  View Contest Details
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PreviousWinners;