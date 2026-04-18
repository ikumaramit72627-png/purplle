import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import ProductCard from '../components/ProductCard.jsx';
import SearchModal from '../components/SearchModal.jsx';
import StoreShell from '../components/StoreShell.jsx';
import { useShop } from '../context/ShopContext.jsx';
import '../styles/Wishlist.css';

export default function Wishlist() {
  const navigate = useNavigate();
  const [searchOpen, setSearchOpen] = useState(false);
  const { addToCart, wishlist } = useShop();

  return (
    <StoreShell onOpenSearch={() => setSearchOpen(true)} compact title="Wishlist">
      <section className="wishlist-page">
        <div className="wishlist-page__head">
          <div>
            <h1>Wishlist</h1>
            <p>{wishlist.length} saved beauty picks</p>
          </div>
          <button type="button" onClick={() => navigate('/')}>
            Back to store
          </button>
        </div>

        {wishlist.length === 0 ? (
          <div className="wishlist-empty-state">
            <div className="wishlist-empty-state__icon">Heart</div>
            <h2>No favourites yet</h2>
            <p>Tap the heart icon on any product card to save it for later.</p>
            <button type="button" onClick={() => navigate('/')}>
              Discover products
            </button>
          </div>
        ) : (
          <div className="wishlist-grid">
            {wishlist.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </section>

      <SearchModal
        isOpen={searchOpen}
        onClose={() => setSearchOpen(false)}
        onSelectProduct={(product) => addToCart(product)}
      />
    </StoreShell>
  );
}
