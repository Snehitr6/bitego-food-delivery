import {
  Heart,
  Search,
  ShoppingBag,
  Trash2,
} from "lucide-react";

import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

function Favorites() {
  const navigate = useNavigate();

  const [favorites, setFavorites] = useState([]);

  // =====================================================
  // LOAD FAVORITES
  // =====================================================

  const loadFavorites = () => {
    const savedFavorites =
      JSON.parse(
        localStorage.getItem("bitego-favorites")
      ) || [];

    setFavorites(savedFavorites);
  };


  useEffect(() => {
    loadFavorites();

    const handleUpdate = () => {
      loadFavorites();
    };

    window.addEventListener(
      "favoritesUpdated",
      handleUpdate
    );

    return () => {
      window.removeEventListener(
        "favoritesUpdated",
        handleUpdate
      );
    };
  }, []);


  // =====================================================
  // REMOVE FAVORITE
  // =====================================================

  const removeFavorite = (id) => {
    const updatedFavorites =
      favorites.filter(
        (restaurant) =>
          restaurant.id !== id
      );

    localStorage.setItem(
      "bitego-favorites",
      JSON.stringify(updatedFavorites)
    );

    setFavorites(updatedFavorites);

    window.dispatchEvent(
      new Event("favoritesUpdated")
    );
  };


  // =====================================================
  // EMPTY STATE
  // =====================================================

  if (favorites.length === 0) {
    return (
      <main className="container-app min-h-[70vh] py-10 sm:py-14">

        <div>

          <p className="text-xs font-black uppercase tracking-[0.2em] text-[#ff5a36]">
            Your collection
          </p>

          <h1 className="mt-2 text-3xl font-black tracking-tight sm:text-4xl">
            Favorites
          </h1>

          <p className="mt-2 text-sm text-neutral-500">
            Save restaurants you love and find them
            here anytime.
          </p>

        </div>


        <div className="mt-10 flex min-h-[400px] flex-col items-center justify-center rounded-3xl border border-neutral-100 bg-white px-5 text-center shadow-sm">

          <div className="flex h-20 w-20 items-center justify-center rounded-full bg-orange-50 text-[#ff5a36]">

            <Heart
              size={34}
              strokeWidth={1.8}
            />

          </div>


          <h2 className="mt-6 text-2xl font-black">
            Nothing saved yet
          </h2>


          <p className="mt-2 max-w-md text-sm leading-6 text-neutral-500">
            Tap the heart icon on any restaurant to
            save it to your favorites.
          </p>


          <button
            type="button"
            onClick={() =>
              navigate("/restaurants")
            }
            className="mt-7 flex items-center gap-2 rounded-xl bg-[#ff5a36] px-5 py-3.5 text-sm font-black text-white transition hover:bg-[#e94b2d]"
          >

            <Search size={17} />

            Explore restaurants

          </button>

        </div>

      </main>
    );
  }


  // =====================================================
  // FAVORITES PAGE
  // =====================================================

  return (
    <main className="container-app min-h-[70vh] py-10 sm:py-14">

      {/* HEADER */}

      <div className="flex items-end justify-between gap-4">

        <div>

          <p className="text-xs font-black uppercase tracking-[0.2em] text-[#ff5a36]">
            Your collection
          </p>

          <h1 className="mt-2 text-3xl font-black tracking-tight sm:text-4xl">
            Favorites
          </h1>

          <p className="mt-2 text-sm text-neutral-500">
            {favorites.length} saved{" "}
            {favorites.length === 1
              ? "restaurant"
              : "restaurants"}
          </p>

        </div>


        <div className="hidden h-12 w-12 items-center justify-center rounded-2xl bg-orange-50 text-[#ff5a36] sm:flex">

          <Heart
            size={23}
            fill="currentColor"
          />

        </div>

      </div>


      {/* RESTAURANTS */}

      <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">

        {favorites.map((restaurant) => (

          <article
            key={restaurant.id}
            className="overflow-hidden rounded-2xl border border-neutral-100 bg-white shadow-sm"
          >

            {/* IMAGE */}

            <div className="relative aspect-[1.55] overflow-hidden">

              <img
                src={restaurant.image}
                alt={restaurant.name}
                className="h-full w-full object-cover transition duration-500 hover:scale-105"
              />


              {/* REMOVE */}

              <button
                type="button"
                onClick={() =>
                  removeFavorite(
                    restaurant.id
                  )
                }
                className="absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-full bg-white/95 text-[#ff5a36] shadow-sm transition hover:bg-[#ff5a36] hover:text-white"
                aria-label="Remove favorite"
              >

                <Heart
                  size={18}
                  fill="currentColor"
                />

              </button>

            </div>


            {/* CONTENT */}

            <div className="p-4">

              <div className="flex items-start justify-between gap-3">

                <div className="min-w-0">

                  <h3 className="truncate font-extrabold">
                    {restaurant.name}
                  </h3>

                  <p className="mt-1 truncate text-xs text-neutral-500">
                    {restaurant.cuisine}
                  </p>

                </div>


                <span className="flex shrink-0 items-center gap-1 rounded-md bg-green-600 px-2 py-1 text-xs font-bold text-white">

                  ⭐ {restaurant.rating}

                </span>

              </div>


              {/* VEG */}

              <div className="mt-3">

                {restaurant.isVeg ? (

                  <span className="inline-flex items-center gap-1.5 rounded-full bg-green-50 px-2.5 py-1 text-[10px] font-bold text-green-700">

                    <span className="flex h-3.5 w-3.5 items-center justify-center rounded border-2 border-green-600">

                      <span className="h-1.5 w-1.5 rounded-full bg-green-600" />

                    </span>

                    Pure Veg

                  </span>

                ) : (

                  <span className="inline-flex items-center gap-1.5 rounded-full bg-red-50 px-2.5 py-1 text-[10px] font-bold text-red-700">

                    <span className="flex h-3.5 w-3.5 items-center justify-center rounded border-2 border-red-600">

                      <span className="h-1.5 w-1.5 rounded-full bg-red-600" />

                    </span>

                    Non-Veg

                  </span>

                )}

              </div>


              {/* DETAILS */}

              <div className="mt-4 flex items-center justify-between text-xs font-semibold text-neutral-500">

                <span>
                  {restaurant.deliveryTime}
                </span>

                <span>
                  {restaurant.deliveryFee === 0
                    ? "Free delivery"
                    : `₹${restaurant.deliveryFee} delivery`}
                </span>

                <span>
                  {restaurant.priceRange}
                </span>

              </div>


              {/* OPEN */}

              <button
                type="button"
                onClick={() =>
                  navigate(
                    `/restaurants/${restaurant.id}`
                  )
                }
                className="mt-4 w-full rounded-xl bg-neutral-950 px-4 py-3 text-xs font-black text-white transition hover:bg-[#ff5a36]"
              >
                View restaurant
              </button>

            </div>

          </article>

        ))}

      </div>

    </main>
  );
}

export default Favorites;