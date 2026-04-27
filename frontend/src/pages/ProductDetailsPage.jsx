import { useEffect, useState } from 'react';
import axios from 'axios';
import { Link, useParams } from 'react-router-dom';
import Header from '../components/Header';
import Footer from '../components/Footer';
import { useCart } from '../context/CartContext';

function ProductDetailsPage() {
  const { id } = useParams();
  const { addToCart } = useCart();

  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [quantity, setQuantity] = useState(1);
  const [addedMessage, setAddedMessage] = useState('');

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        setLoading(true);
        setError('');

        const response = await axios.get('http://localhost:5000/products');
        const items = Array.isArray(response.data) ? response.data : [];
        const foundProduct = items.find((item) => String(item.id) === String(id));

        if (!foundProduct) {
          setError('Product not found.');
          setProduct(null);
        } else {
          setProduct(foundProduct);
        }
      } catch (err) {
        console.error('Error fetching product:', err);
        setError('Unable to load product details.');
      } finally {
        setLoading(false);
      }
    };

    fetchProduct();
  }, [id]);

  const getImageSrc = (image) => {
    if (!image) return '';

    if (image.startsWith('http')) return image;
    if (image.startsWith('/uploads')) return `http://localhost:5000${image}`;

    return `http://localhost:5000/${image}`;
  };

  const handleAddToCart = () => {
    if (!product) return;

    const isOutOfStock = Number(product.stock || 0) <= 0;

    if (isOutOfStock) {
      alert('This product is currently out of stock.');
      return;
    }

    addToCart({
      id: product.id,
      name: product.name,
      price: Number(product.price || 0),
      image: product.image || '',
      quantity,
    });

    setAddedMessage(`${quantity} item(s) added to cart`);

    setTimeout(() => {
      setAddedMessage('');
    }, 2000);
  };

  const isOutOfStock = product ? Number(product.stock || 0) <= 0 : false;
  const imageSrc = product ? getImageSrc(product.image || product.image_url) : '';

  return (
    <div style={{ background: '#f6f3ee', minHeight: '100vh' }}>
      <Header />

      <section style={{ maxWidth: '1200px', margin: '0 auto', padding: '48px 20px 64px' }}>
        <div style={{ marginBottom: '28px' }}>
          <Link
            to="/shop"
            style={{
              textDecoration: 'none',
              border: '2px solid #2f5d3a',
              color: '#2f5d3a',
              padding: '10px 18px',
              borderRadius: '12px',
              fontWeight: '700',
              background: '#fff',
              display: 'inline-block',
            }}
          >
            ← Back to Shop
          </Link>
        </div>

        {loading && (
          <div
            style={{
              background: '#fff',
              padding: '40px',
              borderRadius: '18px',
              textAlign: 'center',
              color: '#6a6157',
              fontSize: '18px',
            }}
          >
            Loading product details...
          </div>
        )}

        {!loading && error && (
          <div
            style={{
              background: '#fff',
              padding: '40px',
              borderRadius: '18px',
              textAlign: 'center',
              color: '#b42318',
              fontSize: '18px',
            }}
          >
            {error}
          </div>
        )}

        {!loading && !error && product && (
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: '1fr 1fr',
              gap: '34px',
              alignItems: 'start',
              background: '#fff',
              borderRadius: '24px',
              padding: '28px',
              border: '1px solid #ebe3d8',
              boxShadow: '0 8px 18px rgba(0,0,0,0.05)',
            }}
          >
            <div
              style={{
                minHeight: '520px',
                background: '#e4d8c8',
                borderRadius: '22px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: '#756655',
                fontWeight: '700',
                fontSize: '30px',
                textAlign: 'center',
                padding: '20px',
                overflow: 'hidden',
                position: 'relative',
              }}
            >
              {imageSrc ? (
                <img
                  src={imageSrc}
                  alt={product.name}
                  style={{
                    width: '100%',
                    height: '100%',
                    objectFit: 'cover',
                  }}
                  onError={(e) => {
                    e.currentTarget.style.display = 'none';
                  }}
                />
              ) : (
                'Product Image'
              )}

              {isOutOfStock && (
                <div
                  style={{
                    position: 'absolute',
                    inset: 0,
                    background: 'rgba(23,23,23,0.6)',
                    color: '#fff',
                    display: 'grid',
                    placeItems: 'center',
                    fontSize: '34px',
                    fontWeight: '900',
                  }}
                >
                  Out of Stock
                </div>
              )}
            </div>

            <div>
              <div
                style={{
                  display: 'inline-block',
                  background: isOutOfStock ? '#fff0ef' : '#dcead9',
                  color: isOutOfStock ? '#b42318' : '#2f7a32',
                  padding: '8px 14px',
                  borderRadius: '999px',
                  fontSize: '13px',
                  fontWeight: '800',
                  marginBottom: '16px',
                }}
              >
                {isOutOfStock ? 'Out of Stock' : product.badge || 'Featured'}
              </div>

              <h1
                style={{
                  fontSize: '44px',
                  lineHeight: '1.15',
                  color: '#171717',
                  marginBottom: '12px',
                }}
              >
                {product.name}
              </h1>

              <p
                style={{
                  color: '#6b6258',
                  fontSize: '20px',
                  lineHeight: '1.6',
                  marginBottom: '18px',
                }}
              >
                {product.short_tagline || 'Pure organic product'}
              </p>

              <div
                style={{
                  fontSize: '46px',
                  fontWeight: '900',
                  color: '#171717',
                  marginBottom: '18px',
                }}
              >
                ₹{product.price}
              </div>

              <div
                style={{
                  display: 'grid',
                  gap: '10px',
                  marginBottom: '22px',
                  color: '#51493f',
                  fontSize: '16px',
                  lineHeight: '1.6',
                }}
              >
                <p><strong>Category:</strong> {product.category || '-'}</p>
                <p><strong>Variant:</strong> {product.variant_info || '-'}</p>
                <p><strong>Reviews:</strong> {product.review_count || 0}</p>
                <p><strong>Rating:</strong> {product.rating || 0}</p>
                <p>
                  <strong>Availability:</strong>{' '}
                  <span style={{ color: isOutOfStock ? '#b42318' : '#2f5d3a', fontWeight: 900 }}>
                    {isOutOfStock ? 'Out of Stock' : 'In Stock'}
                  </span>
                </p>
              </div>

              <div style={{ marginBottom: '24px' }}>
                <h3 style={{ fontSize: '22px', marginBottom: '10px', color: '#171717' }}>
                  Description
                </h3>

                <p style={{ color: '#655c52', fontSize: '17px', lineHeight: '1.7' }}>
                  {product.description ||
                    'This product is part of your connected organic store catalog. You can update the description later from your database or admin panel.'}
                </p>
              </div>

              <div
                style={{
                  display: 'flex',
                  gap: '14px',
                  alignItems: 'center',
                  flexWrap: 'wrap',
                  marginBottom: '16px',
                }}
              >
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    border: '1px solid #d9d0c4',
                    borderRadius: '12px',
                    overflow: 'hidden',
                    background: isOutOfStock ? '#f5f1ea' : '#fff',
                    opacity: isOutOfStock ? 0.55 : 1,
                  }}
                >
                  <button
                    disabled={isOutOfStock}
                    onClick={() => setQuantity((prev) => Math.max(1, prev - 1))}
                    style={{
                      border: 'none',
                      background: '#fff',
                      padding: '14px 18px',
                      cursor: isOutOfStock ? 'not-allowed' : 'pointer',
                      fontSize: '18px',
                      fontWeight: '700',
                    }}
                  >
                    -
                  </button>

                  <div style={{ padding: '14px 20px', minWidth: '60px', textAlign: 'center', fontWeight: '700' }}>
                    {quantity}
                  </div>

                  <button
                    disabled={isOutOfStock}
                    onClick={() => setQuantity((prev) => prev + 1)}
                    style={{
                      border: 'none',
                      background: '#fff',
                      padding: '14px 18px',
                      cursor: isOutOfStock ? 'not-allowed' : 'pointer',
                      fontSize: '18px',
                      fontWeight: '700',
                    }}
                  >
                    +
                  </button>
                </div>

                <button
                  disabled={isOutOfStock}
                  onClick={handleAddToCart}
                  style={{
                    background: isOutOfStock ? '#b8b0a5' : '#2f5d3a',
                    color: '#fff',
                    border: 'none',
                    padding: '15px 28px',
                    borderRadius: '12px',
                    fontSize: '16px',
                    fontWeight: '700',
                    cursor: isOutOfStock ? 'not-allowed' : 'pointer',
                  }}
                >
                  {isOutOfStock ? 'Out of Stock' : 'Add To Cart'}
                </button>

                <Link
                  to="/cart"
                  style={{
                    textDecoration: 'none',
                    border: '2px solid #2f5d3a',
                    color: '#2f5d3a',
                    padding: '13px 20px',
                    borderRadius: '12px',
                    fontSize: '16px',
                    fontWeight: '700',
                    background: '#fff',
                  }}
                >
                  Go To Cart
                </Link>
              </div>

              {addedMessage && (
                <div
                  style={{
                    background: '#e8f5e9',
                    color: '#1f6f2f',
                    padding: '12px 16px',
                    borderRadius: '12px',
                    fontWeight: '700',
                    display: 'inline-block',
                  }}
                >
                  {addedMessage}
                </div>
              )}
            </div>
          </div>
        )}
      </section>

      <Footer />
    </div>
  );
}

export default ProductDetailsPage;