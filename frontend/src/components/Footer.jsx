function Footer() {
  return (
    <footer style={footerStyle}>
      <div style={container}>

        <div style={grid}>
          {/* Brand */}
          <div>
            <h2 style={logo}>Shelke Organic</h2>
            <p style={text}>
              Bringing pure, organic, and farm-fresh products directly to your home.
            </p>
          </div>

          {/* Links */}
          <div>
            <h4 style={title}>Quick Links</h4>
            <p>Home</p>
            <p>Shop</p>
            <p>Cart</p>
          </div>

          {/* Account */}
          <div>
            <h4 style={title}>Account</h4>
            <p>My Orders</p>
            <p>Addresses</p>
            <p>Login</p>
          </div>

          {/* Contact */}
          <div>
            <h4 style={title}>Contact</h4>
            <p>Email: support@shelkeorganic.com</p>
            <p>Phone: +91 90000 00000</p>
          </div>
        </div>

        <div style={bottom}>
          © 2026 Shelke Organic. All rights reserved.
        </div>
      </div>
    </footer>
  );
}

const footerStyle = {
  background: '#111',
  color: '#fff',
  padding: '40px 0',
};

const container = {
  maxWidth: '1180px',
  margin: '0 auto',
  padding: '0 20px',
};

const grid = {
  display: 'grid',
  gridTemplateColumns: 'repeat(4,1fr)',
  gap: '20px',
};

const logo = {
  marginBottom: '10px',
};

const text = {
  color: '#ccc',
  fontSize: '14px',
};

const title = {
  marginBottom: '10px',
};

const bottom = {
  marginTop: '30px',
  borderTop: '1px solid #333',
  paddingTop: '15px',
  fontSize: '13px',
  color: '#aaa',
};

export default Footer;