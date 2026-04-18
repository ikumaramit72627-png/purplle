import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { FiMinus, FiPlus, FiShield, FiTruck } from 'react-icons/fi';
import SearchModal from '../components/SearchModal.jsx';
import StoreShell from '../components/StoreShell.jsx';
import { useShop } from '../context/ShopContext.jsx';
import { formatPrice } from '../utils/format.js';
import '../styles/Cart.css';

export default function Cart() {
  const navigate = useNavigate();
  const [searchOpen, setSearchOpen] = useState(false);
  const {
    addToCart,
    cart,
    deliveryFee,
    discount,
    payableTotal,
    removeFromCart,
    subtotal,
    updateCartQuantity
  } = useShop();

  return (
    <StoreShell onOpenSearch={() => setSearchOpen(true)} compact title="Shopping bag">
      <section className="cart-page">
        <div className="cart-page__head">
          <div>
            <h1>Shopping Bag</h1>
            <p>{cart.length ? `${cart.length} products saved in your bag` : 'Your bag is empty'}</p>
          </div>
          <button type="button" className="cart-back-link" onClick={() => navigate('/')}>
            Continue shopping
          </button>
        </div>

        {cart.length === 0 ? (
          <div className="cart-empty-state">
            <div className="cart-empty-state__icon">Bag</div>
            <h2>Your bag is waiting</h2>
            <p>Add products from the home page and they will appear here instantly.</p>
            <button type="button" onClick={() => navigate('/')}>
              Explore products
            </button>
          </div>
        ) : (
          <div className="cart-layout">
            <div className="cart-items-panel">
              {cart.map((item) => (
                <article key={item.id} className="cart-item-card">
                  <img src={item.image} alt={item.name} />

                  <div className="cart-item-card__content">
                    <div className="cart-item-card__top">
                      <div>
                        <span className="cart-item-card__brand">{item.brand}</span>
                        <h3>{item.name}</h3>
                        <p>{item.range}</p>
                      </div>

                      <button type="button" className="cart-item-card__remove" onClick={() => removeFromCart(item.id)}>
                        Remove
                      </button>
                    </div>

                    <div className="cart-item-card__bottom">
                      <div className="cart-item-card__price">
                        <strong>{formatPrice(item.price)}</strong>
                        <span>{formatPrice(item.originalPrice)}</span>
                      </div>

                      <div className="cart-item-card__controls">
                        <button type="button" onClick={() => updateCartQuantity(item.id, item.quantity - 1)}>
                          <FiMinus />
                        </button>
                        <span>{item.quantity}</span>
                        <button type="button" onClick={() => updateCartQuantity(item.id, item.quantity + 1)}>
                          <FiPlus />
                        </button>
                      </div>

                      <div className="cart-item-card__line-total">
                        {formatPrice(item.price * item.quantity)}
                      </div>
                    </div>
                  </div>
                </article>
              ))}
            </div>

            <aside className="cart-summary-card">
              <div className="cart-summary-card__banner">
                <FiTruck />
                <span>Free shipping on every order</span>
              </div>

              <div className="cart-summary-card__banner is-secondary">
                <FiShield />
                <span>100% genuine products guaranteed</span>
              </div>

              <div className="cart-summary-card__section">
                <h2>Price Details</h2>
                <div className="summary-row">
                  <span>Subtotal</span>
                  <span>{formatPrice(subtotal)}</span>
                </div>
                <div className="summary-row">
                  <span>Delivery Fee</span>
                  <span>{deliveryFee === 0 ? 'FREE' : formatPrice(deliveryFee)}</span>
                </div>
                <div className="summary-row summary-row--green">
                  <span>App First Discount</span>
                  <span>-{formatPrice(discount)}</span>
                </div>
                <div className="summary-row summary-row--total">
                  <span>Total Payable</span>
                  <span>{formatPrice(payableTotal)}</span>
                </div>
              </div>

              <button type="button" className="cart-summary-card__primary" onClick={() => navigate('/checkout')}>
                Proceed to Checkout
              </button>

              <button type="button" className="cart-summary-card__secondary" onClick={() => addToCart(cart[0])}>
                Repeat first item
              </button>
            </aside>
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
