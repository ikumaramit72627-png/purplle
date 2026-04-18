import { useMemo, useState } from 'react';
import { FiArrowRight, FiClock, FiSearch, FiX } from 'react-icons/fi';
import { products } from '../data/products.js';
import { formatPrice } from '../utils/format.js';
import '../styles/SearchModal.css';

const trendingSearches = ['body wash', 'sunscreen', 'lipstick', 'vitamin c', 'hair mask'];

export default function SearchModal({ isOpen, onClose, onSelectProduct }) {
  const [searchQuery, setSearchQuery] = useState('');

  const results = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    if (!query) return [];

    return products
      .filter((product) =>
        [product.name, product.brand, product.category, product.activeIngredient]
          .join(' ')
          .toLowerCase()
          .includes(query)
      )
      .slice(0, 8);
  }, [searchQuery]);

  const handleSelect = (product) => {
    onSelectProduct?.(product);
    setSearchQuery('');
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="search-modal-overlay" onClick={onClose}>
      <div className="search-modal" onClick={(event) => event.stopPropagation()}>
        <div className="search-modal-header">
          <div className="search-modal-input">
            <FiSearch />
            <input
              type="text"
              value={searchQuery}
              onChange={(event) => setSearchQuery(event.target.value)}
              placeholder="Search for lipstick, sunscreen, serum..."
              autoFocus
            />
          </div>
          <button type="button" className="close-btn" onClick={onClose} aria-label="Close search">
            <FiX />
          </button>
        </div>

        {!searchQuery.trim() ? (
          <div className="search-empty-state">
            <h3>Trending on Purplle</h3>
            <div className="search-trending-list">
              {trendingSearches.map((term) => (
                <button
                  key={term}
                  type="button"
                  className="search-trending-pill"
                  onClick={() => setSearchQuery(term)}
                >
                  <FiClock />
                  {term}
                </button>
              ))}
            </div>
          </div>
        ) : (
          <div className="search-results">
            {results.length ? (
              results.map((product) => (
                <button
                  key={product.id}
                  type="button"
                  className="result-item"
                  onClick={() => handleSelect(product)}
                >
                  <img src={product.image} alt={product.name} />
                  <div className="result-info">
                    <p className="result-brand">{product.brand}</p>
                    <p className="result-name">{product.name}</p>
                    <p className="result-price">{formatPrice(product.price)}</p>
                  </div>
                  <FiArrowRight className="result-arrow" />
                </button>
              ))
            ) : (
              <div className="no-results">
                <p>No products matched that search.</p>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
