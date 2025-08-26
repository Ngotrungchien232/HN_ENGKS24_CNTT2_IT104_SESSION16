//import '../src/components/SubjectList.css'
//import ThemeSwitcher from './components/ThemeSwitcher'
//import SubjectList from './components/SubjectList'
// import Bai5_component from './components/Bai5_component'

// function App() {

//   return (
//     <>
//      {/* <SubjectList/> */}
//        {/* <h2 style={{ textAlign: "center" }}>Danh sách Buttons</h2> */}
//       {/* <ThemeSwitcher /> */}
//       <Bai5_component/>
//     </>
//   )
// }

// export default App
import React, { useState } from "react";
import ProductList from "./components/Bai7_components/ProductList";
import Cart from "./components/Bai7_components/Cart";
import { Product } from "./components/Bai7_components/ProductItem";
import { CartItemType } from "./components/Bai7_components/CartItem";
import "./components/Bai7_components/style.css";

const App: React.FC = () => {
  const [products] = useState<Product[]>([
    {
      id: 1,
      name: "Điện thoại Samsung Galaxy",
      price: 20000000,
      image:
        "https://th.bing.com/th/id/OIP.C9cxUk3OZSRA7eGFVp69NQHaHa?w=149&h=150&c=6&o=7&pid=1.7&rm=3",
    },
    {
      id: 2,
      name: "Điện thoại Iphone14 Promax",
      price: 21500000,
      image:
        "https://th.bing.com/th/id/OIP.KyrBu1s2mkrqDl3Bdo8QtAHaHa?w=176&h=180&c=7&r=0&o=7&pid=1.7&rm=3",
    },
    {
      id: 3,
      name: "Điện thoại Oppo A9",
      price: 23000000,
      image:
        "https://th.bing.com/th/id/OIP.cEbvtmRkDMrKJDaQkxvApwAAAA?w=132&h=180&c=7&r=0&o=7&pid=1.7&rm=3",
    },
    {
      id: 4,
      name: "Điện thoại Oppo V5",
      price: 23500000,
      image:
        "data:image/webp;base64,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",
    },
  ]);

  const [cart, setCart] = useState<CartItemType[]>([]);
  const [showCart, setShowCart] = useState<boolean>(false);

  const handleAddToCart = (product: Product) => {
    const exist = cart.find((item) => item.id === product.id);
    if (exist) {
      setCart(
        cart.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        )
      );
    } else {
      setCart([...cart, { ...product, quantity: 1 }]);
    }
    setShowCart(true);
  };

  const handleIncrease = (id: number) => {
    setCart(
      cart.map((item) =>
        item.id === id ? { ...item, quantity: item.quantity + 1 } : item
      )
    );
  };

  const handleDecrease = (id: number) => {
    setCart(
      cart.map((item) =>
        item.id === id
          ? { ...item, quantity: Math.max(1, item.quantity - 1) }
          : item
      )
    );
  };

  const handleRemove = (id: number) => {
    setCart(cart.filter((item) => item.id !== id));
  };

  return (
    <div>
      <div className="navbar">
        <div>
          <a href="#">Trang chủ</a>
          <a href="#">Danh sách sản phẩm</a>
        </div>
        <div className="cart-icon" onClick={() => setShowCart(!showCart)}>
          🛒
          <span className="cart-badge">
            {cart.reduce((s, i) => s + i.quantity, 0)}
          </span>
        </div>
      </div>

      <h2 className="title">Danh sách sản phẩm</h2>
      <ProductList products={products} onAddToCart={handleAddToCart} />

      {showCart && (
        <Cart
          cart={cart}
          onIncrease={handleIncrease}
          onDecrease={handleDecrease}
          onRemove={handleRemove}
        />
      )}
    </div>
  );
};

export default App;
