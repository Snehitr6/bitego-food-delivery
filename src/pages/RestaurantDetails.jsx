import { useMemo } from "react";
import { useNavigate, useParams } from "react-router-dom";
import {
  ArrowLeft,
  Heart,
  Star,
  Clock3,
  Bike,
  ShoppingBag,
} from "lucide-react";

import { restaurants } from "../data/restaurants";
import { foods } from "../data/foods";

import FoodCard from "../components/FoodCard";

function RestaurantDetails({
  onAdd,
  onToggleFavorite,
  isFavorite,
}) {
  const { id } = useParams();
  const navigate = useNavigate();

  /* =========================================
     FIND RESTAURANT
  ========================================= */

  const restaurant = restaurants.find(
    (item) => String(item.id) === String(id)
  );

  /* =========================================
     FIND RESTAURANT FOODS
  ========================================= */

  const restaurantFoods = useMemo(() => {
    if (!restaurant) {
      return [];
    }

    return foods.filter(
      (food) =>
        Number(food.restaurantId) ===
        Number(restaurant.id)
    );
  }, [restaurant]);

  /* =========================================
     RESTAURANT NOT FOUND
  ========================================= */

  if (!restaurant) {
    return (
      <main className="container-app py-20">
        <div className="mx-auto max-w-md text-center">

          <div className="text-6xl">
            🍽️
          </div>

          <h1 className="mt-5 text-2xl font-black">
            Restaurant not found
          </h1>

          <p className="mt-2 text-sm text-neutral-500">
            We couldn't find this restaurant.
          </p>

          <button
            type="button"
            onClick={() => navigate("/restaurants")}
            className="mt-6 rounded-xl bg-neutral-950 px-6 py-3 text-sm font-black text-white transition hover:bg-[#ff5a36]"
          >
            Browse restaurants
          </button>

        </div>
      </main>
    );
  }

  /* =========================================
     FAVORITE
  ========================================= */

  const favorite =
    typeof isFavorite === "function"
      ? isFavorite(restaurant.id)
      : false;

  /* =========================================
     ADD TO CART
  ========================================= */

  const handleAddToCart = (food) => {
    if (typeof onAdd === "function") {
      onAdd(food);
    }
  };

  return (
    <main className="bg-[#fafafa] pb-20">

      {/* =====================================
          BACK BUTTON
      ===================================== */}

      <div className="container-app pt-5">

        <button
          type="button"
          onClick={() => navigate(-1)}
          className="flex items-center gap-2 text-sm font-bold text-neutral-600 transition hover:text-[#ff5a36]"
        >
          <ArrowLeft size={17} />

          Back
        </button>

      </div>


      {/* =====================================
          RESTAURANT HEADER
      ===================================== */}

      <section className="container-app mt-5">

        <div className="overflow-hidden rounded-3xl border border-neutral-100 bg-white shadow-sm">

          {/* BANNER */}

          <div className="relative h-56 overflow-hidden sm:h-72 lg:h-80">

            <img
              src={restaurant.image}
              alt={restaurant.name}
              className="h-full w-full object-cover"
            />

            <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-transparent" />


            {/* OFFER */}

            {restaurant.offer && (
              <span className="absolute left-4 top-4 rounded-lg bg-white px-3 py-1.5 text-xs font-black text-[#ff5a36] shadow">
                {restaurant.offer}
              </span>
            )}


            {/* FAVORITE */}

            <button
              type="button"
              onClick={() => {
                if (typeof onToggleFavorite === "function") {
                  onToggleFavorite(restaurant);
                }
              }}
              className="absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-full bg-white shadow transition hover:scale-105"
            >
              <Heart
                size={19}
                className={
                  favorite
                    ? "text-red-500"
                    : "text-neutral-700"
                }
                fill={
                  favorite
                    ? "currentColor"
                    : "none"
                }
              />
            </button>


            {/* RESTAURANT NAME */}

            <div className="absolute bottom-5 left-5 right-5 text-white sm:left-7">

              <h1 className="text-2xl font-black sm:text-4xl">
                {restaurant.name}
              </h1>

              <p className="mt-1 text-sm text-white/80">
                {restaurant.cuisine}
              </p>

            </div>

          </div>


          {/* =================================
              RESTAURANT INFO
          ================================= */}

          <div className="grid grid-cols-2 gap-3 p-4 sm:grid-cols-4 sm:p-6">

            {/* RATING */}

            <div className="rounded-xl bg-neutral-50 p-3">

              <div className="flex items-center gap-2 text-green-600">

                <Star
                  size={16}
                  fill="currentColor"
                />

                <span className="font-black">
                  {restaurant.rating}
                </span>

              </div>

              <p className="mt-1 text-[11px] text-neutral-500">
                {restaurant.reviews || 0} reviews
              </p>

            </div>


            {/* DELIVERY TIME */}

            <div className="rounded-xl bg-neutral-50 p-3">

              <div className="flex items-center gap-2 text-[#ff5a36]">

                <Clock3 size={16} />

                <span className="font-black">
                  {restaurant.deliveryTime}
                </span>

              </div>

              <p className="mt-1 text-[11px] text-neutral-500">
                Delivery time
              </p>

            </div>


            {/* DELIVERY FEE */}

            <div className="rounded-xl bg-neutral-50 p-3">

              <div className="flex items-center gap-2 text-[#ff5a36]">

                <Bike size={16} />

                <span className="font-black">
                  ₹{restaurant.deliveryFee}
                </span>

              </div>

              <p className="mt-1 text-[11px] text-neutral-500">
                Delivery fee
              </p>

            </div>


            {/* PRICE */}

            <div className="rounded-xl bg-neutral-50 p-3">

              <div className="flex items-center gap-2 text-neutral-800">

                <ShoppingBag size={16} />

                <span className="font-black">
                  {restaurant.priceRange}
                </span>

              </div>

              <p className="mt-1 text-[11px] text-neutral-500">
                Price range
              </p>

            </div>

          </div>

        </div>

      </section>


      {/* =====================================
          FOOD MENU
      ===================================== */}

      <section className="container-app mt-8">

        <div className="mb-5">

          <p className="text-xs font-black uppercase tracking-[0.2em] text-[#ff5a36]">
            Menu
          </p>

          <h2 className="mt-1 text-2xl font-black">
            Recommended dishes
          </h2>

          <p className="mt-1 text-sm text-neutral-500">
            Order your favorite dishes from{" "}
            {restaurant.name}.
          </p>

        </div>


        {/* =================================
            FOOD ITEMS
        ================================= */}

        {restaurantFoods.length > 0 ? (

          <div className="rounded-2xl border border-neutral-100 bg-white px-5">

            {restaurantFoods.map((food) => (
              <FoodCard
                key={food.id}
                food={food}
                onAdd={handleAddToCart}
              />
            ))}

          </div>

        ) : (

          <div className="rounded-2xl border border-neutral-100 bg-white px-6 py-16 text-center">

            <div className="text-5xl">
              🍴
            </div>

            <h3 className="mt-4 text-xl font-black">
              No dishes available
            </h3>

            <p className="mt-2 text-sm text-neutral-500">
              This restaurant doesn't have menu items yet.
            </p>

            <button
              type="button"
              onClick={() => navigate("/restaurants")}
              className="mt-6 rounded-xl bg-[#ff5a36] px-5 py-3 text-sm font-black text-white transition hover:bg-[#e94b2d]"
            >
              Explore other restaurants
            </button>

          </div>

        )}

      </section>

    </main>
  );
}

export default RestaurantDetails;