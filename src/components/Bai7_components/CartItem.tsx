import React from "react";
import { Product } from "./ProductItem";

export interface CartItemType extends Product {
  quantity: number;
}

interface Props {
  item: CartItemType;
  onIncrease: (id: number) => void;
  onDecrease: (id: number) => void;
  onRemove: (id: number) => void;
}

const CartItem: React.FC<Props> = ({
  item,
  onIncrease,
  onDecrease,
  onRemove,
}) => {
  return (
    <div className="cart-item">
      <div className="cart-item-left">
        <img className="cart-item-thumb" src={item.image} alt={item.name} />
        <div className="cart-item-info">
          <div className="cart-item-name">{item.name}</div>
          <div className="cart-item-price">{item.price.toLocaleString()} đ</div>
        </div>
      </div>
      <div className="cart-item-actions">
        <button className="qty-btn" onClick={() => onDecrease(item.id)}>
          -
        </button>
        <span className="qty-value">{item.quantity}</span>
        <button className="qty-btn" onClick={() => onIncrease(item.id)}>
          +
        </button>
        <button className="remove-btn" onClick={() => onRemove(item.id)}>
          🗑
        </button>
      </div>
    </div>
  );
};

export default CartItem;
