import React from "react";
import CartItem, { CartItemType } from "./CartItem";

interface Props {
  cart: CartItemType[];
  onIncrease: (id: number) => void;
  onDecrease: (id: number) => void;
  onRemove: (id: number) => void;
}

const Cart: React.FC<Props> = ({ cart, onIncrease, onDecrease, onRemove }) => {
  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  return (
    <div className="cart">
      <div className="cart-header">
        <span>Cart</span>
        <span className="cart-count">
          {cart.reduce((s, i) => s + i.quantity, 0)} items
        </span>
      </div>
      {cart.length === 0 && <p className="cart-empty">Chưa có sản phẩm</p>}
      <div className="cart-items">
        {cart.map((item) => (
          <CartItem
            key={item.id}
            item={item}
            onIncrease={onIncrease}
            onDecrease={onDecrease}
            onRemove={onRemove}
          />
        ))}
      </div>
      <div className="cart-footer">
        <h4>Tổng tiền: {total.toLocaleString()} đ</h4>
        <button className="checkout-btn" disabled={cart.length === 0}>
          Thanh toán
        </button>
      </div>
    </div>
  );
};

export default Cart;
