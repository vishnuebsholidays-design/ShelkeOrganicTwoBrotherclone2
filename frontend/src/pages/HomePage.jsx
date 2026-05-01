import './HomePage.css';
import Header from '../components/Header';
import Footer from '../components/Footer';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useEffect, useMemo, useState } from 'react';
import axios from 'axios';

const API = 'http://localhost:5000';

const categoryMenuItems = [
  { label: 'Oil', icon: 'Oil', link: '/shop?category=Oil' },
  { label: 'Rice', icon: 'Rice', link: '/shop?category=Rice' },
  { label: 'Jaggery', icon: 'Jag', link: '/shop?category=Jaggery' },
  { label: 'Spices', icon: 'Sp', link: '/shop?category=Spices' },
  { label: 'Immunity', icon: 'Im', link: '/shop?category=Immunity' },
  { label: 'Breakfast & Snacks', icon: 'Sn', link: '/shop?category=Snacks' },
  { label: 'Grains & Pulses', icon: 'Gr', link: '/shop?category=Grains' },
];

const concernMenuItems = [
  { label: 'Diabetes', icon: 'D', link: '/shop?concern=Diabetes' },
  { label: 'Gut Health', icon: 'G', link: '/shop?concern=Gut Health' },
  { label: 'Immunity', icon: 'I', link: '/shop?concern=Immunity' },
  { label: 'Weight Loss', icon: 'W', link: '/shop?concern=Weight Loss' },
];

const farmLifePrimary = [
  { label: 'Founders & Team', link: '/about' },
  { label: 'Media Recognition', link: '/media' },
  { label: 'Traceability', link: '/traceability' },
  { label: 'Health of People & Planet', link: '/sustainability' },
  { label: 'Team on ground', link: '/team' },
];

const farmLifeSecondary = [
  { label: 'Farm Visit', link: '/farm-visit' },
  { label: 'Events', link: '/events' },
  { label: 'Quality Assurance', link: '/quality' },
  { label: 'Testimonials', link: '/testimonials' },
  { label: 'Our Philosophy', link: '/philosophy' },
  { label: 'Lab Reports', link: '/lab-reports' },
  { label: 'Our Team', link: '/team' },
  { label: 'CSR Initiatives', link: '/csr' },
  { label: 'Blogs', link: '/blogs' },
  { label: 'Farmers Market', link: '/farmers-market' },
];

const customerMenuItems = [
  { label: 'Track Order', link: '/track-order' },
  { label: 'Contact Us', link: '/contact' },
  { label: 'Refund & Cancellation Policy', link: '/refund-policy' },
  { label: 'Shipping & Delivery Policy', link: '/shipping-policy' },
];


/**
 * HomePage
 *
 * Purpose:
 * - Complete customer home page.
 * - Featured Products are fetched from Admin Product Management.
 * - Featured Products show real images from backend / external image URLs.
 * - Featured Products section is placed above Watch & Shop.
 */
function HomePage() {
  const { addToCart } = useCart();

  const [watchVideos, setWatchVideos] = useState([]);
  const [featuredProducts, setFeaturedProducts] = useState([]);
  const [activeVideo, setActiveVideo] = useState(null);
  const [addedId, setAddedId] = useState(null);

  useEffect(() => {
    fetchWatchVideos();
    fetchFeaturedProducts();
  }, []);

  /**
   * Fetch Watch & Shop videos from backend.
   */
  const fetchWatchVideos = async () => {
    try {
      const response = await axios.get(`${API}/watch-videos`);
      setWatchVideos(Array.isArray(response.data) ? response.data : []);
    } catch (error) {
      console.error('Watch videos fetch error:', error);
      setWatchVideos([]);
    }
  };

  /**
   * Fetch products from admin-managed products API.
   * Only first 4 in-stock products are shown on home page.
   */
  const fetchFeaturedProducts = async () => {
    try {
      const response = await axios.get(`${API}/products`);
      const list = Array.isArray(response.data) ? response.data : [];

      setFeaturedProducts(
        list
          .filter((p) => Number(p.stock || 0) > 0)
          .slice(0, 4)
          .map((p) => ({
            id: p.id,
            name: p.name,
            tagline: p.short_tagline || p.category || 'Premium quality product',
            price: Number(p.price || 0),
            rating: p.rating || '4.9',
            reviews: p.review_count || p.reviews || 0,
            badge: p.badge || 'Featured',
            variant: p.variant_info || p.variant || 'Default',
            image: p.image || p.image_url || p.thumbnail_url || '',
          }))
      );
    } catch (error) {
      console.error('Featured products fetch error:', error);
      setFeaturedProducts([]);
    }
  };

  /**
   * Video fallback data.
   */
  const displayVideos = useMemo(() => {
    if (watchVideos.length > 0) return watchVideos;

    return [
      {
        id: 'demo-1',
        title: "There's a story behind every product",
        subtitle: 'Watch farm stories and shop directly.',
        video_url: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
        thumbnail_url: '',
        product_name: 'Khapli Atta',
        product_price: 425,
        product_link: '/shop',
      },
      {
        id: 'demo-2',
        title: 'Traditional A2 Ghee Process',
        subtitle: 'Pure, slow-made and farm sourced.',
        video_url: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
        thumbnail_url: '',
        product_name: 'A2 Gir Cow Ghee',
        product_price: 935,
        product_link: '/shop',
      },
      {
        id: 'demo-3',
        title: 'Why customers choose real food',
        subtitle: 'Better ingredients, better everyday meals.',
        video_url: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
        thumbnail_url: '',
        product_name: 'Groundnut Oil',
        product_price: 425,
        product_link: '/shop',
      },
      {
        id: 'demo-4',
        title: 'Fresh seasonal wellness product',
        subtitle: 'Amlaprash and natural immunity support.',
        video_url: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
        thumbnail_url: '',
        product_name: 'Amlaprash',
        product_price: 675,
        product_link: '/shop',
      },
    ];
  }, [watchVideos]);

  /**
   * Add product to cart with visible button feedback.
   */
  const handleAddFeaturedProduct = (product) => {
    addToCart({
      id: product.id,
      name: product.name,
      price: product.price,
      image: product.image,
      quantity: 1,
    });

    setAddedId(product.id);
    setTimeout(() => setAddedId(null), 1000);
  };

  const categories = ['Ghee', 'Oil', 'Atta', 'Rice', 'Spices', 'Snacks', 'Jaggery', 'Gift Hampers'];

  const mediaLogos = ['The Better India', 'Economic Times', 'Hindustan Times', 'YourStory', 'Forbes'];

  const collectionCards = [
    {
      title: 'Summer Essentials',
      text: 'Cooling pantry essentials for everyday healthy meals.',
      link: '/shop',
    },
    {
      title: 'Membership Deals',
      text: 'Special prices and rewards for regular customers.',
      link: '/membership',
    },
    {
      title: 'New Launches',
      text: 'Fresh arrivals with premium quality and authentic sourcing.',
      link: '/shop',
    },
  ];

  const categoryShowcase = [
    {
      title: 'Pure Ghee Collection',
      subtitle: 'Traditional bilona style richness for daily nutrition.',
    },
    {
      title: 'Cold Pressed Oils',
      subtitle: 'Naturally extracted oils with original aroma and taste.',
    },
    {
      title: 'Stone Ground Atta',
      subtitle: 'Wholesome flour for soft rotis and healthy meals.',
    },
  ];

  return (
    <div className="homepage">
      <Header />

      <section className="home-hero">
        <div className="home-container home-hero__inner">
          <div className="home-hero__left">
            <div className="home-hero__eyebrow">Pure • Organic • Farmer Sourced</div>

            <h1 className="home-hero__title">
              Healthy Food,
              <br />
              Straight From
              <br />
              The Farm
            </h1>

            <p className="home-hero__subtitle">
              Discover naturally grown essentials made with traditional methods,
              honest ingredients, and trusted sourcing.
            </p>

            <div className="home-hero__actions">
              <Link to="/shop" className="btn btn--primary">
                Shop Now
              </Link>

              <Link to="/membership" className="btn btn--outline">
                Join Membership
              </Link>
            </div>

            <div className="home-hero__stats">
              <HeroStat title="100%" value="Natural" />
              <HeroStat title="Lab" value="Tested" />
              <HeroStat title="Direct" value="Farmer" />
            </div>
          </div>

          <div className="home-hero__right">
            <div className="home-hero__image-card">
              <div className="home-hero__image-placeholder">Premium Banner</div>
            </div>
          </div>
        </div>
      </section>

      <section className="home-section home-section--tight">
        <div className="home-container">
          <div className="category-shortcuts">
            {categories.map((category) => (
              <Link key={category} to="/shop" className="category-shortcut">
                <span className="category-shortcut__icon" />
                <span>{category}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="home-section">
        <div className="home-container">
          <div className="section-header">
            <h2 className="section-title">Featured Products</h2>

            <Link to="/shop" className="btn btn--outline btn--small">
              View All
            </Link>
          </div>

          {featuredProducts.length === 0 ? (
            <div className="shop-empty-box">No featured products found.</div>
          ) : (
            <div className="product-grid">
              {featuredProducts.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  isAdded={addedId === product.id}
                  onAdd={() => handleAddFeaturedProduct(product)}
                />
              ))}
            </div>
          )}
        </div>
      </section>

      <section className="watch-shop-section">
        <div className="home-container">
          <div className="watch-shop-heading">
            <div>
              <span className="watch-shop-kicker">Watch & Shop</span>
              <h2>It Takes A Village To Make Good Food</h2>
              <p>Explore product stories, farm demos and shop directly from videos.</p>
            </div>

            <Link to="/shop" className="btn btn--outline btn--small">
              Shop All
            </Link>
          </div>

          <div className="watch-shop-row">
            {displayVideos.map((video) => (
              <WatchShopCard
                key={video.id}
                video={video}
                onPlay={() => setActiveVideo(video)}
              />
            ))}
          </div>
        </div>
      </section>

      <section className="home-section">
        <div className="home-container">
          <div className="section-header">
            <h2 className="section-title">Shop By Concern</h2>
          </div>

          <div className="concern-grid">
            <ConcernCard title="Diabetes Care" subtitle="Better everyday choices" />
            <ConcernCard title="Weight Loss" subtitle="Light and clean eating" />
            <ConcernCard title="Gut Health" subtitle="Balanced digestion support" />
            <ConcernCard title="Immunity Boost" subtitle="Strong natural nutrition" />
          </div>
        </div>
      </section>

      <section className="home-section">
        <div className="home-container">
          <div className="offer-grid">
            {collectionCards.map((item) => (
              <OfferCard key={item.title} title={item.title} text={item.text} link={item.link} />
            ))}
          </div>
        </div>
      </section>

      <section className="home-section">
        <div className="home-container">
          <div className="section-header">
            <h2 className="section-title">Shop Popular Categories</h2>
          </div>

          <div className="showcase-grid">
            {categoryShowcase.map((item) => (
              <CategoryShowcaseCard key={item.title} title={item.title} subtitle={item.subtitle} />
            ))}
          </div>
        </div>
      </section>

      <section className="home-story">
        <div className="home-container home-story__inner">
          <div className="home-story__left">
            <div className="home-story__eyebrow">Our Story</div>
            <h2 className="section-title section-title--left">From Farmers To Your Home</h2>

            <p className="home-story__text">
              We work directly with farmers to bring pure, chemical-free food.
              Every product is traceable, lab-tested, and prepared using methods
              that protect nutrition, flavour, and trust.
            </p>
          </div>

          <div className="home-story__right">
            <div className="story-grid">
              <StoryPoint text="100% Traceable Products" />
              <StoryPoint text="Lab Tested Quality" />
              <StoryPoint text="Direct Farmer Sourcing" />
              <StoryPoint text="No Chemicals" />
            </div>
          </div>
        </div>
      </section>

      <section className="home-section">
        <div className="home-container">
          <div className="section-header">
            <h2 className="section-title">Featured In</h2>
          </div>

          <div className="media-logo-grid">
            {mediaLogos.map((logo) => (
              <div key={logo} className="media-logo-card">
                {logo}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="home-section">
        <div className="home-container">
          <div className="section-header">
            <h2 className="section-title">What Customers Say</h2>
          </div>

          <div className="testimonial-grid">
            <TestimonialCard
              name="Rohit Sharma"
              text="Best organic products I’ve used. Quality is top class and delivery experience was smooth."
            />
            <TestimonialCard
              name="Priya Deshmukh"
              text="Feels like real village food. The taste and authenticity are clearly different."
            />
            <TestimonialCard
              name="Amit Patil"
              text="Packaging, service, and taste are all excellent. Will keep ordering regularly."
            />
          </div>
        </div>
      </section>

      {activeVideo ? <VideoModal video={activeVideo} onClose={() => setActiveVideo(null)} /> : null}

      <Footer />
    </div>
  );
}

/**
 * Converts product image path into full usable image URL.
 *
 * Supports:
 * - Full external URL
 * - /uploads/image.jpg
 * - uploads/image.jpg
 *
 * @param {string} url Product image path.
 * @returns {string} Full image URL.
 */
function getFullImageUrl(url) {
  if (!url) return '';

  const image = String(url).trim();

  if (!image) return '';
  if (image.startsWith('http')) return image;
  if (image.startsWith('/uploads')) return `${API}${image}`;
  if (image.startsWith('uploads')) return `${API}/${image}`;

  return image;
}

/**
 * Converts YouTube watch/share URLs into embed URL.
 *
 * @param {string} url Video URL.
 * @returns {string} Embed-ready URL.
 */
function getVideoEmbedUrl(url) {
  if (!url) return '';

  if (url.includes('youtube.com/embed/')) return url;

  if (url.includes('youtube.com/watch?v=')) {
    const id = url.split('v=')[1]?.split('&')[0];
    return id ? `https://www.youtube.com/embed/${id}` : url;
  }

  if (url.includes('youtu.be/')) {
    const id = url.split('youtu.be/')[1]?.split('?')[0];
    return id ? `https://www.youtube.com/embed/${id}` : url;
  }

  return url;
}

/**
 * Featured product card.
 *
 * Shows real product image from admin product management.
 */
function ProductCard({ product, onAdd, isAdded }) {
  const imageSrc = getFullImageUrl(product.image);

  return (
    <div className="product-card">
      <Link to={`/product/${product.id}`} className="product-card__image-wrap">
        {imageSrc ? (
          <img className="product-card__img" src={imageSrc} alt={product.name} />
        ) : (
          <div className="product-card__image" />
        )}

        {product.badge ? <span className="product-card__badge">{product.badge}</span> : null}

        <span className="product-card__wishlist">♡</span>
      </Link>

      <div className="product-card__body">
        <div className="product-card__name-price">
          <h3 className="product-card__name">{product.name}</h3>
          <strong className="product-card__price-new">₹{product.price}</strong>
        </div>

        <p className="product-card__tagline">{product.tagline}</p>

        <div className="product-card__rating">
          <span>★★★★★</span>
          <b>{product.rating}</b>
          <small>| {product.reviews} Reviews</small>
        </div>

        <select className="product-card__variant" defaultValue={product.variant || 'Default'}>
          <option>{product.variant || 'Default'}</option>
        </select>
      </div>

      <button
        type="button"
        onClick={onAdd}
        className={`product-card__button ${isAdded ? 'is-added' : ''}`}
      >
        {isAdded ? 'ADDED ✓' : 'ADD TO CART'}
      </button>
    </div>
  );
}

/**
 * Watch & Shop video card.
 */
function WatchShopCard({ video, onPlay }) {
  const productLink = video.product_link || (video.product_id ? `/product/${video.product_id}` : '/shop');

  return (
    <div className="watch-card">
      <button type="button" className="watch-card__media" onClick={onPlay}>
        {video.thumbnail_url ? (
          <img src={getFullImageUrl(video.thumbnail_url)} alt={video.title} />
        ) : (
          <div className="watch-card__placeholder">{video.title}</div>
        )}

        <span className="watch-card__play">▶</span>
      </button>

      <Link to={productLink} className="watch-card__product">
        <span className="watch-card__product-img">
          {video.product_image ? (
            <img src={getFullImageUrl(video.product_image)} alt={video.product_name} />
          ) : null}
        </span>

        <span>
          <strong>{video.product_name || 'Shop Product'}</strong>
          {video.product_price ? <small>₹{video.product_price}</small> : <small>View details</small>}
        </span>
      </Link>
    </div>
  );
}

/**
 * Video popup modal.
 */
function VideoModal({ video, onClose }) {
  const embedUrl = getVideoEmbedUrl(video.video_url);
  const isMp4 = embedUrl.toLowerCase().includes('.mp4');

  return (
    <div className="video-modal">
      <div className="video-modal__box">
        <button className="video-modal__close" type="button" onClick={onClose}>
          ×
        </button>

        {isMp4 ? (
          <video controls autoPlay src={embedUrl} />
        ) : (
          <iframe
            src={embedUrl}
            title={video.title}
            allow="autoplay; encrypted-media; picture-in-picture"
            allowFullScreen
          />
        )}

        <div className="video-modal__content">
          <h3>{video.title}</h3>
          <p>{video.subtitle}</p>
        </div>
      </div>
    </div>
  );
}


function HomeMegaMenu() {
  return (
    <nav className="home-mega-nav" aria-label="Main shopping menu">
      <div className="home-mega-nav__ticker">
        <span>Big Savings Alert! Get 10% OFF on orders above Rs.3000 | Use code - TBOF10</span>
        <span>Enjoy Free Shipping on order above Rs.1499 | Shop Now</span>
        <span>So many perks await! Membership now LIVE</span>
      </div>

      <div className="home-mega-nav__bar home-container">
        <Link to="/shop?category=Ghee" className="mega-nav-link mega-nav-link--quick">GHEE</Link>
        <Link to="/shop?category=Atta" className="mega-nav-link mega-nav-link--quick">ATTA</Link>

        <div className="mega-nav-item mega-nav-item--wide">
          <button type="button" className="mega-nav-link">SHOP BY CATEGORY <span>⌄</span></button>
          <div className="mega-dropdown mega-dropdown--category">
            <div className="mega-category-grid">
              {categoryMenuItems.map((item) => (
                <Link key={item.label} to={item.link} className="mega-category-card">
                  <span className="mega-category-card__icon">{item.icon}</span>
                  <strong>{item.label}</strong>
                </Link>
              ))}
            </div>
            <Link to="/shop" className="mega-shop-all">SHOP ALL</Link>
            <div className="mega-wave" />
          </div>
        </div>

        <Link to="/membership" className="mega-nav-link mega-nav-link--join">JOIN <span>COLLECTIVE</span></Link>

        <div className="mega-nav-item">
          <button type="button" className="mega-nav-link">SHOP BY CONCERN <span>⌄</span></button>
          <div className="mega-dropdown mega-dropdown--concern">
            {concernMenuItems.map((item) => (
              <Link key={item.label} to={item.link} className="mega-concern-link">
                <span>{item.icon}</span>
                <strong>{item.label}</strong>
              </Link>
            ))}
            <div className="mega-wave" />
          </div>
        </div>

        <div className="mega-nav-item mega-nav-item--farm">
          <button type="button" className="mega-nav-link">FARM LIFE <span>⌄</span></button>
          <div className="mega-dropdown mega-dropdown--farm">
            <div className="mega-farm-primary">
              {farmLifePrimary.map((item) => <Link key={item.label} to={item.link}>{item.label}</Link>)}
            </div>
            <div className="mega-farm-secondary">
              {farmLifeSecondary.map((item) => <Link key={item.label} to={item.link}>{item.label}</Link>)}
            </div>
            <div className="mega-farm-image">Farm Life</div>
            <div className="mega-wave" />
          </div>
        </div>

        <div className="mega-nav-item mega-nav-item--customer">
          <button type="button" className="mega-nav-link">CUSTOMERS <span>⌄</span></button>
          <div className="mega-dropdown mega-dropdown--customer">
            {customerMenuItems.map((item) => (
              <Link key={item.label} to={item.link}>{item.label}</Link>
            ))}
            <div className="mega-wave" />
          </div>
        </div>
      </div>
    </nav>
  );
}

function HeroStat({ title, value }) {
  return (
    <div className="hero-stat">
      <div className="hero-stat__value">{value}</div>
      <div className="hero-stat__title">{title}</div>
    </div>
  );
}

function ConcernCard({ title, subtitle }) {
  return (
    <div className="concern-card">
      <div className="concern-card__image" />
      <h4 className="concern-card__title">{title}</h4>
      <p className="concern-card__subtitle">{subtitle}</p>
    </div>
  );
}

function OfferCard({ title, text, link }) {
  return (
    <div className="offer-card">
      <div className="offer-card__eyebrow">Special Collection</div>
      <h3 className="offer-card__title">{title}</h3>
      <p className="offer-card__text">{text}</p>
      <Link to={link || '/shop'} className="offer-card__link">
        Explore
      </Link>
    </div>
  );
}

function CategoryShowcaseCard({ title, subtitle }) {
  return (
    <div className="showcase-card">
      <div className="showcase-card__image" />
      <div className="showcase-card__body">
        <h3 className="showcase-card__title">{title}</h3>
        <p className="showcase-card__subtitle">{subtitle}</p>
        <Link to="/shop" className="showcase-card__link">
          Shop Collection
        </Link>
      </div>
    </div>
  );
}

function StoryPoint({ text }) {
  return <div className="story-point">{text}</div>;
}

function TestimonialCard({ name, text }) {
  return (
    <div className="testimonial-card">
      <div className="testimonial-card__quote">“</div>
      <p className="testimonial-card__text">{text}</p>
      <h4 className="testimonial-card__name">— {name}</h4>
    </div>
  );
}

export default HomePage;