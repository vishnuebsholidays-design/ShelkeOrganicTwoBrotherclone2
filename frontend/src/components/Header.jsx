import { useEffect, useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { getActiveMembership } from '../utils/membershipUtils';
import { useCart } from '../context/CartContext';
import logo from '../assets/logo.png';

const categories = [
  { label: 'Oil', to: '/shop?category=Oil' },
  { label: 'Rice', to: '/shop?category=Rice' },
  { label: 'Jaggery', to: '/shop?category=Jaggery' },
  { label: 'Spices', to: '/shop?category=Spices' },
  { label: 'Immunity', to: '/shop?category=Immunity' },
  { label: 'Breakfast & Snacks', to: '/shop?category=Snacks' },
  { label: 'Grains & Pulses', to: '/shop?category=Grains' },
];

const concerns = [
  { label: 'Diabetes', to: '/shop?concern=Diabetes' },
  { label: 'Gut Health', to: '/shop?concern=Gut Health' },
  { label: 'Immunity', to: '/shop?concern=Immunity' },
  { label: 'Weight Loss', to: '/shop?concern=Weight Loss' },
];

const farmLifeLinks = [
  { label: 'Farm Visit', to: '/farm/visit' },
  { label: 'Events', to: '/farm/visit' },
  { label: 'Quality Assurance', to: '/farm/visit' },
  { label: 'Testimonials', to: '/farm/visit' },
  { label: 'Our Philosophy', to: '/farm/visit' },
  { label: 'Lab Reports', to: '/farm/visit' },
  { label: 'Blogs', to: '/farm/visit' },
];

const customerLinks = [
  { label: 'Track Order', to: '/account/orders' },
  { label: 'Contact Us', to: '/contact' },
  { label: 'Refund & Cancellation Policy', to: '/refund-policy' },
  { label: 'Shipping & Delivery Policy', to: '/shipping-policy' },
];

function Header() {
  const navigate = useNavigate();
  const accountRef = useRef(null);
  const { totalItems } = useCart();

  const [accountOpen, setAccountOpen] = useState(false);
  const [activeMenu, setActiveMenu] = useState(null);
  const [customerUser, setCustomerUser] = useState(
    JSON.parse(localStorage.getItem('customerUser') || 'null')
  );
  const [membership, setMembership] = useState(null);
  const [searchText, setSearchText] = useState('');
  const [category, setCategory] = useState('All Categories');

  useEffect(() => {
    const refreshUser = () => {
      setCustomerUser(JSON.parse(localStorage.getItem('customerUser') || 'null'));
    };

    const closeAccount = (e) => {
      if (accountRef.current && !accountRef.current.contains(e.target)) {
        setAccountOpen(false);
      }
    };

    window.addEventListener('storage', refreshUser);
    document.addEventListener('mousedown', closeAccount);

    return () => {
      window.removeEventListener('storage', refreshUser);
      document.removeEventListener('mousedown', closeAccount);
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

      if (data?.hasMembership) {
        setMembership({
          ...data.membership,
          discountPercent: data.discountPercent,
        });
      } else {
        setMembership(null);
      }
    } catch {
      setMembership(null);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('customerUser');
    setCustomerUser(null);
    setAccountOpen(false);
    navigate('/login');
  };

  const handleSearch = (e) => {
    e.preventDefault();

    const params = new URLSearchParams();
    if (searchText.trim()) params.set('search', searchText.trim());
    if (category !== 'All Categories') params.set('category', category);

    navigate(`/shop${params.toString() ? `?${params.toString()}` : ''}`);
  };

  const planName = membership?.plan_name || membership?.plan || '';
  const discount = membership?.discountPercent || 0;
  const planClass = planName ? String(planName).toLowerCase() : 'normal';

  return (
    <header className={`organic-header header-${planClass}`}>
      <style>{`
        .organic-header {
          background: #fff;
          border-bottom: 1px solid #eadfd2;
          position: sticky;
          top: 0;
          z-index: 999;
          box-shadow: 0 8px 22px rgba(0,0,0,0.035);
        }

        .header-normal { --main:#245633; --accent:#d4af37; --pill:#fff8db; }
        .header-silver { --main:#6f7782; --accent:#c0c7d1; --pill:#eef1f5; }
        .header-gold { --main:#9a6a00; --accent:#d4af37; --pill:#fff4c6; }
        .header-platinum { --main:#4b2c83; --accent:#d4af37; --pill:#f1e6ff; }

        .offer-marquee {
          background: linear-gradient(90deg, var(--main), #2f6b40, var(--main));
          color: #fff;
          overflow: hidden;
          white-space: nowrap;
          height: 30px;
          display: flex;
          align-items: center;
          font-size: 12px;
          font-weight: 900;
        }

        .offer-marquee span {
          display: inline-block;
          padding-left: 100%;
          animation: moveOffer 26s linear infinite;
        }

        @keyframes moveOffer {
          from { transform: translateX(0); }
          to { transform: translateX(-100%); }
        }

        .organic-header-inner {
          max-width: 1320px;
          margin: 0 auto;
          padding: 14px 22px 0;
          position: relative;
        }

        .header-top-row {
          display: grid;
          grid-template-columns: 440px 1fr auto;
          align-items: center;
          gap: 24px;
          padding-bottom: 12px;
        }

        .header-search {
          display: grid;
          grid-template-columns: 1fr 165px 46px;
          height: 38px;
          border: 1px solid #e3ded6;
          background: #f7f5f1;
          overflow: hidden;
        }

        .header-search input,
        .header-search select {
          border: 0;
          outline: 0;
          background: transparent;
          padding: 0 12px;
          font-size: 13px;
          color: #5f5a53;
        }

        .header-search select {
          border-left: 1px solid #ddd6ce;
          cursor: pointer;
        }

        .header-search button {
          border: 0;
          background: var(--accent);
          color: #171717;
          font-size: 16px;
          font-weight: 900;
          cursor: pointer;
        }

        .brand-center {
          text-align: center;
          display: flex;
          justify-content: center;
          align-items: center;
        }

        .brand-logo {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          text-decoration: none;
        }

        .brand-logo-img {
          height: 58px;
          max-width: 285px;
          width: auto;
          object-fit: contain;
          display: block;
        }

        .header-actions {
          display: flex;
          align-items: center;
          justify-content: flex-end;
          gap: 18px;
          color: #6b6258;
          font-size: 13px;
        }

        .account-area {
          position: relative;
        }

        .account-icon-btn {
          width: 39px;
          height: 39px;
          border: 0;
          background: transparent;
          color: var(--main);
          cursor: pointer;
          display: grid;
          place-items: center;
          padding: 0;
          border-radius: 50%;
          transition: 0.18s ease;
        }

        .account-icon-btn:hover {
          background: #f6f3ee;
          transform: translateY(-1px);
        }

        .account-icon-svg {
          width: 30px;
          height: 30px;
          display: block;
        }

        .login-link-icon {
          width: 39px;
          height: 39px;
          display: grid;
          place-items: center;
          color: var(--main);
          text-decoration: none;
          border-radius: 50%;
        }

        .login-link-icon:hover {
          background: #f6f3ee;
        }

        .cart-top-link {
          text-decoration: none;
          color: #4d4944;
          display: flex;
          align-items: center;
          gap: 7px;
          font-weight: 900;
          position: relative;
        }

        .cart-icon {
          font-size: 22px;
        }

        .cart-count-badge {
          min-width: 18px;
          height: 18px;
          padding: 0 5px;
          border-radius: 999px;
          background: var(--accent);
          color: #fff;
          display: inline-grid;
          place-items: center;
          font-size: 11px;
          font-weight: 900;
          margin-left: -6px;
          margin-top: -12px;
        }

        .header-bottom-row {
          display: flex;
          align-items: center;
          border-top: 1px solid #f0e8df;
          min-height: 54px;
        }

        .nav-links {
          display: flex;
          align-items: center;
          gap: 0;
          height: 54px;
        }

        .nav-item {
          position: relative;
          height: 54px;
          display: flex;
          align-items: center;
        }

        .nav-link,
        .nav-button {
          text-decoration: none;
          color: #4d4944;
          font-size: 14px;
          font-weight: 900;
          padding: 17px 14px;
          border: 0;
          background: transparent;
          cursor: pointer;
          font-family: inherit;
          white-space: nowrap;
        }

        .nav-link:hover,
        .nav-button:hover,
        .nav-item.is-active .nav-button,
        .highlight-link {
          color: var(--main) !important;
        }

        .menu-caret {
          font-size: 10px;
          margin-left: 4px;
        }

        .nav-item:hover .mega-menu {
          display: block;
        }

        .mega-menu {
          display: none;
          position: absolute;
          left: 0;
          top: 54px;
          background: #fff;
          border: 1px solid #eadfd2;
          border-radius: 0 0 16px 16px;
          box-shadow: 0 16px 30px rgba(0,0,0,0.12);
          z-index: 1000;
          overflow: hidden;
        }

        .mega-menu::after {
          content: '';
          position: absolute;
          left: 0;
          right: 0;
          bottom: 0;
          height: 45px;
          background: linear-gradient(180deg, rgba(225,247,231,0), rgba(199,238,208,0.95));
          pointer-events: none;
        }

        .shop-menu {
          width: min(760px, 88vw);
          padding: 26px 28px 62px;
        }

        .category-grid {
          display: grid;
          grid-template-columns: repeat(7, 1fr);
          gap: 14px;
          align-items: start;
          position: relative;
          z-index: 2;
        }

        .category-menu-link {
          text-decoration: none;
          color: #2c7a4d;
          text-align: center;
          font-size: 13px;
          line-height: 1.25;
          font-weight: 900;
        }

        .category-icon {
          width: 38px;
          height: 38px;
          margin: 0 auto 7px;
          border-radius: 50%;
          background: #eef8f1;
          border: 1px solid #d7ecde;
          display: grid;
          place-items: center;
          color: #2f7d4e;
          font-size: 13px;
          font-weight: 1000;
        }

        .shop-all-btn {
          position: absolute;
          left: 50%;
          bottom: 20px;
          transform: translateX(-50%);
          z-index: 2;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          min-width: 120px;
          height: 35px;
          border-radius: 8px;
          background: #2f7d4e;
          color: #fff;
          text-decoration: none;
          font-size: 12px;
          font-weight: 1000;
        }

        .concern-menu,
        .customers-menu,
        .farm-menu {
          width: 285px;
          padding: 18px 18px 58px;
        }

        .menu-list,
        .farm-menu-list {
          display: grid;
          gap: 10px;
          position: relative;
          z-index: 2;
        }

        .menu-list a,
        .farm-menu-list a {
          text-decoration: none;
          color: #2f7d4e;
          font-size: 13px;
          line-height: 1.25;
          font-weight: 900;
          padding: 5px 6px;
          border-radius: 7px;
        }

        .menu-list a:hover,
        .farm-menu-list a:hover {
          background: #f6f3ee;
        }

        .farm-menu-list {
          grid-template-columns: 1fr 1fr;
          gap: 8px 12px;
        }

        .user-dropdown {
          position: absolute;
          right: 0;
          top: 45px;
          width: 230px;
          background: #fff;
          border: 1px solid #eadfd2;
          border-radius: 14px;
          box-shadow: 0 14px 35px rgba(0,0,0,0.12);
          padding: 10px;
          z-index: 1100;
        }

        .user-dropdown a,
        .user-dropdown button {
          width: 100%;
          display: block;
          text-align: left;
          padding: 10px 11px;
          border-radius: 9px;
          border: 0;
          background: transparent;
          text-decoration: none;
          color: #171717;
          font-size: 14px;
          font-weight: 800;
          cursor: pointer;
        }

        .user-dropdown a:hover,
        .user-dropdown button:hover {
          background: #f6f3ee;
        }

        .membership-mini {
          background: var(--pill);
          border: 1px solid var(--accent);
          border-radius: 11px;
          padding: 9px;
          margin-bottom: 8px;
          font-size: 12px;
          color: var(--main);
          font-weight: 800;
        }

        @media (max-width: 980px) {
          .header-top-row {
            grid-template-columns: 1fr;
            gap: 14px;
          }

          .brand-center {
            justify-content: flex-start;
          }

          .brand-logo-img {
            height: 48px;
            max-width: 240px;
          }

          .header-actions {
            justify-content: flex-start;
            flex-wrap: wrap;
          }

          .header-bottom-row {
            min-height: auto;
          }

          .nav-links {
            flex-wrap: wrap;
            height: auto;
          }

          .nav-item {
            height: auto;
          }

          .nav-link,
          .nav-button {
            padding: 12px 10px;
          }

          .mega-menu {
            top: 44px;
          }

          .header-search {
            grid-template-columns: 1fr 135px 44px;
          }

          .category-grid {
            grid-template-columns: repeat(3, 1fr);
          }
        }

        @media (max-width: 560px) {
          .organic-header-inner {
            padding: 12px 14px 0;
          }

          .brand-logo-img {
            height: 40px;
            max-width: 210px;
          }

          .header-search {
            grid-template-columns: 1fr 44px;
          }

          .header-search select {
            display: none;
          }

          .shop-menu,
          .farm-menu,
          .concern-menu,
          .customers-menu {
            width: calc(100vw - 28px);
            padding-left: 18px;
            padding-right: 18px;
          }

          .category-grid {
            grid-template-columns: repeat(2, 1fr);
          }
        }
      `}</style>

      <div className="offer-marquee">
        <span>
          Pure Organic Products • Free Shipping Above ₹1499 • Premium Farm Essentials •
          {membership
            ? ` ${planName} Member: ${discount}% OFF Applied • `
            : ' Join Membership & Save More • '}
          Farm Fresh Quality • Limited Period Offers •
        </span>
      </div>

      <div className="organic-header-inner">
        <div className="header-top-row">
          <form className="header-search" onSubmit={handleSearch}>
            <input
              type="text"
              placeholder="Search"
              value={searchText}
              onChange={(e) => setSearchText(e.target.value)}
            />

            <select value={category} onChange={(e) => setCategory(e.target.value)}>
              <option>All Categories</option>
              <option>Ghee</option>
              <option>Oil</option>
              <option>Atta</option>
              <option>Spices</option>
              <option>Snacks</option>
              <option>Jaggery</option>
            </select>

            <button type="submit">🔍</button>
          </form>

          <div className="brand-center">
            <Link to="/" className="brand-logo" aria-label="Shelke Organic Farms home">
              <img src={logo} alt="Shelke Organic Farms" className="brand-logo-img" />
            </Link>
          </div>

          <div className="header-actions">
            <div className="account-area" ref={accountRef}>
              {customerUser ? (
                <>
                  <button
                    type="button"
                    className="account-icon-btn"
                    onClick={() => setAccountOpen(!accountOpen)}
                    aria-label="My Account"
                    title="My Account"
                  >
                    <svg className="account-icon-svg" viewBox="0 0 32 32" fill="none" aria-hidden="true">
                      <circle cx="16" cy="10.5" r="5.2" stroke="currentColor" strokeWidth="2.2" />
                      <path
                        d="M6.5 27c1.7-6.2 5.2-9.3 9.5-9.3s7.8 3.1 9.5 9.3"
                        stroke="currentColor"
                        strokeWidth="2.2"
                        strokeLinecap="round"
                      />
                    </svg>
                  </button>

                  {accountOpen && (
                    <div className="user-dropdown">
                      {membership && (
                        <div className="membership-mini">
                          {planName} Active<br />
                          {discount}% discount applied
                        </div>
                      )}
                      <Link to="/account">My Account</Link>
                      <Link to="/account/orders">My Orders</Link>
                      <Link to="/account/addresses">Address Book</Link>
                      <button onClick={handleLogout}>Logout</button>
                    </div>
                  )}
                </>
              ) : (
                <Link to="/login" className="login-link-icon" aria-label="Login or Signup" title="My Account">
                  <svg className="account-icon-svg" viewBox="0 0 32 32" fill="none" aria-hidden="true">
                    <circle cx="16" cy="10.5" r="5.2" stroke="currentColor" strokeWidth="2.2" />
                    <path
                      d="M6.5 27c1.7-6.2 5.2-9.3 9.5-9.3s7.8 3.1 9.5 9.3"
                      stroke="currentColor"
                      strokeWidth="2.2"
                      strokeLinecap="round"
                    />
                  </svg>
                </Link>
              )}
            </div>

            <Link to="/cart" className="cart-top-link">
              <span className="cart-icon">🛒</span>
              {totalItems > 0 && <span className="cart-count-badge">{totalItems}</span>}
              <span>Cart</span>
            </Link>
          </div>
        </div>

        <div className="header-bottom-row">
          <nav className="nav-links">
            <div className="nav-item">
              <Link to="/" className="nav-link">Home</Link>
            </div>

            <div className={`nav-item ${activeMenu === 'shop' ? 'is-active' : ''}`} onMouseEnter={() => setActiveMenu('shop')} onMouseLeave={() => setActiveMenu(null)}>
              <button type="button" className="nav-button">Shop <span className="menu-caret">▼</span></button>
              <div className="mega-menu shop-menu">
                <div className="category-grid">
                  {categories.map((item) => (
                    <Link key={item.label} to={item.to} className="category-menu-link">
                      <span className="category-icon">{item.label.charAt(0)}</span>
                      {item.label}
                    </Link>
                  ))}
                </div>
                <Link to="/shop" className="shop-all-btn">SHOP ALL</Link>
              </div>
            </div>

            <div className={`nav-item ${activeMenu === 'concern' ? 'is-active' : ''}`} onMouseEnter={() => setActiveMenu('concern')} onMouseLeave={() => setActiveMenu(null)}>
              <button type="button" className="nav-button highlight-link">Shop By Concern <span className="menu-caret">▼</span></button>
              <div className="mega-menu concern-menu">
                <div className="menu-list">
                  {concerns.map((item) => (
                    <Link key={item.label} to={item.to}>{item.label}</Link>
                  ))}
                </div>
              </div>
            </div>

            <div className={`nav-item ${activeMenu === 'farm' ? 'is-active' : ''}`} onMouseEnter={() => setActiveMenu('farm')} onMouseLeave={() => setActiveMenu(null)}>
              <button type="button" className="nav-button">Farm Life <span className="menu-caret">▼</span></button>
              <div className="mega-menu farm-menu">
                <div className="farm-menu-list">
                  {farmLifeLinks.map((item) => (
                    <Link key={item.label} to={item.to}>{item.label}</Link>
                  ))}
                </div>
              </div>
            </div>

            <div className={`nav-item ${activeMenu === 'customers' ? 'is-active' : ''}`} onMouseEnter={() => setActiveMenu('customers')} onMouseLeave={() => setActiveMenu(null)}>
              <button type="button" className="nav-button">Customers <span className="menu-caret">▼</span></button>
              <div className="mega-menu customers-menu">
                <div className="menu-list">
                  {customerLinks.map((item) => (
                    <Link key={item.label} to={item.to}>{item.label}</Link>
                  ))}
                </div>
              </div>
            </div>

            <div className="nav-item">
              <Link to="/membership" className="nav-link">Membership</Link>
            </div>
          </nav>
        </div>
      </div>
    </header>
  );
}

export default Header;
