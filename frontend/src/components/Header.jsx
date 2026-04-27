import { useEffect, useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { getActiveMembership, getPlanColor } from '../utils/membershipUtils';
import { useCart } from '../context/CartContext';


function Header() {
  const navigate = useNavigate();
  const dropdownRef = useRef(null);

  const [menuOpen, setMenuOpen] = useState(false);
  const [customerUser, setCustomerUser] = useState(
    JSON.parse(localStorage.getItem('customerUser') || 'null')
  );
  const [membership, setMembership] = useState(null);
  const cartData = JSON.parse(localStorage.getItem('cartItems') || '[]');
  const cartCount = cartData.reduce((sum, item) => sum + Number(item.quantity || 1), 0);

  useEffect(() => {
    fetchMembership();

    const handleStorageChange = () => {
      setCustomerUser(JSON.parse(localStorage.getItem('customerUser') || 'null'));
    };

    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setMenuOpen(false);
      }
    };

    window.addEventListener('storage', handleStorageChange);
    document.addEventListener('mousedown', handleClickOutside);

    return () => {
      window.removeEventListener('storage', handleStorageChange);
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  useEffect(() => {
    fetchMembership();
  }, [customerUser?.email]);

  const fetchMembership = async () => {
    try {
      if (!customerUser?.email) {
        setMembership(null);
        return;
      }

      const data = await getActiveMembership(customerUser.email);

      if (data.hasMembership) {
        setMembership({
          ...data.membership,
          discountPercent: data.discountPercent,
        });
      } else {
        setMembership(null);
      }
    } catch (error) {
      console.error('Header membership error:', error);
      setMembership(null);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('customerUser');
    setCustomerUser(null);
    setMembership(null);
    setMenuOpen(false);
    navigate('/login');
    window.location.reload();
  };

  const firstName =
    customerUser?.full_name?.trim()?.split(' ')[0] || 'Customer';

  const planId = membership?.plan_id;
  const planName = membership?.plan_name;
  const planColor = getPlanColor(planId);

  return (
    <header>
      <div style={topBarStyle}>
        Pure Organic Products • Free Shipping Above ₹1499 • Premium Farm Essentials
        {membership ? ` • ${planName} Member: ${membership.discountPercent}% OFF Applied` : ''}
      </div>

      <div style={headerWrapStyle}>
        <div style={headerInnerStyle}>
          <Link to="/" style={logoStyle}>
            Shelke Organic
          </Link>

          <nav style={navStyle}>
            <Link to="/" style={navLinkStyle}>Home</Link>
            <Link to="/shop" style={navLinkStyle}>Shop</Link>
            <Link to="/cart" style={navLinkStyle}>
              Cart {cartCount > 0 ? `(${cartCount})` : ''}
            </Link>
            <Link to="/account/orders" style={navLinkStyle}>Orders</Link>
            <Link to="/membership" style={navLinkStyle}>Membership</Link>
          </nav>

          <div style={rightStyle}>
            {!customerUser ? (
              <>
                <Link to="/login" style={loginLinkStyle}>Login</Link>
                <Link to="/signup" style={signupBtnStyle}>Signup</Link>
              </>
            ) : (
              <div style={{ position: 'relative' }} ref={dropdownRef}>
                <button
                  onClick={() => setMenuOpen((prev) => !prev)}
                  style={{
                    ...profileBtnStyle,
                    background: membership
                      ? `linear-gradient(135deg, ${planColor}, #fff4bc)`
                      : '#eef6f0',
                    color: membership ? '#171717' : '#2f5d3a',
                    border: membership ? '1px solid #c79a17' : '1px solid #d9e8dd',
                    boxShadow: membership ? '0 5px 14px rgba(212,175,55,0.25)' : 'none',
                  }}
                >
                  {membership ? '👑 ' : ''}
                  Hi, {firstName} {membership ? `• ${planName}` : ''} ▾
                </button>

                {menuOpen && (
                  <div style={dropdownStyle}>
                    <div style={dropdownHeadStyle}>
                      <div style={userNameStyle}>{customerUser.full_name}</div>
                      <div style={emailStyle}>{customerUser.email}</div>

                      {membership && (
                        <div
                          style={{
                            marginTop: 10,
                            background: '#fff8dc',
                            border: '1px solid #e6c35c',
                            color: '#6c4c00',
                            padding: '8px 10px',
                            borderRadius: 10,
                            fontSize: 12,
                            fontWeight: 900,
                          }}
                        >
                          👑 {planName} Active • {membership.discountPercent}% OFF
                        </div>
                      )}
                    </div>

                    <Link to="/account" onClick={() => setMenuOpen(false)} style={dropdownLinkStyle}>
                      My Account
                    </Link>

                    <Link to="/account/orders" onClick={() => setMenuOpen(false)} style={dropdownLinkStyle}>
                      My Orders
                    </Link>

                    <Link to="/account/addresses" onClick={() => setMenuOpen(false)} style={dropdownLinkStyle}>
                      Address Book
                    </Link>

                    <Link to="/membership" onClick={() => setMenuOpen(false)} style={dropdownLinkStyle}>
                      Membership
                    </Link>

                    <button onClick={handleLogout} style={logoutBtnStyle}>
                      Logout
                    </button>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}

const topBarStyle = {
  background: '#2f5d3a',
  color: '#fff',
  textAlign: 'center',
  padding: '8px 14px',
  fontWeight: '800',
  fontSize: '12px',
};

const headerWrapStyle = {
  background: '#fff',
  borderBottom: '1px solid #ebe3d8',
};

const headerInnerStyle = {
  maxWidth: '1180px',
  margin: '0 auto',
  padding: '14px 18px',
  display: 'grid',
  gridTemplateColumns: 'auto 1fr auto',
  alignItems: 'center',
  gap: '16px',
};

const logoStyle = {
  textDecoration: 'none',
  color: '#2f5d3a',
  fontSize: '24px',
  fontWeight: '900',
  whiteSpace: 'nowrap',
};

const navStyle = {
  display: 'flex',
  justifyContent: 'center',
  alignItems: 'center',
  gap: '20px',
  flexWrap: 'wrap',
};

const navLinkStyle = {
  textDecoration: 'none',
  color: '#171717',
  fontWeight: '800',
  fontSize: '14px',
};

const rightStyle = {
  display: 'flex',
  justifyContent: 'flex-end',
  alignItems: 'center',
  gap: '10px',
};

const loginLinkStyle = {
  textDecoration: 'none',
  color: '#171717',
  fontWeight: '800',
  fontSize: '13px',
};

const signupBtnStyle = {
  textDecoration: 'none',
  background: '#2f5d3a',
  color: '#fff',
  padding: '8px 12px',
  borderRadius: '10px',
  fontWeight: '800',
  fontSize: '13px',
};

const profileBtnStyle = {
  padding: '9px 13px',
  borderRadius: '999px',
  fontWeight: '900',
  fontSize: '13px',
  cursor: 'pointer',
  whiteSpace: 'nowrap',
};

const dropdownStyle = {
  position: 'absolute',
  top: '44px',
  right: 0,
  minWidth: '240px',
  background: '#fff',
  border: '1px solid #e7ded2',
  borderRadius: '14px',
  boxShadow: '0 14px 30px rgba(0,0,0,0.08)',
  padding: '10px',
  zIndex: 50,
};

const dropdownHeadStyle = {
  padding: '8px 10px 10px',
  borderBottom: '1px solid #f0e7db',
  marginBottom: '8px',
};

const userNameStyle = {
  fontWeight: '900',
  color: '#1a1a1a',
  fontSize: '14px',
  marginBottom: '4px',
};

const emailStyle = {
  color: '#7a6f63',
  fontSize: '12px',
  lineHeight: 1.4,
  wordBreak: 'break-word',
};

const dropdownLinkStyle = {
  display: 'block',
  textDecoration: 'none',
  color: '#171717',
  fontWeight: '800',
  fontSize: '13px',
  padding: '10px 12px',
  borderRadius: '10px',
  marginBottom: '4px',
  background: '#faf8f4',
};

const logoutBtnStyle = {
  width: '100%',
  textAlign: 'left',
  border: 'none',
  background: '#fff0ef',
  color: '#b42318',
  padding: '10px 12px',
  borderRadius: '10px',
  fontWeight: '900',
  fontSize: '13px',
  cursor: 'pointer',
  marginTop: '6px',
};

export default Header;