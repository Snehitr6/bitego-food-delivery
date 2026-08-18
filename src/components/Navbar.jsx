import {
  MapPin,
  Menu,
  X,
} from "lucide-react";

import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Navbar() {
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);

  const goTo = (path) => {
    setMenuOpen(false);
    navigate(path);
  };

  return (
    <>
      {/* ================= FIXED NAVBAR ================= */}

      <header className="fixed left-0 right-0 top-0 z-50 border-b border-neutral-100 bg-white/95 backdrop-blur-xl">

        <div className="container-app">

          <div className="flex h-[68px] items-center justify-between">

            {/* ================= LOGO ================= */}

            <button
              type="button"
              onClick={() => goTo("/")}
              className="flex items-center gap-2"
            >
              {/* LOGO */}

              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#ff5a36] text-lg font-black text-white shadow-sm">
                B
              </div>

              {/* COMPANY NAME */}

              <div className="text-left">
                <div className="text-xl font-black leading-none tracking-tight text-neutral-950">
                  Bite<span className="text-[#ff5a36]">Go</span>
                </div>

                <p className="mt-1 hidden text-[9px] font-bold uppercase tracking-[0.16em] text-neutral-400 sm:block">
                  Food delivery
                </p>
              </div>
            </button>


            {/* ================= LOCATION ================= */}

            <button
              type="button"
              onClick={() => goTo("/")}
              className="hidden items-center gap-2 rounded-xl px-3 py-2 text-left transition hover:bg-neutral-50 md:flex"
            >
              <MapPin
                size={19}
                className="text-[#ff5a36]"
              />

              <div>
                <p className="text-[10px] font-bold uppercase tracking-wider text-neutral-400">
                  Deliver to
                </p>

                <p className="text-xs font-extrabold text-neutral-800">
                  Your location
                </p>
              </div>
            </button>


            {/* ================= DESKTOP NAV ================= */}

            <nav className="hidden items-center gap-1 lg:flex">

              <button
                type="button"
                onClick={() => goTo("/")}
                className="rounded-lg px-4 py-2 text-sm font-bold text-neutral-700 transition hover:bg-orange-50 hover:text-[#ff5a36]"
              >
                Home
              </button>

              <button
                type="button"
                onClick={() => goTo("/restaurants")}
                className="rounded-lg px-4 py-2 text-sm font-bold text-neutral-700 transition hover:bg-orange-50 hover:text-[#ff5a36]"
              >
                Restaurants
              </button>

              <button
                type="button"
                onClick={() => goTo("/dining-out")}
                className="rounded-lg px-4 py-2 text-sm font-bold text-neutral-700 transition hover:bg-orange-50 hover:text-[#ff5a36]"
              >
                Dining Out
              </button>

              <button
                type="button"
                onClick={() => goTo("/favorites")}
                className="rounded-lg px-4 py-2 text-sm font-bold text-neutral-700 transition hover:bg-orange-50 hover:text-[#ff5a36]"
              >
                Favorites
              </button>

            </nav>


            {/* ================= MOBILE MENU BUTTON ================= */}

            <div className="md:hidden">

              <button
                type="button"
                onClick={() =>
                  setMenuOpen(!menuOpen)
                }
                className="flex h-10 w-10 items-center justify-center rounded-xl bg-neutral-950 text-white shadow-sm"
              >
                {menuOpen ? (
                  <X size={21} />
                ) : (
                  <Menu size={21} />
                )}
              </button>

            </div>

          </div>

        </div>


        {/* ================= MOBILE HAMBURGER ================= */}

        {menuOpen && (
          <div className="border-t border-neutral-100 bg-white shadow-lg md:hidden">

            <div className="container-app py-3">

              <div className="grid gap-1">

                <button
                  type="button"
                  onClick={() => goTo("/")}
                  className="rounded-xl px-4 py-3 text-left text-sm font-bold text-neutral-700 transition hover:bg-orange-50 hover:text-[#ff5a36]"
                >
                  Home
                </button>

                <button
                  type="button"
                  onClick={() =>
                    goTo("/restaurants")
                  }
                  className="rounded-xl px-4 py-3 text-left text-sm font-bold text-neutral-700 transition hover:bg-orange-50 hover:text-[#ff5a36]"
                >
                  Restaurants
                </button>

                <button
                  type="button"
                  onClick={() =>
                    goTo("/dining-out")
                  }
                  className="rounded-xl px-4 py-3 text-left text-sm font-bold text-neutral-700 transition hover:bg-orange-50 hover:text-[#ff5a36]"
                >
                  Dining Out
                </button>

                <button
                  type="button"
                  onClick={() =>
                    goTo("/favorites")
                  }
                  className="rounded-xl px-4 py-3 text-left text-sm font-bold text-neutral-700 transition hover:bg-orange-50 hover:text-[#ff5a36]"
                >
                  Favorites
                </button>

                <button
                  type="button"
                  onClick={() =>
                    goTo("/restaurants")
                  }
                  className="rounded-xl px-4 py-3 text-left text-sm font-bold text-neutral-700 transition hover:bg-orange-50 hover:text-[#ff5a36]"
                >
                  Explore Food
                </button>

              </div>

            </div>

          </div>
        )}

      </header>
    </>
  );
}

export default Navbar;