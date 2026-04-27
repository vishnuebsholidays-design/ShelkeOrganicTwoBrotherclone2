import './MembershipCheckoutPage.css';
import { useMemo, useState } from 'react';
import axios from 'axios';
import { Link, useNavigate, useParams } from 'react-router-dom';
import Header from '../components/Header';
import Footer from '../components/Footer';

function MembershipCheckoutPage() {
  const { planId } = useParams();
  const navigate = useNavigate();

  const plans = {
    silver: {
      id: 'silver',
      name: 'Silver',
      price: 499,
      validity: '1 Year',
      benefits: [
        'Flat member-only offers',
        'Priority access to selected promotions',
        'Special festive deal access',
      ],
    },
    gold: {
      id: 'gold',
      name: 'Gold',
      price: 999,
      validity: '1 Year',
      benefits: [
        'Higher discount access',
        'Priority customer support',
        'Early access to launches and deals',
      ],
    },
    platinum: {
      id: 'platinum',
      name: 'Platinum',
      price: 1499,
      validity: '1 Year',
      benefits: [
        'Top-tier member pricing',
        'Exclusive premium collection offers',
        'Highest priority support',
      ],
    },
  };

  const selectedPlan = plans[planId] || plans.silver;

  const customerUser = useMemo(() => {
    try {
      return JSON.parse(localStorage.getItem('customerUser') || 'null');
    } catch {
      return null;
    }
  }, []);

  const [formData, setFormData] = useState({
    fullName: customerUser?.full_name || '',
    email: customerUser?.email || '',
    phone: customerUser?.phone || '',
    city: '',
    state: '',
    paymentMethod: 'manual',
    notes: '',
  });

  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');

  const gst = 0;
  const total = selectedPlan.price + gst;

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      setSubmitting(true);
      setError('');

      const payload = {
        customer_id: customerUser?.id || null,
        plan_id: selectedPlan.id,
        plan_name: selectedPlan.name,
        amount: selectedPlan.price,
        total,
        validity: selectedPlan.validity,
        customer_name: formData.fullName,
        customer_email: formData.email,
        customer_phone: formData.phone,
        city: formData.city,
        state: formData.state,
        payment_method: formData.paymentMethod,
        notes: formData.notes,
      };

      await axios.post('http://localhost:5000/memberships', payload);

      navigate('/membership/success');
    } catch (err) {
      console.error('Membership submit error:', err);

      setError(
        err.response?.data?.message ||
          'Failed to submit membership request. Please check backend server and MySQL table.'
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="membership-checkout-page">
      <Header />

      <section className="membership-checkout-hero">
        <div className="membership-checkout-container">
          <div className="membership-checkout-hero__top">
            <div>
              <div className="membership-checkout-hero__eyebrow">
                Membership Purchase
              </div>
              <h1 className="membership-checkout-hero__title">
                Complete Membership Purchase
              </h1>
              <p className="membership-checkout-hero__subtitle">
                Fill customer details and submit your membership request.
              </p>
            </div>

            <Link to="/membership" className="membership-checkout-back-btn">
              Back To Plans
            </Link>
          </div>
        </div>
      </section>

      <section className="membership-checkout-main">
        <div className="membership-checkout-container">
          <form className="membership-checkout-layout" onSubmit={handleSubmit}>
            <div className="membership-checkout-left">
              <div className="membership-checkout-card">
                <h2 className="membership-checkout-card__title">
                  Customer Details
                </h2>

                {error && <div className="membership-error-box">{error}</div>}

                <div className="membership-form-grid">
                  <div className="membership-field">
                    <label>Full Name</label>
                    <input
                      name="fullName"
                      value={formData.fullName}
                      onChange={handleChange}
                      required
                    />
                  </div>

                  <div className="membership-field">
                    <label>Phone Number</label>
                    <input
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      required
                    />
                  </div>

                  <div className="membership-field membership-field--full">
                    <label>Email Address</label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                    />
                  </div>

                  <div className="membership-field">
                    <label>City</label>
                    <input
                      name="city"
                      value={formData.city}
                      onChange={handleChange}
                      required
                    />
                  </div>

                  <div className="membership-field">
                    <label>State</label>
                    <input
                      name="state"
                      value={formData.state}
                      onChange={handleChange}
                      required
                    />
                  </div>

                  <div className="membership-field membership-field--full">
                    <label>Notes</label>
                    <textarea
                      name="notes"
                      rows="3"
                      value={formData.notes}
                      onChange={handleChange}
                      placeholder="Optional"
                    />
                  </div>
                </div>
              </div>

              <div className="membership-checkout-card">
                <h2 className="membership-checkout-card__title">
                  Payment Method
                </h2>

                <div className="membership-payment-options">
                  <label className="membership-payment-option">
                    <input
                      type="radio"
                      name="paymentMethod"
                      value="manual"
                      checked={formData.paymentMethod === 'manual'}
                      onChange={handleChange}
                    />
                    <div>
                      <strong>Cash / Manual Payment</strong>
                      <p>Admin will verify payment and activate membership.</p>
                    </div>
                  </label>

                  <label className="membership-payment-option">
                    <input
                      type="radio"
                      name="paymentMethod"
                      value="online"
                      checked={formData.paymentMethod === 'online'}
                      onChange={handleChange}
                    />
                    <div>
                      <strong>Online Payment</strong>
                      <p>UPI / payment gateway integration can be added later.</p>
                    </div>
                  </label>
                </div>
              </div>
            </div>

            <div className="membership-summary-card">
              <div className="membership-summary-badge">
                {selectedPlan.name}
              </div>

              <h2>{selectedPlan.name} Membership</h2>

              <p className="membership-summary-subtitle">
                Validity: {selectedPlan.validity}
              </p>

              <div className="membership-summary-price">
                ₹{selectedPlan.price}
              </div>

              <div className="membership-summary-benefits">
                {selectedPlan.benefits.map((benefit) => (
                  <div key={benefit} className="membership-summary-benefit">
                    ✓ {benefit}
                  </div>
                ))}
              </div>

              <div className="membership-summary-divider" />

              <div className="membership-summary-row">
                <span>Plan Amount</span>
                <span>₹{selectedPlan.price}</span>
              </div>

              <div className="membership-summary-row">
                <span>GST / Charges</span>
                <span>₹{gst}</span>
              </div>

              <div className="membership-summary-row total">
                <span>Total</span>
                <span>₹{total}</span>
              </div>

              <button
                type="submit"
                className="membership-place-btn"
                disabled={submitting}
              >
                {submitting ? 'Submitting...' : 'Submit Membership Request'}
              </button>

              <p className="membership-summary-note">
                Request will be saved in backend and admin can activate it after
                confirmation.
              </p>
            </div>
          </form>
        </div>
      </section>

      <Footer />
    </div>
  );
}

export default MembershipCheckoutPage;