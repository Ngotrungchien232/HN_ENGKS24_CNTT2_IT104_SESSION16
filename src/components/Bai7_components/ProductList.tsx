import React from "react";
import ProductItem, { Product } from "./ProductItem";

interface Props {
  products: Product[];
  onAddToCart: (product: Product) => void;
}

const ProductList: React.FC<Props> = ({ products, onAddToCart }) => {
  return (
    <div className="product-list">
      {products.map((p) => (
        <ProductItem key={p.id} product={p} onAddToCart={onAddToCart} />
      ))}
    </div>
  );
};

export default ProductList;
