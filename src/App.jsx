import { useMemo, useState } from "react";
import { Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import MobileBottomNav from "./components/MobileBottomNav";

import Home from "./pages/Home";
import Restaurants from "./pages/Restaurants";
import RestaurantDetails from "./pages/RestaurantDetails";
import Cart from "./pages/Cart";
import Checkout from "./pages/Checkout";
import OrderConfirmation from "./pages/OrderConfirmation";
import Favorites from "./pages/Favorites";
import DiningOut from "./pages/DiningOut";
import ReserveTable from "./pages/ReserveTable";
import Login from "./pages/Login";

function App() {
  /* =========================
     CART
  ========================= */

  const [cart, setCart] = useState([]);

  /* =========================
     FAVORITES
  ========================= */

  const [favorites, setFavorites] = useState([]);

  /* =========================
     USER
  ========================= */

  const [user, setUser] = useState(() => {
    try {
      const saved =
        localStorage.getItem("bitego-user");

      return saved
        ? JSON.parse(saved)
        : null;
    } catch {
      return null;
    }
  });

  /* =========================
     LOGIN
  ========================= */

  const handleLogin = (loggedInUser) => {
    setUser(loggedInUser);

    localStorage.setItem(
      "bitego-user",
      JSON.stringify(loggedInUser)
    );
  };

  /* =========================
     LOGOUT
  ========================= */

  const handleLogout = () => {
    setUser(null);

    localStorage.removeItem(
      "bitego-user"
    );
  };

  /* =========================
     ADD TO CART
  ========================= */

  const addToCart = (food) => {
    if (!food) return;

    setCart((currentCart) => {
      const existingItem =
        currentCart.find(
          (item) => item.id === food.id
        );

      if (existingItem) {
        return currentCart.map((item) =>
          item.id === food.id
            ? {
                ...item,
                quantity:
                  item.quantity + 1,
              }
            : item
        );
      }

      return [
        ...currentCart,
        {
          ...food,
          quantity: 1,
        },
      ];
    });
  };

  /* =========================
     INCREASE
  ========================= */

  const increaseQuantity = (id) => {
    setCart((currentCart) =>
      currentCart.map((item) =>
        item.id === id
          ? {
              ...item,
              quantity:
                item.quantity + 1,
            }
          : item
      )
    );
  };

  /* =========================
     DECREASE
  ========================= */

  const decreaseQuantity = (id) => {
    setCart((currentCart) =>
      currentCart
        .map((item) =>
          item.id === id
            ? {
                ...item,
                quantity:
                  item.quantity - 1,
              }
            : item
        )
        .filter(
          (item) => item.quantity > 0
        )
    );
  };

  /* =========================
     REMOVE
  ========================= */

  const removeFromCart = (id) => {
    setCart((currentCart) =>
      currentCart.filter(
        (item) => item.id !== id
      )
    );
  };

  /* =========================
     TOTALS
  ========================= */

  const totals = useMemo(() => {
    const subtotal = cart.reduce(
      (total, item) =>
        total +
        Number(item.price || 0) *
          item.quantity,
      0
    );

    const deliveryFee =
      cart.length === 0
        ? 0
        : subtotal >= 499
        ? 0
        : 40;

    const taxes = Math.round(
      subtotal * 0.05
    );

    const total =
      subtotal +
      deliveryFee +
      taxes;

    return {
      subtotal,
      deliveryFee,
      taxes,
      total,
    };
  }, [cart]);

  /* =========================
     FAVORITES
  ========================= */

  const toggleFavorite = (restaurant) => {
    if (!restaurant) return;

    setFavorites((currentFavorites) => {
      const exists =
        currentFavorites.some(
          (item) =>
            item.id === restaurant.id
        );

      if (exists) {
        return currentFavorites.filter(
          (item) =>
            item.id !== restaurant.id
        );
      }

      return [
        ...currentFavorites,
        restaurant,
      ];
    });
  };

  const isFavorite = (id) => {
    return favorites.some(
      (item) => item.id === id
    );
  };

  /* =========================
     CART COUNT
  ========================= */

  const cartCount = cart.reduce(
    (total, item) =>
      total + item.quantity,
    0
  );

  return (
    <div className="min-h-screen overflow-x-hidden bg-[#fafafa]">

      {/* FIXED HEADER */}

      <Navbar
        user={user}
        onLogout={handleLogout}
      />

      {/* =================================================
          IMPORTANT

          This wrapper creates the space BELOW
          the fixed navbar.

          Navbar = 68px
      ================================================= */}

      <div className="pt-[68px] pb-[72px]">

        <Routes>

          {/* HOME */}

          <Route
            path="/"
            element={
              <Home
                cart={cart}
                onAdd={addToCart}
              />
            }
          />

          {/* RESTAURANTS */}

          <Route
            path="/restaurants"
            element={
              <Restaurants
                favorites={favorites}
                onToggleFavorite={
                  toggleFavorite
                }
                isFavorite={
                  isFavorite
                }
              />
            }
          />

          {/* RESTAURANT DETAILS */}

          <Route
            path="/restaurant/:id"
            element={
              <RestaurantDetails
                cart={cart}
                onAdd={addToCart}
                onToggleFavorite={
                  toggleFavorite
                }
                isFavorite={
                  isFavorite
                }
              />
            }
          />

          {/* DINING OUT */}

          <Route
            path="/dining-out"
            element={
              <DiningOut />
            }
          />

          {/* RESERVE */}

          <Route
            path="/reserve/:id"
            element={
              <ReserveTable />
            }
          />

          {/* FAVORITES */}

          <Route
            path="/favorites"
            element={
              <Favorites
                favorites={favorites}
                onToggleFavorite={
                  toggleFavorite
                }
              />
            }
          />

          {/* CART */}

          <Route
            path="/cart"
            element={
              <Cart
                cart={cart}
                onIncrease={
                  increaseQuantity
                }
                onDecrease={
                  decreaseQuantity
                }
                onRemove={
                  removeFromCart
                }
                totals={totals}
              />
            }
          />

          {/* CHECKOUT */}

          <Route
            path="/checkout"
            element={
              <Checkout
                cart={cart}
                totals={totals}
              />
            }
          />

          {/* ORDER CONFIRMATION */}

          <Route
            path="/order-confirmation"
            element={
              <OrderConfirmation
                cart={cart}
                totals={totals}
              />
            }
          />

          {/* LOGIN */}

          <Route
            path="/login"
            element={
              <Login
                onLogin={handleLogin}
              />
            }
          />

        </Routes>

      </div>

      {/* MOBILE BOTTOM NAV */}

      <MobileBottomNav
        cartCount={cartCount}
      />

    </div>
  );
}

export default App;