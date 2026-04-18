import { FiHeart, FiShoppingBag, FiStar } from 'react-icons/fi';
import { useShop } from '../context/ShopContext.jsx';
import { formatPrice } from '../utils/format.js';
import '../styles/ProductCard.css';

export default function ProductCard({ product, onAddToCart }) {
  const { addToCart, toggleWishlist, isInWishlist } = useShop();
  const inWishlist = isInWishlist(product.id);

  const handleAddToCart = () => {
    addToCart(product);
    onAddToCart?.(product);
  };

  return (
    <article className="product-card">
      <div className="product-card__media">
        <img src={product.image} alt={product.name} loading="lazy" />
        <div className="product-card__overlay">
          <span className="product-card__badge">{product.badge}</span>
          <button
            type="button"
            className={`product-card__wishlist ${inWishlist ? 'is-active' : ''}`}
            aria-label={inWishlist ? 'Remove from wishlist' : 'Add to wishlist'}
            onClick={() => toggleWishlist(product)}
          >
            <FiHeart />
          </button>
        </div>
      </div>

      <div className="product-card__body">
        <div className="product-card__brand-row">
          <span className="product-card__brand">{product.brand}</span>
          <span className="product-card__rating">
            <FiStar />
            {product.rating.toFixed(1)}
          </span>
        </div>

        <h3>{product.name}</h3>
        <p className="product-card__meta">
          {product.range} • {product.activeIngredient}
        </p>

        <div className="product-card__prices">
          <strong>{formatPrice(product.price)}</strong>
          <span>{formatPrice(product.originalPrice)}</span>
          <em>{product.discount}</em>
        </div>

        <p className="product-card__offers">{product.offerCount} offers available</p>

        <button type="button" className="product-card__cta" onClick={handleAddToCart}>
          <FiShoppingBag />
          Add to bag
        </button>
      </div>
    </article>
  );
}
