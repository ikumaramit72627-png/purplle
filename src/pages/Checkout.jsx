import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { FiCheckCircle } from 'react-icons/fi';
import SearchModal from '../components/SearchModal.jsx';
import StoreShell from '../components/StoreShell.jsx';
import { useShop } from '../context/ShopContext.jsx';
import { formatPrice } from '../utils/format.js';
import '../styles/Checkout.css';

const initialForm = {
  fullName: '',
  email: '',
  phone: '',
  address: '',
  city: '',
  postalCode: '',
  landmark: '',
  paymentMethod: 'upi'
};

export default function Checkout() {
  const navigate = useNavigate();
  const [searchOpen, setSearchOpen] = useState(false);
  const [formData, setFormData] = useState(initialForm);
  const [placedOrder, setPlacedOrder] = useState(null);
  const { addToCart, cart, discount, payableTotal, placeOrder, subtotal } = useShop();

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((current) => ({ ...current, [name]: value }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const order = placeOrder(formData);
    setPlacedOrder(order);
  };

  return (
    <StoreShell onOpenSearch={() => setSearchOpen(true)} compact title="Checkout">
      <section className="checkout-page">
        {cart.length === 0 && !placedOrder ? (
          <div className="checkout-empty-state">
            <h1>Your bag is empty</h1>
            <p>Add products before heading to checkout.</p>
            <button type="button" onClick={() => navigate('/')}>
              Continue shopping
            </button>
          </div>
        ) : placedOrder ? (
          <div className="checkout-success">
            <FiCheckCircle />
            <h1>Order placed successfully</h1>
            <p>Your order id is {placedOrder.id}. Confirmation is heading to {placedOrder.email}.</p>

            <div className="checkout-success__card">
              <div>
                <span>Total Paid</span>
                <strong>{formatPrice(placedOrder.total)}</strong>
              </div>
              <div>
                <span>Delivery To</span>
                <strong>{placedOrder.fullName}</strong>
              </div>
              <div>
                <span>Address</span>
                <strong>{placedOrder.address}, {placedOrder.city}</strong>
              </div>
            </div>

            <button type="button" onClick={() => navigate('/')}>
              Back to home
            </button>
          </div>
        ) : (
          <>
            <div className="checkout-page__head">
              <div>
                <h1>Checkout</h1>
                <p>Secure your order with delivery and payment details.</p>
              </div>
              <button type="button" onClick={() => navigate('/cart')}>
                Back to bag
              </button>
            </div>

            <div className="checkout-layout">
              <form className="checkout-form" onSubmit={handleSubmit}>
                <section className="checkout-card">
                  <h2>Delivery Details</h2>
                  <div className="checkout-grid">
                    <label>
                      Full Name
                      <input name="fullName" value={formData.fullName} onChange={handleChange} required />
                    </label>
                    <label>
                      Email
                      <input name="email" type="email" value={formData.email} onChange={handleChange} required />
                    </label>
                    <label>
                      Phone Number
                      <input name="phone" value={formData.phone} onChange={handleChange} required />
                    </label>
                    <label>
                      Pincode
                      <input name="postalCode" value={formData.postalCode} onChange={handleChange} required />
                    </label>
                  </div>
                  <label>
                    Street Address
                    <input name="address" value={formData.address} onChange={handleChange} required />
                  </label>
                  <div className="checkout-grid">
                    <label>
                      City
                      <input name="city" value={formData.city} onChange={handleChange} required />
                    </label>
                    <label>
                      Landmark
                      <input name="landmark" value={formData.landmark} onChange={handleChange} />
                    </label>
                  </div>
                </section>

                <section className="checkout-card">
                  <h2>Payment Method</h2>
                  <div className="payment-methods">
                    {[
                      ['upi', 'UPI'],
                      ['card', 'Credit / Debit Card'],
                      ['cod', 'Cash on Delivery']
                    ].map(([value, label]) => (
                      <label key={value} className="payment-method">
                        <input
                          type="radio"
                          name="paymentMethod"
                          value={value}
                          checked={formData.paymentMethod === value}
                          onChange={handleChange}
                        />
                        <span>{label}</span>
                      </label>
                    ))}
                  </div>
                </section>

                <button type="submit" className="checkout-submit">
                  Place Order • {formatPrice(payableTotal)}
                </button>
              </form>

              <aside className="checkout-summary">
                <div className="checkout-card">
                  <h2>Order Summary</h2>
                  <div className="checkout-summary__items">
                    {cart.map((item) => (
                      <div key={item.id} className="checkout-summary__item">
                        <span>{item.name} × {item.quantity}</span>
                        <strong>{formatPrice(item.price * item.quantity)}</strong>
                      </div>
                    ))}
                  </div>
                  <div className="summary-row">
                    <span>Subtotal</span>
                    <span>{formatPrice(subtotal)}</span>
                  </div>
                  <div className="summary-row summary-row--green">
                    <span>Discount</span>
                    <span>-{formatPrice(discount)}</span>
                  </div>
                  <div className="summary-row summary-row--total">
                    <span>Total</span>
                    <span>{formatPrice(payableTotal)}</span>
                  </div>
                </div>
              </aside>
            </div>
          </>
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
