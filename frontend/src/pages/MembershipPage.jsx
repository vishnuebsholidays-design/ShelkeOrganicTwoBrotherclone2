import './MembershipPage.css';
import { Link } from 'react-router-dom';
import Header from '../components/Header';
import Footer from '../components/Footer';

function MembershipPage() {
  const plans = [
    {
      id: 'silver',
      name: 'Silver',
      price: 499,
      subtitle: 'Best for first-time members',
      badge: 'Starter',
      benefits: [
        'Flat member-only offers',
        'Priority access to selected promotions',
        'Basic support benefits',
        'Special festive deal access',
        '1 year validity',
      ],
    },
    {
      id: 'gold',
      name: 'Gold',
      price: 999,
      subtitle: 'Best for regular buyers',
      badge: 'Popular',
      featured: true,
      benefits: [
        'Everything in Silver',
        'Higher discount access',
        'Extra savings on selected products',
        'Priority customer support',
        'Early access to launches and deals',
        '1 year validity',
      ],
    },
    {
      id: 'platinum',
      name: 'Platinum',
      price: 1499,
      subtitle: 'Best for premium members',
      badge: 'Premium',
      benefits: [
        'Everything in Gold',
        'Top-tier member pricing',
        'Exclusive premium collection offers',
        'Highest priority support',
        'Special renewal benefits',
        '1 year validity',
      ],
    },
  ];

  return (
    <div className="membership-page">
      <Header />

      <section className="membership-hero">
        <div className="membership-container">
          <div className="membership-hero__top">
            <div>
              <div className="membership-hero__eyebrow">Member Benefits</div>
              <h1 className="membership-hero__title">Choose Your Membership Plan</h1>
              <p className="membership-hero__subtitle">
                Unlock better prices, special offers, and premium member benefits.
              </p>
            </div>

            <Link to="/" className="membership-back-btn">
              Back Home
            </Link>
          </div>
        </div>
      </section>

      <section className="membership-plans-section">
        <div className="membership-container">
          <div className="membership-grid">
            {plans.map((plan) => (
              <div
                key={plan.id}
                className={`membership-card ${plan.featured ? 'featured' : ''}`}
              >
                <div className="membership-card__top">
                  <span className="membership-card__badge">{plan.badge}</span>
                  <h2 className="membership-card__title">{plan.name}</h2>
                  <p className="membership-card__subtitle">{plan.subtitle}</p>

                  <div className="membership-card__price-row">
                    <span className="membership-card__currency">₹</span>
                    <span className="membership-card__price">{plan.price}</span>
                    <span className="membership-card__period">/ year</span>
                  </div>
                </div>

                <div className="membership-card__benefits">
                  {plan.benefits.map((benefit) => (
                    <div key={benefit} className="membership-benefit">
                      <span className="membership-benefit__icon">✓</span>
                      <span>{benefit}</span>
                    </div>
                  ))}
                </div>

                <Link
                  to={`/membership/checkout/${plan.id}`}
                  className="membership-card__btn"
                >
                  Buy {plan.name}
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="membership-info-section">
        <div className="membership-container">
          <div className="membership-info-card">
            <h3>Why take membership?</h3>
            <p>
              Membership helps regular customers save more on repeat purchases,
              access special festive deals, enjoy better offer visibility, and
              get premium buying benefits across the year.
            </p>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}

export default MembershipPage;