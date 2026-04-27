import { useEffect, useState } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';

function ProductListPage() {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    axios.get('http://localhost:5000/products')
      .then((response) => {
        setProducts(response.data);
      })
      .catch((error) => {
        console.error('Error fetching products:', error);
      });
  }, []);

  return (
    <div style={{ fontFamily: 'Arial, sans-serif', background: '#f7f3ee', minHeight: '100vh' }}>
      <header
        style={{
          background: '#fff',
          padding: '20px 40px',
          borderBottom: '1px solid #ddd',
          position: 'sticky',
          top: 0,
          zIndex: 10
        }}
      >
        <h1 style={{ margin: 0, fontSize: '28px', color: '#2c2c2c' }}>Shelke Organic Store</h1>
      </header>

      <section style={{ textAlign: 'center', padding: '40px 20px 20px' }}>
        <h2 style={{ fontSize: '52px', marginBottom: '10px', color: '#1f1f1f' }}>
          Two Brothers Style Product List
        </h2>
        <p style={{ fontSize: '22px', color: '#6a5f52' }}>Total products: {products.length}</p>
      </section>

      <div
        style={{
          maxWidth: '1400px',
          margin: '0 auto',
          padding: '20px',
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
          gap: '24px'
        }}
      >
        {products.map((product) => (
          <div
            key={product.id}
            style={{
              background: '#fff',
              borderRadius: '18px',
              overflow: 'hidden',
              boxShadow: '0 4px 14px rgba(0,0,0,0.08)',
              transition: '0.3s',
              border: '1px solid #eee'
            }}
          >
            <div
              style={{
                height: '220px',
                background: '#e9dfd2',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '18px',
                color: '#6b5b4d',
                fontWeight: 'bold'
              }}
            >
              {product.image ? (
                <img
                  src={product.image}
                  alt={product.name}
                  style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                />
              ) : (
                'Product Image'
              )}
            </div>

            <div style={{ padding: '18px' }}>
              <div
                style={{
                  display: 'inline-block',
                  background: '#d8f0d2',
                  color: '#2e7d32',
                  fontSize: '12px',
                  fontWeight: 'bold',
                  padding: '6px 10px',
                  borderRadius: '20px',
                  marginBottom: '12px'
                }}
              >
                {product.badge || 'Featured'}
              </div>

              <h3 style={{ fontSize: '22px', color: '#2c2c2c', minHeight: '60px' }}>{product.name}</h3>

              <p style={{ color: '#6a5f52', margin: '8px 0' }}>
                <strong>Category:</strong> {product.category}
              </p>

              <p style={{ color: '#7b6f62', minHeight: '52px' }}>{product.short_tagline}</p>

              <p style={{ fontSize: '28px', fontWeight: 'bold', color: '#1d1d1d', margin: '12px 0' }}>
                ₹{product.price}
              </p>

              <p style={{ color: '#6a5f52' }}>
                <strong>Variant:</strong> {product.variant_info}
              </p>

              <p style={{ color: '#6a5f52' }}>
                <strong>Rating:</strong> {product.rating} | <strong>Reviews:</strong> {product.review_count}
              </p>

              <Link to={`/product/${product.id}`} style={{ textDecoration: 'none' }}>
                <button
                  style={{
                    marginTop: '16px',
                    width: '100%',
                    padding: '14px',
                    background: '#2f5d3a',
                    color: '#fff',
                    border: 'none',
                    borderRadius: '10px',
                    fontSize: '16px',
                    fontWeight: 'bold',
                    cursor: 'pointer'
                  }}
                >
                  View Details
                </button>
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default ProductListPage;