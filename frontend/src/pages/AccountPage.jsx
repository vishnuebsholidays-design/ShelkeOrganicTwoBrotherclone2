import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import Header from '../components/Header';
import Footer from '../components/Footer';
import { useCart } from '../context/CartContext';

function CheckoutPage() {
  const { cartItems, totalCartItems, totalCartPrice, clearCart } = useCart();
  const customerUser = JSON.parse(localStorage.getItem('customerUser') || 'null');

  const [customer, setCustomer] = useState({
    fullName: customerUser?.full_name || '',
    phone: customerUser?.phone || '',
    email: customerUser?.email || '',
    address: '',
    city: '',
    state: '',
    pincode: '',
    notes: '',
  });

  const [defaultAddress, setDefaultAddress] = useState(null);
  const [orderPlaced, setOrderPlaced] = useState(false);
  const [formError, setFormError] = useState('');
  const [loading, setLoading] = useState(false);
  const [savedOrderId, setSavedOrderId] = useState(null);

  useEffect(() => {
    fetchDefaultAddress();
  }, []);

  const fetchDefaultAddress = async () => {
    try {
      if (!customerUser?.id) return;

      const response = await axios.get(
        `http://localhost:5000/users/${customerUser.id}/default-address`
      );

      if (response.data) {
        const addr = response.data;
        setDefaultAddress(addr);

        setCustomer((prev) => ({
          ...prev,
          fullName: addr.full_name || prev.fullName,
          phone: addr.phone || prev.phone,
          address: addr.address_line || '',
          city: addr.city || '',
          state: addr.state || '',
          pincode: addr.pincode || '',
        }));
      }
    } catch (error) {
      console.error('Default address fetch error:', error);
    }
  };

  const shippingCharge = useMemo(() => {
    return totalCartPrice >= 1499 ? 0 : 99;
  }, [totalCartPrice]);

  const grandTotal = useMemo(() => {
    return totalCartPrice + shippingCharge;
  }, [totalCartPrice, shippingCharge]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setCustomer((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handlePlaceOrder = async (e) => {
    e.preventDefault();

    if (cartItems.length === 0) {
      setFormError('Your cart is empty.');
      return;
    }

    if (
      !customer.fullName.trim() ||
      !customer.phone.trim() ||
      !customer.address.trim() ||
      !customer.city.trim() ||
      !customer.state.trim() ||
      !customer.pincode.trim()
    ) {
      setFormError('Please fill all required fields.');
      return;
    }

    try {
      setLoading(true);
      setFormError('');

      const payload = {
        customer,
        items: cartItems,
        totalItems: totalCartItems,
        subtotal: totalCartPrice,
        shipping: shippingCharge,
        grandTotal,
        userId: customerUser?.id || null,
      };

      const response = await axios.post('http://localhost:5000/orders', payload);

      if (response.data && response.data.success) {
        setSavedOrderId(response.data.orderId);
        setOrderPlaced(true);
        clearCart();
      } else {
        setFormError('Order could not be placed.');
      }
    } catch (error) {
      console.error('Checkout Error:', error);
      setFormError('Failed to save order to database.');
    } finally {
      setLoading(false);
    }
  };

  if (orderPlaced) {
    return (
      <div style={{ background: '#f6f3ee', minHeight: '100vh' }}>
        <Header />

        <section style={{ maxWidth: '900px', margin: '0 auto', padding: '60px 20px' }}>
          <div
            style={{
              background: '#fff',
              borderRadius: '24px',
              padding: '50px 30px',
              border: '1px solid #ebe3d8',
              textAlign: 'center',
            }}
          >
            <div
              style={{
                fontSize: '18px',
                fontWeight: '800',
                color: '#2f7a32',
                marginBottom: '16px',
              }}
            >
              ORDER PLACED
            </div>

            <h1
              style={{
                fontSize: '42px',
                lineHeight: '1.2',
                marginBottom: '14px',
                color: '#171717',
              }}
            >
              Thank you for your order
            </h1>

            <p
              style={{
                fontSize: '18px',
                lineHeight: '1.7',
                color: '#655c52',
                marginBottom: '18px',
              }}
            >
              Your order has been saved successfully.
            </p>

            <p
              style={{
                fontSize: '20px',
                fontWeight: '800',
                color: '#2f5d3a',
                marginBottom: '28px',
              }}
            >
              Order ID: #{savedOrderId}
            </p>

            <div style={{ display: 'flex', justifyContent: 'center', gap: '14px', flexWrap: 'wrap' }}>
              <Link
                to="/account/orders"
                style={{
                  textDecoration: 'none',
                  background: '#2f5d3a',
                  color: '#fff',
                  padding: '14px 24px',
                  borderRadius: '12px',
                  fontWeight: '700',
                }}
              >
                View My Orders
              </Link>

              <Link
                to="/shop"
                style={{
                  textDecoration: 'none',
                  border: '2px solid #2f5d3a',
                  color: '#2f5d3a',
                  padding: '12px 24px',
                  borderRadius: '12px',
                  fontWeight: '700',
                  background: '#fff',
                }}
              >
                Continue Shopping
              </Link>
            </div>
          </div>
        </section>

        <Footer />
      </div>
    );
  }

  return (
    <div style={{ background: '#f6f3ee', minHeight: '100vh' }}>
      <Header />

      <section style={{ maxWidth: '1200px', margin: '0 auto', padding: '48px 20px 64px' }}>
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'flex-end',
            gap: '20px',
            flexWrap: 'wrap',
            marginBottom: '28px',
          }}
        >
          <div>
            <h1
              style={{
                fontSize: '52px',
                lineHeight: '1.08',
                marginBottom: '10px',
                color: '#171717',
              }}
            >
              Checkout
            </h1>
            <p style={{ fontSize: '20px', color: '#6a6157' }}>
              Complete your customer details and review your order
            </p>
          </div>

          <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
            <Link
              to="/account/addresses"
              style={{
                textDecoration: 'none',
                background: '#fff',
                color: '#2f5d3a',
                border: '2px solid #2f5d3a',
                padding: '12px 22px',
                borderRadius: '12px',
                fontWeight: '700',
              }}
            >
              Manage Addresses
            </Link>

            <Link
              to="/cart"
              style={{
                textDecoration: 'none',
                border: '2px solid #2f5d3a',
                color: '#2f5d3a',
                padding: '12px 22px',
                borderRadius: '12px',
                fontWeight: '700',
                background: '#fff',
              }}
            >
              Back To Cart
            </Link>
          </div>
        </div>

        {defaultAddress && (
          <div
            style={{
              background: '#eef9ef',
              border: '1px solid #d6ead8',
              borderRadius: '14px',
              padding: '14px 16px',
              marginBottom: '18px',
              color: '#1f5f2b',
              fontWeight: '700',
            }}
          >
            Default address fetched automatically for checkout.
          </div>
        )}

        {cartItems.length === 0 ? (
          <div
            style={{
              background: '#fff',
              borderRadius: '20px',
              padding: '50px 30px',
              textAlign: 'center',
              border: '1px solid #ebe3d8',
            }}
          >
            <h2 style={{ fontSize: '32px', marginBottom: '12px', color: '#171717' }}>
              Your cart is empty
            </h2>
            <p style={{ color: '#6a6157', fontSize: '18px', marginBottom: '20px' }}>
              Add products before going to checkout.
            </p>

            <Link
              to="/shop"
              style={{
                textDecoration: 'none',
                background: '#2f5d3a',
                color: '#fff',
                padding: '14px 24px',
                borderRadius: '12px',
                fontWeight: '700',
                display: 'inline-block',
              }}
            >
              Go To Shop
            </Link>
          </div>
        ) : (
          <form onSubmit={handlePlaceOrder}>
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: '2fr 1fr',
                gap: '28px',
                alignItems: 'start',
              }}
            >
              <div
                style={{
                  background: '#fff',
                  border: '1px solid #ebe3d8',
                  borderRadius: '20px',
                  padding: '24px',
                }}
              >
                <h2
                  style={{
                    fontSize: '30px',
                    color: '#171717',
                    marginBottom: '22px',
                  }}
                >
                  Customer Details
                </h2>

                <div
                  style={{
                    display: 'grid',
                    gridTemplateColumns: '1fr 1fr',
                    gap: '16px',
                  }}
                >
                  <input type="text" name="fullName" placeholder="Full Name *" value={customer.fullName} onChange={handleChange} style={inputStyle} />
                  <input type="text" name="phone" placeholder="Phone Number *" value={customer.phone} onChange={handleChange} style={inputStyle} />
                  <input type="email" name="email" placeholder="Email" value={customer.email} onChange={handleChange} style={inputStyle} />
                  <input type="text" name="city" placeholder="City *" value={customer.city} onChange={handleChange} style={inputStyle} />
                  <input type="text" name="state" placeholder="State *" value={customer.state} onChange={handleChange} style={inputStyle} />
                  <input type="text" name="pincode" placeholder="Pincode *" value={customer.pincode} onChange={handleChange} style={inputStyle} />
                  <textarea name="address" placeholder="Full Address *" value={customer.address} onChange={handleChange} style={{ ...inputStyle, minHeight: '120px', gridColumn: '1 / -1', resize: 'vertical' }} />
                  <textarea name="notes" placeholder="Order Notes" value={customer.notes} onChange={handleChange} style={{ ...inputStyle, minHeight: '110px', gridColumn: '1 / -1', resize: 'vertical' }} />
                </div>

                {formError && (
                  <div
                    style={{
                      marginTop: '18px',
                      background: '#fff0ef',
                      color: '#b42318',
                      padding: '12px 14px',
                      borderRadius: '12px',
                      fontWeight: '700',
                    }}
                  >
                    {formError}
                  </div>
                )}
              </div>

              <div
                style={{
                  background: '#fff',
                  border: '1px solid #ebe3d8',
                  borderRadius: '20px',
                  padding: '24px',
                  position: 'sticky',
                  top: '20px',
                }}
              >
                <h2
                  style={{
                    fontSize: '30px',
                    color: '#171717',
                    marginBottom: '20px',
                  }}
                >
                  Order Summary
                </h2>

                <div style={{ display: 'grid', gap: '14px', marginBottom: '22px' }}>
                  {cartItems.map((item) => (
                    <div
                      key={item.id}
                      style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        gap: '12px',
                        borderBottom: '1px solid #f0e7db',
                        paddingBottom: '12px',
                      }}
                    >
                      <div>
                        <p style={{ fontWeight: '700', color: '#171717', marginBottom: '4px', lineHeight: '1.4' }}>
                          {item.name}
                        </p>
                        <p style={{ color: '#6a6157', fontSize: '14px' }}>
                          Qty: {item.quantity}
                        </p>
                      </div>

                      <div style={{ fontWeight: '800', color: '#2f5d3a' }}>
                        ₹{item.price * item.quantity}
                      </div>
                    </div>
                  ))}
                </div>

                <div style={{ display: 'grid', gap: '12px', fontSize: '16px', color: '#5f564d', marginBottom: '18px' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', gap: '10px' }}>
                    <span>Total Items</span>
                    <strong>{totalCartItems}</strong>
                  </div>

                  <div style={{ display: 'flex', justifyContent: 'space-between', gap: '10px' }}>
                    <span>Subtotal</span>
                    <strong>₹{totalCartPrice}</strong>
                  </div>

                  <div style={{ display: 'flex', justifyContent: 'space-between', gap: '10px' }}>
                    <span>Shipping</span>
                    <strong>{shippingCharge === 0 ? 'Free' : `₹${shippingCharge}`}</strong>
                  </div>
                </div>

                <div
                  style={{
                    borderTop: '1px solid #ece3d8',
                    paddingTop: '18px',
                    marginBottom: '20px',
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    gap: '10px',
                    fontSize: '24px',
                    fontWeight: '800',
                    color: '#171717',
                  }}
                >
                  <span>Grand Total</span>
                  <span>₹{grandTotal}</span>
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  style={{
                    width: '100%',
                    background: loading ? '#7a9c82' : '#2f5d3a',
                    color: '#fff',
                    border: 'none',
                    padding: '16px 18px',
                    borderRadius: '12px',
                    fontSize: '16px',
                    fontWeight: '700',
                    cursor: loading ? 'not-allowed' : 'pointer',
                    marginBottom: '12px',
                  }}
                >
                  {loading ? 'Saving Order...' : 'Place Order'}
                </button>
              </div>
            </div>
          </form>
        )}
      </section>

      <Footer />
    </div>
  );
}

const inputStyle = {
  width: '100%',
  padding: '14px 16px',
  borderRadius: '12px',
  border: '1px solid #ddd5c9',
  fontSize: '16px',
  outline: 'none',
  background: '#fff',
  fontFamily: 'inherit',
};

export default CheckoutPage;