import { useMemo, useRef, useState } from 'react';
import { FiChevronDown, FiSliders } from 'react-icons/fi';
import ProductCard from '../components/ProductCard.jsx';
import SearchModal from '../components/SearchModal.jsx';
import StoreShell from '../components/StoreShell.jsx';
import { useShop } from '../context/ShopContext.jsx';
import {
  brands,
  categories,
  ingredientOptions,
  priceOptions,
  products,
  rangeOptions,
  spotlightCategories
} from '../data/products.js';
import '../styles/Products.css';

export default function Products() {
  const { addToCart } = useShop();
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedBrand, setSelectedBrand] = useState('All');
  const [selectedPrice, setSelectedPrice] = useState('All');
  const [selectedIngredient, setSelectedIngredient] = useState('All');
  const [selectedRange, setSelectedRange] = useState('All');
  const [sortBy, setSortBy] = useState('relevance');
  const [searchOpen, setSearchOpen] = useState(false);
  const [toast, setToast] = useState('');
  const toastTimer = useRef();

  const filteredProducts = useMemo(() => {
    return products.filter((product) => {
      const categoryMatch = selectedCategory === 'All' || product.category === selectedCategory;
      const brandMatch = selectedBrand === 'All' || product.brand === selectedBrand;
      const ingredientMatch =
        selectedIngredient === 'All' || product.activeIngredient === selectedIngredient;
      const rangeMatch = selectedRange === 'All' || product.range === selectedRange;

      let priceMatch = true;
      switch (selectedPrice) {
        case 'Under Rs. 300':
          priceMatch = product.price < 300;
          break;
        case 'Rs. 300 - Rs. 499':
          priceMatch = product.price >= 300 && product.price <= 499;
          break;
        case 'Rs. 500 - Rs. 799':
          priceMatch = product.price >= 500 && product.price <= 799;
          break;
        case 'Rs. 800+':
          priceMatch = product.price >= 800;
          break;
        default:
          priceMatch = true;
      }

      return categoryMatch && brandMatch && ingredientMatch && rangeMatch && priceMatch;
    });
  }, [
    selectedBrand,
    selectedCategory,
    selectedIngredient,
    selectedPrice,
    selectedRange
  ]);

  const sortedProducts = useMemo(() => {
    const list = [...filteredProducts];

    switch (sortBy) {
      case 'price-low':
        return list.sort((a, b) => a.price - b.price);
      case 'price-high':
        return list.sort((a, b) => b.price - a.price);
      case 'rating':
        return list.sort((a, b) => b.rating - a.rating);
      case 'discount':
        return list.sort(
          (a, b) =>
            b.originalPrice - b.price - (a.originalPrice - a.price)
        );
      default:
        return list.sort((a, b) => b.reviews - a.reviews);
    }
  }, [filteredProducts, sortBy]);

  const triggerToast = (message) => {
    setToast(message);
    window.clearTimeout(toastTimer.current);
    toastTimer.current = window.setTimeout(() => setToast(''), 2600);
  };

  return (
    <StoreShell onOpenSearch={() => setSearchOpen(true)}>
      <section className="hero-panel">
        <div className="hero-panel__image" />
        <div className="hero-panel__copy">
          <div className="hero-panel__logos">
            <span>BARE ANATOMY</span>
            <span className="hero-panel__divider" />
            <span>Chemist at Play</span>
          </div>
          <div className="hero-panel__offer-card">
            <p>Get a free gift on every order</p>
            <span>Buy 2, get flat 25% off</span>
          </div>
        </div>
      </section>

      <section className="catalog-intro">
        <h1>Best Of Chemist At Play, Bare Anatomy And SunScoop</h1>
        <p>Showing {sortedProducts.length} products</p>
      </section>

      <section className="spotlight-scroller" aria-label="Popular categories">
        {spotlightCategories.map((item) => (
          <button
            key={item}
            type="button"
            className={`spotlight-chip ${selectedCategory === item ? 'is-active' : ''}`}
            onClick={() =>
              setSelectedCategory(categories.some((category) => category.name === item) ? item : 'All')
            }
          >
            {item}
          </button>
        ))}
      </section>

      <section className="filters-bar">
        <div className="filter-select">
          <label>Categories</label>
          <div className="filter-select__wrap">
            <select value={selectedCategory} onChange={(event) => setSelectedCategory(event.target.value)}>
              {categories.map((option) => (
                <option key={option.id} value={option.name}>
                  {option.name}
                </option>
              ))}
            </select>
            <FiChevronDown />
          </div>
        </div>

        <div className="filter-select">
          <label>Brands</label>
          <div className="filter-select__wrap">
            <select value={selectedBrand} onChange={(event) => setSelectedBrand(event.target.value)}>
              {brands.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>
            <FiChevronDown />
          </div>
        </div>

        <div className="filter-select">
          <label>Price Range</label>
          <div className="filter-select__wrap">
            <select value={selectedPrice} onChange={(event) => setSelectedPrice(event.target.value)}>
              {priceOptions.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>
            <FiChevronDown />
          </div>
        </div>

        <div className="filter-select">
          <label>Active Ingredients</label>
          <div className="filter-select__wrap">
            <select
              value={selectedIngredient}
              onChange={(event) => setSelectedIngredient(event.target.value)}
            >
              {ingredientOptions.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>
            <FiChevronDown />
          </div>
        </div>

        <div className="filter-select">
          <label>Range</label>
          <div className="filter-select__wrap">
            <select value={selectedRange} onChange={(event) => setSelectedRange(event.target.value)}>
              {rangeOptions.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>
            <FiChevronDown />
          </div>
        </div>

        <button type="button" className="more-filters-button">
          <FiSliders />
          More filter options
        </button>

        <div className="filter-select filter-select--sort">
          <label>Sort By</label>
          <div className="filter-select__wrap">
            <select value={sortBy} onChange={(event) => setSortBy(event.target.value)}>
              <option value="relevance">Relevance</option>
              <option value="price-low">Price: Low to High</option>
              <option value="price-high">Price: High to Low</option>
              <option value="rating">Highest Rated</option>
              <option value="discount">Biggest Discount</option>
            </select>
            <FiChevronDown />
          </div>
        </div>
      </section>

      <section className="products-section">
        <div className="products-section__header">
          <div>
            <strong>Trending Now</strong>
            <p>Purplle-picked essentials with app-first offers.</p>
          </div>
        </div>

        <div className="products-grid">
          {sortedProducts.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onAddToCart={(item) => triggerToast(`${item.name} added to bag`)}
            />
          ))}
        </div>
      </section>

      <SearchModal
        isOpen={searchOpen}
        onClose={() => setSearchOpen(false)}
        onSelectProduct={(item) => {
          addToCart(item);
          triggerToast(`${item.name} added to bag`);
        }}
      />

      {toast ? <div className="toast-notification">{toast}</div> : null}
    </StoreShell>
  );
}
