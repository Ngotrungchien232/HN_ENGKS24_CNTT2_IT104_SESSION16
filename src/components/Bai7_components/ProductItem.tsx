import React from "react";

export interface Product {
  id: number;
  name: string;
  price: number;
  image: string;
}

interface Props {
  product: Product;
  onAddToCart: (product: Product) => void;
}

const ProductItem: React.FC<Props> = ({ product, onAddToCart }) => {
  return (
    <div className="card">
      <img src={product.image} alt={product.name} />
      <h4>{product.name}</h4>
      <p className="price">{product.price.toLocaleString()} đ</p>
      <button className="add-btn" onClick={() => onAddToCart(product)}>
        Thêm vào giỏ hàng
      </button>
    </div>
  );
};

export default ProductItem;
