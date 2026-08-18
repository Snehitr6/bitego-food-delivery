import {
  Home,
  Search,
  Heart,
  ShoppingBag,
  User,
} from "lucide-react";

import {
  useLocation,
  useNavigate,
} from "react-router-dom";

function MobileBottomNav({
  cartCount = 0,
  user,
}) {
  const navigate = useNavigate();
  const location = useLocation();

  const active = (path) =>
    location.pathname === path;

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 border-t border-neutral-200 bg-white/95 backdrop-blur-xl md:hidden">

      <div className="mx-auto flex h-[68px] max-w-md items-center justify-around px-2">

        {/* HOME */}

        <button
          type="button"
          onClick={() => navigate("/")}
          className={`flex w-16 flex-col items-center gap-1 text-[10px] font-bold ${
            active("/")
              ? "text-[#ff5a36]"
              : "text-neutral-400"
          }`}
        >
          <Home size={21} />
          <span>Home</span>
        </button>

        {/* EXPLORE */}

        <button
          type="button"
          onClick={() =>
            navigate("/restaurants")
          }
          className={`flex w-16 flex-col items-center gap-1 text-[10px] font-bold ${
            active("/restaurants")
              ? "text-[#ff5a36]"
              : "text-neutral-400"
          }`}
        >
          <Search size={21} />
          <span>Explore</span>
        </button>

        {/* FAVORITES */}

        <button
          type="button"
          onClick={() =>
            navigate("/favorites")
          }
          className={`flex w-16 flex-col items-center gap-1 text-[10px] font-bold ${
            active("/favorites")
              ? "text-[#ff5a36]"
              : "text-neutral-400"
          }`}
        >
          <Heart size={21} />
          <span>Favorites</span>
        </button>

        {/* CART */}

        <button
          type="button"
          onClick={() => navigate("/cart")}
          className={`relative flex w-16 flex-col items-center gap-1 text-[10px] font-bold ${
            active("/cart")
              ? "text-[#ff5a36]"
              : "text-neutral-400"
          }`}
        >
          <div className="relative">
            <ShoppingBag size={21} />

            {cartCount > 0 && (
              <span className="absolute -right-2 -top-2 flex h-4 min-w-4 items-center justify-center rounded-full bg-[#ff5a36] px-1 text-[9px] font-black text-white">
                {cartCount > 9
                  ? "9+"
                  : cartCount}
              </span>
            )}
          </div>

          <span>Cart</span>
        </button>

        {/* ACCOUNT */}

        <button
          type="button"
          onClick={() =>
            navigate("/login")
          }
          className={`flex w-16 flex-col items-center gap-1 text-[10px] font-bold ${
            active("/login")
              ? "text-[#ff5a36]"
              : "text-neutral-400"
          }`}
        >
          <User size={21} />

          <span>
            {user ? "Account" : "Login"}
          </span>
        </button>

      </div>
    </nav>
  );
}

export default MobileBottomNav;