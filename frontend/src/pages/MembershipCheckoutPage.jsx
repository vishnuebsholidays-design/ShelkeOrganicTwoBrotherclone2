import './MembershipCheckoutPage.css';
import { useCallback, useEffect, useMemo, useState } from 'react';
import axios from 'axios';
import { Link, useNavigate, useParams } from 'react-router-dom';
import Header from '../components/Header';
import Footer from '../components/Footer';

const API = 'http://localhost:5000';

/**
 * MembershipCheckoutPage
 *
 * Functionality:
 * - Shows selected membership plan summary.
 * - Auto-fills customer details from localStorage customerUser.
 * - Fetches current location automatically once, if address is blank.
 * - Provides "Use Current Location" button same as product CheckoutPage.
 * - Supports Razorpay Online Payment only.
 * - Activates membership automatically after successful payment verification.
 *
 * Why used:
 * - Membership checkout experience becomes same standard as normal checkout page.
 * - Customer does not need to manually type address if browser location is allowed.
 * - Online payment can verify payment before saving membership request.
 */
function MembershipCheckoutPage() {
  const { planId } = useParams();
  const navigate = useNavigate();

  /**
   * Static membership plan configuration.
   *
   * Why used:
   * - Plan details are controlled in one place.
   * - URL planId decides which plan customer is purchasing.
   */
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

  /**
   * Logged-in customer data.
   *
   * Why used:
   * - Auto-fills name, email and phone in membership checkout.
   */
  const customerUser = useMemo(() => {
    try {
      return JSON.parse(localStorage.getItem('customerUser') || 'null');
    } catch {
      return null;
    }
  }, []);

  const [formData, setFormData] = useState({
    fullName: customerUser?.full_name || customerUser?.name || '',
    email: customerUser?.email || '',
    phone: customerUser?.phone || customerUser?.mobile || '',
    address: '',
    city: '',
    state: '',
    pincode: '',
    paymentMethod: 'online',
    notes: '',
  });

  const [locationLoading, setLocationLoading] = useState(false);
  const [autoLocationTried, setAutoLocationTried] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [locationMessage, setLocationMessage] = useState('');
  const [showSuccessPopup, setShowSuccessPopup] = useState(false);
  const [activatedMembership, setActivatedMembership] = useState(null);

  const gst = 0;
  const total = selectedPlan.price + gst;

  /**
   * Common input handler.
   */
  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  /**
   * Loads Razorpay checkout script.
   *
   * Why used:
   * - Online payment requires Razorpay script before opening payment popup.
   */
  const loadRazorpayScript = () =>
    new Promise((resolve) => {
      if (window.Razorpay) return resolve(true);

      const script = document.createElement('script');
      script.src = 'https://checkout.razorpay.com/v1/checkout.js';
      script.onload = () => resolve(true);
      script.onerror = () => resolve(false);
      document.body.appendChild(script);
    });

  /**
   * Validates required customer fields.
   *
   * Why used:
   * - Prevents incomplete membership request.
   */
  const validateForm = () => {
    if (
      !formData.fullName ||
      !formData.phone ||
      !formData.email ||
      !formData.address ||
      !formData.city ||
      !formData.state ||
      !formData.pincode
    ) {
      setError('Please fill all required customer and address details.');
      return false;
    }

    return true;
  };

  /**
   * Fetches current GPS location and converts it into address.
   *
   * Why used:
   * - Same flow as product checkout page.
   * - Fills address, city, state and pincode automatically.
   */
  const fetchCurrentLocation = useCallback(
    (silent = false) => {
      setError('');
      setLocationMessage('');

      if (!navigator.geolocation) {
        if (!silent) setError('Location is not supported in this browser.');
        return;
      }

      setLocationLoading(true);

      navigator.geolocation.getCurrentPosition(
        async (position) => {
          try {
            const { latitude, longitude } = position.coords;

            const res = await axios.get(`${API}/location/reverse-geocode`, {
              params: { lat: latitude, lon: longitude },
            });

            setFormData((prev) => ({
              ...prev,
              address: res.data.addressLine || res.data.fullAddress || prev.address,
              city: res.data.city || prev.city,
              state: res.data.state || prev.state,
              pincode: res.data.pincode || prev.pincode,
            }));

            setLocationMessage('Location fetched successfully.');
          } catch (err) {
            console.error('Location fetch error:', err);
            if (!silent) {
              setError('Failed to fetch location address. Please enter address manually.');
            }
          } finally {
            setLocationLoading(false);
          }
        },
        () => {
          setLocationLoading(false);
          if (!silent) {
            setError('Location permission denied. Please allow location or enter address manually.');
          }
        },
        { enableHighAccuracy: true, timeout: 15000, maximumAge: 0 }
      );
    },
    []
  );

  /**
   * Auto-location fetch on page open.
   *
   * Why used:
   * - User requested location should fetch automatically.
   * - Runs only once and only when address fields are blank.
   */
  useEffect(() => {
    if (autoLocationTried) return;

    const hasAddress = formData.address || formData.city || formData.state || formData.pincode;

    if (!hasAddress) {
      setAutoLocationTried(true);
      fetchCurrentLocation(true);
    }
  }, [autoLocationTried, fetchCurrentLocation, formData.address, formData.city, formData.pincode, formData.state]);

  /**
   * Saves membership request in backend.
   *
   * Why used:
   * - Successful Razorpay payment uses this save flow.
   * - Backend stores membership as Active automatically after paid online payment.
   */
  const saveMembershipRequest = async (paymentData = {}) => {
    const payload = {
      customer_id: customerUser?.id || null,
      plan_id: selectedPlan.id,
      plan_name: selectedPlan.name,
      amount: selectedPlan.price,
      gst,
      total,
      validity: selectedPlan.validity,
      customer_name: formData.fullName,
      customer_email: formData.email,
      customer_phone: formData.phone,
      address: formData.address,
      city: formData.city,
      state: formData.state,
      pincode: formData.pincode,
      payment_method: 'online',
      payment_status: 'Paid',
      razorpay_order_id: paymentData.razorpay_order_id || '',
      razorpay_payment_id: paymentData.razorpay_payment_id || '',
      razorpay_signature: paymentData.razorpay_signature || '',
      notes: formData.notes,
    };

    const res = await axios.post(`${API}/memberships`, payload);

    const membershipData = res.data?.membership || {
      plan_name: selectedPlan.name,
      expiry_date: res.data?.expiryDate || '',
      membershipId: res.data?.membershipId,
    };

    setActivatedMembership(membershipData);
    setShowSuccessPopup(true);

    /**
     * IMPORTANT FIX:
     * Update browser-side active membership immediately after backend activation.
     * Header, checkout discount and account pages can listen to this event and
     * refresh without waiting for page reload.
     */
    try {
      const normalizedMembership = {
        ...membershipData,
        id: membershipData.id || membershipData.membershipId || res.data?.membershipId,
        plan_id: selectedPlan.id,
        plan_name: selectedPlan.name,
        plan: selectedPlan.name,
        status: 'Active',
        customer_email: formData.email,
        customer_phone: formData.phone,
        discountPercent:
          selectedPlan.id === 'silver' ? 5 :
          selectedPlan.id === 'gold' ? 10 :
          selectedPlan.id === 'platinum' ? 12 : 0,
        activated_at: new Date().toISOString(),
      };

      localStorage.setItem('activeMembership', JSON.stringify(normalizedMembership));
      window.dispatchEvent(new CustomEvent('membership-updated', {
        detail: normalizedMembership,
      }));
    } catch {
      // localStorage is optional; backend is the source of truth.
    }
  };

  /**
   * Handles Razorpay online payment.
   *
   * Why used:
   * - Same style as CheckoutPage online payment.
   * - Creates order, opens Razorpay, verifies payment and then saves membership.
   */
  const handleOnlinePayment = async () => {
    const loaded = await loadRazorpayScript();

    if (!loaded) {
      setError('Razorpay failed to load. Please check internet connection.');
      return;
    }

    const orderRes = await axios.post(`${API}/payment/create-order`, {
      amount: total,
      receipt: `membership_${selectedPlan.id}_${Date.now()}`,
    });

    const { key, order } = orderRes.data;

    const options = {
      key,
      amount: order.amount,
      currency: order.currency,
      name: 'Shelke Organic',
      description: `${selectedPlan.name} Membership Payment`,
      order_id: order.id,
      prefill: {
        name: formData.fullName,
        email: formData.email,
        contact: formData.phone,
      },
      theme: { color: '#2f5d3a' },
      handler: async function (response) {
        try {
          setSubmitting(true);
          setError('');

          const verifyRes = await axios.post(`${API}/payment/verify`, response);

          if (!verifyRes.data?.success) {
            setError('Payment verification failed.');
            return;
          }

          await saveMembershipRequest(response);
        } catch (err) {
          console.error('Membership payment save error:', err);
          setError('Payment successful, but membership save failed. Please contact admin.');
        } finally {
          setSubmitting(false);
        }
      },
      modal: {
        ondismiss: function () {
          setSubmitting(false);
          setError('Payment cancelled by customer.');
        },
      },
    };

    const razorpayCheckout = new window.Razorpay(options);

    razorpayCheckout.on('payment.failed', function (response) {
      console.error('Razorpay payment failed:', response.error);
      setSubmitting(false);
      setError(response.error?.description || 'Payment failed. Please try again.');
    });

    razorpayCheckout.open();
  };

  /**
   * Submit membership checkout form.
   *
   * Why used:
   * - Razorpay payment is mandatory for membership activation.
   */
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      setSubmitting(true);
      setError('');

      if (!validateForm()) return;

      await handleOnlinePayment();
      return;
    } catch (err) {
      console.error('Membership submit error:', err);
      setError(
        err.response?.data?.message ||
          err.response?.data?.error ||
          'Failed to submit membership request. Please check backend server and MySQL table.'
      );
    } finally {
      if (!showSuccessPopup) {
        setSubmitting(false);
      }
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
                Secure Membership Checkout
              </div>
              <h1 className="membership-checkout-hero__title">
                Complete Membership Purchase
              </h1>
              <p className="membership-checkout-hero__subtitle">
                Fill customer details, use current location and complete payment safely.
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
                <div className="membership-checkout-card-head">
                  <h2 className="membership-checkout-card__title">
                    Customer Details
                  </h2>

                  <button
                    type="button"
                    onClick={() => fetchCurrentLocation(false)}
                    className="membership-location-btn"
                    disabled={locationLoading}
                  >
                    {locationLoading ? 'Fetching...' : 'Use Current Location'}
                  </button>
                </div>

                {error && <div className="membership-error-box">{error}</div>}
                {locationMessage && <div className="membership-success-box">{locationMessage}</div>}

                <div className="membership-form-grid">
                  <div className="membership-field">
                    <label>Full Name *</label>
                    <input
                      name="fullName"
                      value={formData.fullName}
                      onChange={handleChange}
                      required
                    />
                  </div>

                  <div className="membership-field">
                    <label>Phone Number *</label>
                    <input
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      required
                    />
                  </div>

                  <div className="membership-field membership-field--full">
                    <label>Email Address *</label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                    />
                  </div>

                  <div className="membership-field membership-field--full">
                    <label>Address *</label>
                    <textarea
                      name="address"
                      rows="3"
                      value={formData.address}
                      onChange={handleChange}
                      required
                    />
                  </div>

                  <div className="membership-field">
                    <label>City *</label>
                    <input
                      name="city"
                      value={formData.city}
                      onChange={handleChange}
                      required
                    />
                  </div>

                  <div className="membership-field">
                    <label>State *</label>
                    <input
                      name="state"
                      value={formData.state}
                      onChange={handleChange}
                      required
                    />
                  </div>

                  <div className="membership-field">
                    <label>Pincode *</label>
                    <input
                      name="pincode"
                      value={formData.pincode}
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
                <div className="membership-razorpay-only-card">
                  <div className="membership-razorpay-icon">₹</div>
                  <div>
                    <h2 className="membership-checkout-card__title">Razorpay Payment Only</h2>
                    <p>Manual payment mode removed. Membership will activate automatically after successful Razorpay payment.</p>
                  </div>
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
                {submitting ? 'Processing Payment...' : `Pay ₹${total} & Activate Membership`}
              </button>

              <p className="membership-summary-note">
                Your membership will be activated instantly after successful Razorpay payment. No admin confirmation required.
              </p>
            </div>
          </form>
        </div>
      </section>

      {showSuccessPopup && (
        <div className="membership-success-popup-overlay" role="dialog" aria-modal="true">
          <div className="membership-success-popup">
            <div className="membership-success-icon">✓</div>
            <h2>Congratulations!</h2>
            <p>
              Your {selectedPlan.name} Membership has been activated successfully.
            </p>
            <div className="membership-success-details">
              <span>Plan</span>
              <strong>{selectedPlan.name}</strong>
            </div>
            <div className="membership-success-details">
              <span>Status</span>
              <strong>Active</strong>
            </div>
            {activatedMembership?.expiry_date && (
              <div className="membership-success-details">
                <span>Expiry</span>
                <strong>{String(activatedMembership.expiry_date).slice(0, 10)}</strong>
              </div>
            )}
            <div className="membership-success-actions">
              <button type="button" onClick={() => navigate('/account')}>
                Go To My Account
              </button>
              <button type="button" className="secondary" onClick={() => navigate('/shop')}>
                Continue Shopping
              </button>
            </div>
          </div>
        </div>
      )}

      <Footer />
    </div>
  );
}

export default MembershipCheckoutPage;
