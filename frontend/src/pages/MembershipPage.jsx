import './MembershipPage.css';
import { Link } from 'react-router-dom';
import Header from '../components/Header';
import Footer from '../components/Footer';

const plans = [
  {
    id: 'silver',
    name: 'Silver',
    price: 499,
    oldPrice: 699,
    duration: 'Every 12 Months',
    badge: 'Starter',
    discount: '5% OFF',
    text: 'For first-time members who want simple savings on regular orders.',
    benefits: ['5% member discount', 'Early festive offers', 'Selected deal access', '1 year validity'],
  },
  {
    id: 'gold',
    name: 'Gold',
    price: 999,
    oldPrice: 1299,
    duration: 'Every 12 Months',
    badge: 'Most Popular',
    discount: '10% OFF',
    featured: true,
    text: 'Perfect for regular buyers who want stronger savings across the year.',
    benefits: ['10% member discount', 'Priority offer access', 'New launch alerts', 'Priority support', '1 year validity'],
  },
  {
    id: 'platinum',
    name: 'Platinum',
    price: 1499,
    oldPrice: 1899,
    duration: 'Every 12 Months',
    badge: 'Premium',
    discount: '12% OFF',
    text: 'Best for premium customers who want maximum member benefits.',
    benefits: ['12% member discount', 'Highest priority support', 'Exclusive premium offers', 'Special renewal benefits', '1 year validity'],
  },
];

const perks = [
  { title: 'Everyday Savings', text: 'Member discount applies automatically on eligible orders.' },
  { title: 'Early Access', text: 'Get early access to launches, festive deals and selected offers.' },
  { title: 'Exclusive Offers', text: 'Unlock member-only prices, surprise deals and renewal benefits.' },
];

const steps = [
  { title: 'Choose Your Plan', text: 'Select Silver, Gold or Platinum as per your buying requirement.' },
  { title: 'Complete Checkout', text: 'Submit your membership request and payment details securely.' },
  { title: 'Start Saving', text: 'Once activated, your discount reflects automatically at checkout.' },
];

function MembershipPage() {
  return (
    <div className="membership-page">
      <Header />

      <section className="membership-hero">
        <div className="membership-container membership-hero-grid">
          <div className="membership-hero-content">
            <div className="membership-kicker">Shelke Organic Farms Membership</div>
            <h1>Join The Collective & Start Saving Every Time</h1>
            <p>
              Become a Shelke Organic member and enjoy year-round savings, early access
              to offers, premium support and exclusive member benefits.
            </p>

            <div className="membership-hero-actions">
              <a href="#membership-plans" className="membership-primary-btn">View Plans</a>
              <Link to="/shop" className="membership-outline-btn">Shop Products</Link>
            </div>
          </div>

          <div className="membership-hero-card">
            <span>Maximum Benefit</span>
            <strong>Up to 12% OFF</strong>
            <p>Everyday member savings on eligible orders</p>
          </div>
        </div>
      </section>

      <section className="membership-perks-section">
        <div className="membership-container">
          <div className="membership-section-head">
            <h2>So Many Perks Await</h2>
            <p>Simple benefits designed for regular organic food buyers.</p>
          </div>

          <div className="membership-perks-grid">
            {perks.map((perk) => (
              <div className="membership-perk-card" key={perk.title}>
                <div className="membership-perk-icon">✓</div>
                <h3>{perk.title}</h3>
                <p>{perk.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="membership-plans-section" id="membership-plans">
        <div className="membership-container">
          <div className="membership-section-head">
            <h2>Select & Save</h2>
            <p>Choose the plan that matches your purchase frequency.</p>
          </div>

          <div className="membership-grid">
            {plans.map((plan) => (
              <div key={plan.id} className={`membership-card ${plan.featured ? 'featured' : ''}`}>
                <div className="membership-card-badge">{plan.badge}</div>
                <h3>{plan.name}</h3>
                <div className="membership-discount-pill">{plan.discount}</div>

                <div className="membership-price-row">
                  <span className="membership-price">₹{plan.price}</span>
                  <span className="membership-old-price">₹{plan.oldPrice}</span>
                </div>

                <p className="membership-duration">{plan.duration}</p>
                <p className="membership-plan-text">{plan.text}</p>

                <div className="membership-benefits-list">
                  {plan.benefits.map((benefit) => (
                    <div className="membership-benefit" key={benefit}>
                      <span>✓</span>
                      <p>{benefit}</p>
                    </div>
                  ))}
                </div>

                <Link to={`/membership/checkout/${plan.id}`} className="membership-buy-btn">
                  Buy Now
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="membership-compare-section">
        <div className="membership-container">
          <div className="membership-compare-card">
            <div>
              <h2>Non-member Perks</h2>
              <ul>
                <li>Pays normal product price</li>
                <li>Waits for regular sale offers</li>
                <li>Gets standard customer support</li>
              </ul>
            </div>

            <div className="membership-vs">VS</div>

            <div>
              <h2>Member Perks</h2>
              <ul>
                <li>Saves on eligible orders every time</li>
                <li>Gets early offer access</li>
                <li>Unlocks exclusive deals and premium support</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="membership-how-section">
        <div className="membership-container">
          <div className="membership-section-head">
            <h2>How To Join?</h2>
            <p>Start your membership in three simple steps.</p>
          </div>

          <div className="membership-steps-grid">
            {steps.map((step, index) => (
              <div className="membership-step-card" key={step.title}>
                <span>{index + 1}</span>
                <h3>{step.title}</h3>
                <p>{step.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="membership-faq-section">
        <div className="membership-container">
          <div className="membership-faq-card">
            <h2>Got Doubts? FAQs</h2>
            <details open>
              <summary>How is my membership discount applied?</summary>
              <p>After admin activates your plan, the discount is applied automatically during checkout.</p>
            </details>
            <details>
              <summary>Can I upgrade my plan later?</summary>
              <p>Yes, you can contact admin support or purchase a higher membership plan.</p>
            </details>
            <details>
              <summary>Is membership refundable?</summary>
              <p>Membership fee is generally non-refundable after activation.</p>
            </details>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}

export default MembershipPage;
