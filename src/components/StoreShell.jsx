import { Link, useLocation, useNavigate } from 'react-router-dom';
import {
  FiHeart,
  FiMenu,
  FiPackage,
  FiSearch,
  FiShoppingBag,
  FiSmartphone
} from 'react-icons/fi';
import { useShop } from '../context/ShopContext.jsx';
import '../styles/StoreShell.css';

const topLinks = [
  { label: 'Download App', icon: FiSmartphone },
  { label: 'Support' },
  { label: 'Track Order', icon: FiPackage }
];

const navLinks = [
  'Shop Categories',
  'Brands',
  'Offers',
  'New',
  'Splurge',
  'Magazine',
  'Elite Offers'
];

const footerColumns = [
  {
    title: 'Shop',
    links: ['Makeup', 'Skin Care', 'Hair Care', 'Bath & Body', 'Fragrance']
  },
  {
    title: 'Popular Brands',
    links: ['Chemist at Play', 'Bare Anatomy', 'SunScoop', 'Good Vibes', 'Minimalist']
  },
  {
    title: 'Purplle',
    links: ['About Us', 'Elite', 'Careers', 'Press', 'Contact']
  },
  {
    title: 'Help',
    links: ['FAQs', 'Payments', 'Shipping', 'Returns', 'Track Order']
  }
];

export default function StoreShell({
  children,
  onOpenSearch,
  compact = false,
  title = 'Purplle'
}) {
  const navigate = useNavigate();
  const location = useLocation();
  const { cartCount, wishlist } = useShop();

  return (
    <div className={`store-shell ${compact ? 'is-compact' : ''}`}>
      <header className="store-header">
        <div className="promo-strip">
          <div className="promo-strip__message">
            <span className="promo-logo">p</span>
            <span>Flat Rs. 100 off on your first order!</span>
            <span className="promo-code">Use Code: APPFIRST</span>
          </div>
          <button type="button" className="promo-download">
            Download App
          </button>
        </div>

        <div className="utility-bar">
          <div className="utility-bar__spacer" />
          <div className="utility-links">
            {topLinks.map(({ label, icon: Icon }) => (
              <button key={label} type="button" className="utility-link">
                {Icon ? <Icon /> : null}
                <span>{label}</span>
              </button>
            ))}
          </div>
        </div>

        <div className="main-nav">
          <Link to="/" className="brand-lockup" aria-label="Purplle home">
            <span className="brand-lockup__name">purplle</span>
            <span className="brand-lockup__elite">Join elite</span>
          </Link>

          <nav className="main-nav__links" aria-label={title}>
            {navLinks.map((item) => (
              <a key={item} href="#!" className="main-nav__link">
                {item}
              </a>
            ))}
          </nav>

          <div className="main-nav__actions">
            <button
              type="button"
              className="nav-icon"
              aria-label="Search"
              onClick={onOpenSearch}
            >
              <FiSearch />
            </button>
            <button
              type="button"
              className={`nav-icon ${location.pathname === '/wishlist' ? 'is-active' : ''}`}
              aria-label="Wishlist"
              onClick={() => navigate('/wishlist')}
            >
              <FiHeart />
              {wishlist.length > 0 ? (
                <span className="nav-icon__badge">{wishlist.length}</span>
              ) : null}
            </button>
            <button
              type="button"
              className={`nav-icon ${location.pathname === '/cart' ? 'is-active' : ''}`}
              aria-label="Bag"
              onClick={() => navigate('/cart')}
            >
              <FiShoppingBag />
              {cartCount > 0 ? (
                <span className="nav-icon__badge">{cartCount}</span>
              ) : null}
            </button>
            <button type="button" className="nav-icon" aria-label="Menu">
              <FiMenu />
            </button>
          </div>
        </div>
      </header>

      <main className="store-content">{children}</main>

      <footer className="store-footer">
        <div className="store-footer__grid">
          {footerColumns.map((column) => (
            <section key={column.title}>
              <h3>{column.title}</h3>
              <ul>
                {column.links.map((link) => (
                  <li key={link}>
                    <a href="#!">{link}</a>
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>
        <div className="store-footer__bottom">
          <p>For the fun side of beauty. Fast delivery, curated picks, and real savings.</p>
          <span>Purplle Clone Experience</span>
        </div>
      </footer>
    </div>
  );
}
