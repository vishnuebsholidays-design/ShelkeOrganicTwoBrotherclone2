import './HomePage.css';
import Header from '../components/Header';
import Footer from '../components/Footer';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useEffect, useMemo, useState } from 'react';
import axios from 'axios';
import WatchShopSection from '../components/WatchShopSection';

function HomePage() {
  const { addToCart } = useCart();
  const [watchVideos, setWatchVideos] = useState([]);
  const [activeVideo, setActiveVideo] = useState(null);

  useEffect(() => {
    fetchWatchVideos();
  }, []);

  const fetchWatchVideos = async () => {
    try {
      const response = await axios.get('http://localhost:5000/watch-videos');
      setWatchVideos(Array.isArray(response.data) ? response.data : []);
    } catch (error) {
      console.error('Watch videos fetch error:', error);
      setWatchVideos([]);
    }
  };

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
      {
        id: 'demo-5',
        title: 'Farm-life product demo',
        subtitle: 'From farmers to your kitchen.',
        video_url: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
        thumbnail_url: '',
        product_name: 'Date Palm Jaggery',
        product_price: 895,
        product_link: '/shop',
      },
    ];
  }, [watchVideos]);

  const featuredProducts = [
    {
      id: 101,
      name: 'A2 Desi Cow Ghee',
      tagline: 'Traditionally made, rich aroma',
      price: 1299,
      oldPrice: 1499,
      rating: 4.9,
      reviews: 428,
      badge: 'Best Seller',
    },
    {
      id: 102,
      name: 'Groundnut Oil',
      tagline: 'Cold pressed, pure and natural',
      price: 699,
      oldPrice: 799,
      rating: 4.8,
      reviews: 276,
      badge: 'Trending',
    },
    {
      id: 103,
      name: 'Wheat Atta',
      tagline: 'Fresh chakki atta',
      price: 399,
      oldPrice: 449,
      rating: 4.7,
      reviews: 193,
      badge: 'Must Try',
    },
    {
      id: 104,
      name: 'Jaggery Powder',
      tagline: 'Chemical-free sweetener',
      price: 249,
      oldPrice: 299,
      rating: 4.8,
      reviews: 158,
      badge: 'Healthy Pick',
    },
  ];

  const categories = [
    'Ghee',
    'Oil',
    'Atta',
    'Rice',
    'Spices',
    'Snacks',
    'Jaggery',
    'Gift Hampers',
  ];

  const mediaLogos = [
    'The Better India',
    'Economic Times',
    'Hindustan Times',
    'YourStory',
    'Forbes',
  ];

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
            <h2 className="section-title">Featured Products</h2>

            <Link to="/shop" className="btn btn--outline btn--small">
              View All
            </Link>
          </div>

          <div className="product-grid">
            {featuredProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onAdd={() =>
                  addToCart({
                    id: product.id,
                    name: product.name,
                    price: product.price,
                    image: '',
                    quantity: 1,
                  })
                }
              />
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
              <CategoryShowcaseCard
                key={item.title}
                title={item.title}
                subtitle={item.subtitle}
              />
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

      {activeVideo ? (
        <VideoModal video={activeVideo} onClose={() => setActiveVideo(null)} />
      ) : null}

      <Footer />
    </div>
  );
}

function getFullImageUrl(url) {
  if (!url) return '';
  return String(url).startsWith('http') ? url : `http://localhost:5000${url}`;
}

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

function ProductCard({ product, onAdd }) {
  return (
    <div className="product-card">
      <div className="product-card__image-wrap">
        <div className="product-card__image" />
        <span className="product-card__badge">{product.badge}</span>
      </div>

      <div className="product-card__body">
        <div className="product-card__rating">
          ★ {product.rating} ({product.reviews})
        </div>

        <h3 className="product-card__name">{product.name}</h3>
        <p className="product-card__tagline">{product.tagline}</p>

        <div className="product-card__price-row">
          <span className="product-card__price-new">₹{product.price}</span>
          <span className="product-card__price-old">₹{product.oldPrice}</span>
        </div>

        <button onClick={onAdd} className="product-card__button">
          Add to Cart
        </button>
      </div>
    </div>
  );
}

export default HomePage;
