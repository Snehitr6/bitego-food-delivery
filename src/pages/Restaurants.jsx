import { useMemo, useState } from "react";
import {
  Search,
  SlidersHorizontal,
  X,
  Leaf,
  Drumstick,
  Star,
  Clock3,
  Bike,
  ChevronDown,
} from "lucide-react";
import { useSearchParams } from "react-router-dom";

import { restaurants } from "../data/restaurants";
import { categories } from "../data/foods";

import RestaurantCard from "../components/RestaurantCard";
import Footer from "../components/Footer";

function Restaurants() {
  const [searchParams] = useSearchParams();

  // =====================================================
  // STATE
  // =====================================================

  const [search, setSearch] = useState(
    searchParams.get("search") || ""
  );

  const [category, setCategory] = useState("All");

  const [showFilters, setShowFilters] = useState(false);

  const [foodType, setFoodType] = useState("All");

  const [rating, setRating] = useState("All");

  const [deliveryTime, setDeliveryTime] = useState("All");

  const [deliveryFee, setDeliveryFee] = useState("All");

  const [sortBy, setSortBy] = useState("Recommended");


  // =====================================================
  // GET RESTAURANT FOOD TYPE
  // =====================================================

  const getFoodType = (restaurant) => {
    if (restaurant.isVeg === true) {
      return "Veg";
    }

    if (restaurant.isVeg === false) {
      return "Non-Veg";
    }

    if (
      restaurant.foodType?.toLowerCase() === "veg" ||
      restaurant.foodType?.toLowerCase() === "vegetarian"
    ) {
      return "Veg";
    }

    if (
      restaurant.foodType?.toLowerCase() === "non-veg" ||
      restaurant.foodType?.toLowerCase() === "nonveg"
    ) {
      return "Non-Veg";
    }

    if (
      restaurant.type?.toLowerCase() === "veg" ||
      restaurant.type?.toLowerCase() === "vegetarian"
    ) {
      return "Veg";
    }

    if (
      restaurant.type?.toLowerCase() === "non-veg" ||
      restaurant.type?.toLowerCase() === "nonveg"
    ) {
      return "Non-Veg";
    }

    return "All";
  };


  // =====================================================
  // GET RATING
  // =====================================================

  const getRating = (restaurant) => {
    return Number(restaurant.rating || 0);
  };


  // =====================================================
  // GET DELIVERY TIME
  // =====================================================

  const getDeliveryTime = (restaurant) => {
    const value = String(
      restaurant.deliveryTime ||
        restaurant.delivery_time ||
        "40"
    );

    const number = parseInt(value);

    return Number.isNaN(number) ? 40 : number;
  };


  // =====================================================
  // GET DELIVERY FEE
  // =====================================================

  const getDeliveryFee = (restaurant) => {
    return Number(
      restaurant.deliveryFee ||
        restaurant.delivery_fee ||
        0
    );
  };


  // =====================================================
  // FILTER + SORT
  // =====================================================

  const filteredRestaurants = useMemo(() => {
    let result = restaurants.filter((restaurant) => {

      // ---------------------------------------------------
      // SEARCH
      // ---------------------------------------------------

      const searchText = `
        ${restaurant.name || ""}
        ${restaurant.cuisine || ""}
        ${restaurant.category || ""}
        ${restaurant.description || ""}
      `.toLowerCase();

      const matchesSearch = searchText.includes(
        search.toLowerCase()
      );


      // ---------------------------------------------------
      // CATEGORY
      // ---------------------------------------------------

      const matchesCategory =
        category === "All" ||
        restaurant.category === category;


      // ---------------------------------------------------
      // VEG / NON VEG
      // ---------------------------------------------------

      const restaurantType = getFoodType(
        restaurant
      );

      const matchesFoodType =
        foodType === "All" ||
        restaurantType === foodType;


      // ---------------------------------------------------
      // RATING
      // ---------------------------------------------------

      const restaurantRating = getRating(
        restaurant
      );

      let matchesRating = true;

      if (rating === "4+") {
        matchesRating = restaurantRating >= 4;
      }

      if (rating === "4.5+") {
        matchesRating = restaurantRating >= 4.5;
      }


      // ---------------------------------------------------
      // DELIVERY TIME
      // ---------------------------------------------------

      const restaurantDeliveryTime =
        getDeliveryTime(restaurant);

      let matchesDeliveryTime = true;

      if (deliveryTime === "30") {
        matchesDeliveryTime =
          restaurantDeliveryTime <= 30;
      }

      if (deliveryTime === "45") {
        matchesDeliveryTime =
          restaurantDeliveryTime <= 45;
      }


      // ---------------------------------------------------
      // DELIVERY FEE
      // ---------------------------------------------------

      const restaurantDeliveryFee =
        getDeliveryFee(restaurant);

      let matchesDeliveryFee = true;

      if (deliveryFee === "free") {
        matchesDeliveryFee =
          restaurantDeliveryFee === 0;
      }

      if (deliveryFee === "low") {
        matchesDeliveryFee =
          restaurantDeliveryFee <= 50;
      }


      return (
        matchesSearch &&
        matchesCategory &&
        matchesFoodType &&
        matchesRating &&
        matchesDeliveryTime &&
        matchesDeliveryFee
      );
    });


    // ===================================================
    // SORT
    // ===================================================

    if (sortBy === "Top rated") {
      result.sort(
        (a, b) =>
          getRating(b) - getRating(a)
      );
    }

    if (sortBy === "Fast delivery") {
      result.sort(
        (a, b) =>
          getDeliveryTime(a) -
          getDeliveryTime(b)
      );
    }

    if (sortBy === "Low delivery fee") {
      result.sort(
        (a, b) =>
          getDeliveryFee(a) -
          getDeliveryFee(b)
      );
    }

    return result;
  }, [
    search,
    category,
    foodType,
    rating,
    deliveryTime,
    deliveryFee,
    sortBy,
  ]);


  // =====================================================
  // CLEAR FILTERS
  // =====================================================

  const clearFilters = () => {
    setSearch("");
    setCategory("All");
    setFoodType("All");
    setRating("All");
    setDeliveryTime("All");
    setDeliveryFee("All");
    setSortBy("Recommended");
  };


  // =====================================================
  // CHECK ACTIVE FILTERS
  // =====================================================

  const activeFilterCount = [
    foodType !== "All",
    rating !== "All",
    deliveryTime !== "All",
    deliveryFee !== "All",
  ].filter(Boolean).length;


  // =====================================================
  // CATEGORY LIST
  // =====================================================

  const categoryList = [
    "All",
    ...categories.map((item) => item.name),
  ];


  return (
    <>
      <main className="container-app py-8 sm:py-12">

        {/* =================================================
            HEADER
        ================================================= */}

        <div>

          <p className="text-xs font-black uppercase tracking-[0.2em] text-[#ff5a36]">
            Discover
          </p>

          <div className="mt-2 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">

            <div>

              <h1 className="text-3xl font-black tracking-tight sm:text-4xl">
                Restaurants near you
              </h1>

              <p className="mt-2 text-sm text-neutral-500">
                Find your next favorite meal from local restaurants.
              </p>

            </div>

            {/* RESULT COUNT */}

            <div className="hidden rounded-full bg-neutral-100 px-4 py-2 text-xs font-bold text-neutral-600 sm:block">
              {filteredRestaurants.length} restaurants
            </div>

          </div>

        </div>


        {/* =================================================
            SEARCH + FILTER BOX
        ================================================= */}

        <div className="mt-8 rounded-2xl border border-neutral-100 bg-white p-3 shadow-sm sm:p-4">

          <div className="flex flex-col gap-3 lg:flex-row">

            {/* SEARCH */}

            <div className="relative flex-1">

              <Search
                size={19}
                className="absolute left-4 top-1/2 -translate-y-1/2 text-neutral-400"
              />

              <input
                value={search}
                onChange={(e) =>
                  setSearch(e.target.value)
                }
                placeholder="Search restaurants, cuisines or dishes..."
                className="h-12 w-full rounded-xl border border-neutral-200 bg-neutral-50 pl-11 pr-4 text-sm outline-none transition placeholder:text-neutral-400 focus:border-[#ff5a36] focus:bg-white"
              />

              {search && (
                <button
                  type="button"
                  onClick={() => setSearch("")}
                  className="absolute right-3 top-1/2 flex h-7 w-7 -translate-y-1/2 items-center justify-center rounded-full bg-neutral-200 text-neutral-600 transition hover:bg-neutral-300"
                >
                  <X size={14} />
                </button>
              )}

            </div>


            {/* FILTER BUTTON */}

            <button
              type="button"
              onClick={() =>
                setShowFilters((value) => !value)
              }
              className={`flex h-12 items-center justify-center gap-2 rounded-xl border px-5 text-sm font-bold transition ${
                showFilters || activeFilterCount > 0
                  ? "border-[#ff5a36] bg-[#fff4ed] text-[#ff5a36]"
                  : "border-neutral-200 bg-white text-neutral-700 hover:border-[#ff5a36]"
              }`}
            >

              <SlidersHorizontal size={17} />

              Filters

              {activeFilterCount > 0 && (
                <span className="flex h-5 min-w-5 items-center justify-center rounded-full bg-[#ff5a36] px-1 text-[10px] text-white">
                  {activeFilterCount}
                </span>
              )}

            </button>

          </div>


          {/* =================================================
              CATEGORY FILTERS
          ================================================= */}

          <div className="hide-scrollbar mt-4 flex gap-2 overflow-x-auto pb-1">

            {categoryList.map((item) => (

              <button
                key={item}
                type="button"
                onClick={() => setCategory(item)}
                className={`whitespace-nowrap rounded-xl px-4 py-2.5 text-xs font-bold transition ${
                  category === item
                    ? "bg-neutral-950 text-white shadow-sm"
                    : "border border-neutral-200 bg-white text-neutral-600 hover:border-[#ff5a36] hover:text-[#ff5a36]"
                }`}
              >
                {item}
              </button>

            ))}

          </div>


          {/* =================================================
              FILTER PANEL
          ================================================= */}

          {showFilters && (

            <div className="mt-4 rounded-2xl border border-neutral-100 bg-neutral-50 p-4">

              <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">


                {/* =========================================
                    FOOD TYPE
                ========================================= */}

                <div>

                  <p className="mb-2 text-xs font-black uppercase tracking-wide text-neutral-500">
                    Food type
                  </p>

                  <div className="grid grid-cols-2 gap-2">

                    <button
                      type="button"
                      onClick={() =>
                        setFoodType("Veg")
                      }
                      className={`flex items-center justify-center gap-2 rounded-xl border px-3 py-3 text-xs font-bold transition ${
                        foodType === "Veg"
                          ? "border-green-500 bg-green-50 text-green-700"
                          : "border-neutral-200 bg-white text-neutral-600 hover:border-green-400"
                      }`}
                    >

                      <span className="flex h-4 w-4 items-center justify-center rounded border-2 border-green-600">
                        <span className="h-1.5 w-1.5 rounded-full bg-green-600" />
                      </span>

                      <Leaf size={14} />

                      Veg

                    </button>


                    <button
                      type="button"
                      onClick={() =>
                        setFoodType("Non-Veg")
                      }
                      className={`flex items-center justify-center gap-2 rounded-xl border px-3 py-3 text-xs font-bold transition ${
                        foodType === "Non-Veg"
                          ? "border-red-500 bg-red-50 text-red-700"
                          : "border-neutral-200 bg-white text-neutral-600 hover:border-red-400"
                      }`}
                    >

                      <span className="flex h-4 w-4 items-center justify-center rounded border-2 border-red-600">
                        <span className="h-1.5 w-1.5 rounded-full bg-red-600" />
                      </span>

                      <Drumstick size={14} />

                      Non-Veg

                    </button>

                  </div>

                </div>


                {/* =========================================
                    RATING
                ========================================= */}

                <div>

                  <p className="mb-2 text-xs font-black uppercase tracking-wide text-neutral-500">
                    Rating
                  </p>

                  <div className="relative">

                    <Star
                      size={15}
                      className="absolute left-3 top-1/2 -translate-y-1/2 fill-yellow-400 text-yellow-400"
                    />

                    <select
                      value={rating}
                      onChange={(e) =>
                        setRating(e.target.value)
                      }
                      className="h-11 w-full appearance-none rounded-xl border border-neutral-200 bg-white pl-9 pr-8 text-xs font-bold text-neutral-700 outline-none focus:border-[#ff5a36]"
                    >
                      <option value="All">
                        Any rating
                      </option>

                      <option value="4+">
                        4.0+ rating
                      </option>

                      <option value="4.5+">
                        4.5+ rating
                      </option>

                    </select>

                    <ChevronDown
                      size={15}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-neutral-400"
                    />

                  </div>

                </div>


                {/* =========================================
                    DELIVERY TIME
                ========================================= */}

                <div>

                  <p className="mb-2 text-xs font-black uppercase tracking-wide text-neutral-500">
                    Delivery time
                  </p>

                  <div className="relative">

                    <Clock3
                      size={15}
                      className="absolute left-3 top-1/2 -translate-y-1/2 text-neutral-500"
                    />

                    <select
                      value={deliveryTime}
                      onChange={(e) =>
                        setDeliveryTime(
                          e.target.value
                        )
                      }
                      className="h-11 w-full appearance-none rounded-xl border border-neutral-200 bg-white pl-9 pr-8 text-xs font-bold text-neutral-700 outline-none focus:border-[#ff5a36]"
                    >

                      <option value="All">
                        Any delivery time
                      </option>

                      <option value="30">
                        Under 30 mins
                      </option>

                      <option value="45">
                        Under 45 mins
                      </option>

                    </select>

                    <ChevronDown
                      size={15}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-neutral-400"
                    />

                  </div>

                </div>


                {/* =========================================
                    DELIVERY FEE
                ========================================= */}

                <div>

                  <p className="mb-2 text-xs font-black uppercase tracking-wide text-neutral-500">
                    Delivery fee
                  </p>

                  <div className="relative">

                    <Bike
                      size={15}
                      className="absolute left-3 top-1/2 -translate-y-1/2 text-neutral-500"
                    />

                    <select
                      value={deliveryFee}
                      onChange={(e) =>
                        setDeliveryFee(
                          e.target.value
                        )
                      }
                      className="h-11 w-full appearance-none rounded-xl border border-neutral-200 bg-white pl-9 pr-8 text-xs font-bold text-neutral-700 outline-none focus:border-[#ff5a36]"
                    >

                      <option value="All">
                        Any delivery fee
                      </option>

                      <option value="free">
                        Free delivery
                      </option>

                      <option value="low">
                        Under ₹50
                      </option>

                    </select>

                    <ChevronDown
                      size={15}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-neutral-400"
                    />

                  </div>

                </div>

              </div>


              {/* =========================================
                  CLEAR FILTERS
              ========================================= */}

              {activeFilterCount > 0 && (

                <button
                  type="button"
                  onClick={clearFilters}
                  className="mt-4 text-xs font-bold text-[#ff5a36] hover:underline"
                >
                  Clear all filters
                </button>

              )}

            </div>

          )}

        </div>


        {/* =================================================
            RESULTS / SORT
        ================================================= */}

        <div className="mt-8 flex items-center justify-between gap-3">

          <div>

            <p className="text-sm font-black text-neutral-900">
              {filteredRestaurants.length} restaurants
            </p>

            <p className="mt-0.5 text-xs text-neutral-400">
              {category !== "All"
                ? `${category} restaurants`
                : "Recommended for you"}
            </p>

          </div>


          {/* SORT */}

          <div className="relative shrink-0">

            <select
              value={sortBy}
              onChange={(e) =>
                setSortBy(e.target.value)
              }
              className="h-10 appearance-none rounded-xl border border-neutral-200 bg-white px-3 pr-8 text-xs font-bold text-neutral-700 outline-none focus:border-[#ff5a36]"
            >

              <option>
                Recommended
              </option>

              <option>
                Top rated
              </option>

              <option>
                Fast delivery
              </option>

              <option>
                Low delivery fee
              </option>

            </select>

            <ChevronDown
              size={14}
              className="pointer-events-none absolute right-2.5 top-1/2 -translate-y-1/2 text-neutral-400"
            />

          </div>

        </div>


        {/* =================================================
            RESTAURANTS
        ================================================= */}

        {filteredRestaurants.length > 0 ? (

          <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">

            {filteredRestaurants.map(
              (restaurant) => (

                <RestaurantCard
                  key={restaurant.id}
                  restaurant={restaurant}
                />

              )
            )}

          </div>

        ) : (

          /* =================================================
             EMPTY STATE
          ================================================= */

          <div className="py-24 text-center">

            <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-orange-50 text-4xl">
              🍽️
            </div>

            <h2 className="mt-5 text-2xl font-black">
              No restaurants found
            </h2>

            <p className="mx-auto mt-2 max-w-sm text-sm text-neutral-500">
              We couldn't find restaurants matching
              your current filters. Try changing your
              search or filters.
            </p>

            <button
              type="button"
              onClick={clearFilters}
              className="mt-6 rounded-xl bg-[#ff5a36] px-5 py-3 text-sm font-bold text-white transition hover:bg-[#e94b2d]"
            >
              Clear filters
            </button>

          </div>

        )}

      </main>

      <Footer />
    </>
  );
}

export default Restaurants;