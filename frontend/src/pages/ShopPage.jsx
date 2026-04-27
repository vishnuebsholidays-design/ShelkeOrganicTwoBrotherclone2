import './ShopPage.css';
import { useEffect, useMemo, useState } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';
import Header from '../components/Header';
import Footer from '../components/Footer';
import { useCart } from '../context/CartContext';

function ShopPage() {
  const { addToCart } = useCart();

  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchText, setSearchText] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('All');
  const [addedId, setAddedId] = useState(null);

  useEffect(() => {
    fetchProducts();
  }, []);

  const getImageSrc = (image) => {
    if (!image) return '';

    if (image.startsWith('http')) {
      return image;
    }

    if (image.startsWith('/uploads')) {
      return `http://localhost:5000${image}`;
    }

    return `http://localhost:5000/${image}`;
  };

  const fetchProducts = async () => {
    try {
      setLoading(true);
      const response = await axios.get('http://localhost:5000/products');
      const data = Array.isArray(response.data) ? response.data : [];
      setProducts(data);
    } catch (error) {
      console.error('Products fetch error:', error);
      setProducts([]);
    } finally {
      setLoading(false);
    }
  };

  const handleAddToCart = (product) => {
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
      quantity: 1,
    });

    setAddedId(product.id);

    setTimeout(() => {
      setAddedId(null);
    }, 1200);
  };

  const categories = useMemo(() => {
    const unique = [...new Set(products.map((p) => p.category).filter(Boolean))];
    return ['All', ...unique];
  }, [products]);

  const filteredProducts = useMemo(() => {
    let list = [...products];

    if (searchText.trim()) {
      const q = searchText.toLowerCase();
      list = list.filter(
        (p) =>
          (p.name || '').toLowerCase().includes(q) ||
          (p.category || '').toLowerCase().includes(q) ||
          (p.short_tagline || '').toLowerCase().includes(q) ||
          (p.badge || '').toLowerCase().includes(q)
      );
    }

    if (categoryFilter !== 'All') {
      list = list.filter((p) => p.category === categoryFilter);
    }

    return list;
  }, [products, searchText, categoryFilter]);

  return (
    <div className="shop-page">
      <Header />

      <section className="shop-hero">
        <div className="shop-container">
          <div className="shop-hero__top">
            <div>
              <div className="shop-hero__eyebrow">Organic Store Collection</div>
              <h1 className="shop-hero__title">Shop All Products</h1>
              <p className="shop-hero__subtitle">
                Total products: {loading ? '...' : filteredProducts.length}
              </p>
            </div>

            <Link to="/" className="shop-back-btn">
              Back Home
            </Link>
          </div>

          <div className="shop-filterbar">
            <input
              type="text"
              placeholder="Search products..."
              value={searchText}
              onChange={(e) => setSearchText(e.target.value)}
              className="shop-input"
            />

            <select
              value={categoryFilter}
              onChange={(e) => setCategoryFilter(e.target.value)}
              className="shop-select"
            >
              {categories.map((category) => (
                <option key={category} value={category}>
                  {category}
                </option>
              ))}
            </select>
          </div>
        </div>
      </section>

      <section className="shop-products-section">
        <div className="shop-container">
          {loading ? (
            <div className="shop-empty-box">Loading products...</div>
          ) : filteredProducts.length === 0 ? (
            <div className="shop-empty-box">No products found.</div>
          ) : (
            <div className="products-grid">
              {filteredProducts.map((product) => {
                const imageSrc = getImageSrc(product.image);
                const isOutOfStock = Number(product.stock || 0) <= 0;

                return (
                  <div className={`product-card ${isOutOfStock ? 'out-of-stock' : ''}`} key={product.id}>
                    <div className="product-image">
                      {imageSrc ? (
                        <img src={imageSrc} alt={product.name} />
                      ) : (
                        <span>Product Image</span>
                      )}

                      {isOutOfStock && (
                        <div className="stock-overlay">Out of Stock</div>
                      )}
                    </div>

                    <h3 className="product-title">{product.name}</h3>

                    <p className="product-subtitle">
                      {product.short_tagline || product.category || 'Premium organic product'}
                    </p>

                    <p className="product-price">₹{product.price}</p>

                    <div className="product-actions">
                      <button
                        className={`product-btn ${addedId === product.id ? 'added' : ''} ${isOutOfStock ? 'disabled' : ''}`}
                        onClick={() => handleAddToCart(product)}
                        disabled={isOutOfStock}
                      >
                        {isOutOfStock
                          ? 'Out of Stock'
                          : addedId === product.id
                            ? 'Added ✓'
                            : 'Add to Cart'}
                      </button>

                      <Link to={`/product/${product.id}`} className="product-view-btn">
                        View
                      </Link>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </section>

      <Footer />
    </div>
  );
}

export default ShopPage;