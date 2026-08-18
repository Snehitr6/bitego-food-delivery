import { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";

import {
  Search,
  MapPin,
  ChevronDown,
  Clock3,
  Percent,
  Heart,
  Star,
  ArrowRight,
  ShoppingBag,
  Utensils,
  ShieldCheck,
} from "lucide-react";

import { restaurants } from "../data/restaurants";
import { foods, categories } from "../data/foods";

import RestaurantCard from "../components/RestaurantCard";
import FoodCard from "../components/FoodCard";
import Footer from "../components/Footer";

function Home({ onAdd }) {
  const navigate = useNavigate();

  const [search, setSearch] = useState("");
  const [activeCategory, setActiveCategory] = useState("All");
  const [activeType, setActiveType] = useState("All");

  // ===================================================
  // FILTER FOODS
  // ===================================================

  const filteredFoods = useMemo(() => {
    return foods.filter((food) => {
      const searchText =
        `${food.name} ${food.category} ${food.description}`.toLowerCase();

      const matchesSearch =
        searchText.includes(search.toLowerCase());

      const matchesCategory =
        activeCategory === "All" ||
        food.category === activeCategory;

      const matchesType =
        activeType === "All" ||
        (activeType === "Veg" && food.veg) ||
        (activeType === "Non-Veg" && !food.veg);

      return (
        matchesSearch &&
        matchesCategory &&
        matchesType
      );
    });
  }, [search, activeCategory, activeType]);

  // ===================================================
  // SEARCH
  // ===================================================

  const handleSearch = (e) => {
    e.preventDefault();

    if (search.trim()) {
      navigate(
        `/restaurants?search=${encodeURIComponent(
          search.trim()
        )}`
      );
    }
  };

  // ===================================================
  // CATEGORY CLICK
  // ===================================================

  const handleCategory = (name) => {
    setActiveCategory(name);

    const section =
      document.getElementById("popular-food");

    if (section) {
      section.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }
  };

  // ===================================================
  // RESTAURANTS
  // ===================================================

  const popularRestaurants = restaurants.slice(0, 6);

  // ===================================================
  // DISPLAY FOODS
  // ===================================================

  const displayedFoods = filteredFoods.slice(0, 8);

  return (
    <div className="bg-[#fafafa]">

      {/* =================================================
          HERO
      ================================================= */}

      <section className="container-app pt-5 sm:pt-8">

        <div className="relative overflow-hidden rounded-[28px] bg-[#fff0e9] px-6 py-8 sm:px-10 sm:py-12 lg:px-14 lg:py-14">

          {/* DECORATION */}

          <div className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-orange-100/70 blur-2xl" />

          <div className="pointer-events-none absolute -bottom-20 right-20 h-40 w-40 rounded-full bg-white/70 blur-3xl" />


          <div className="relative max-w-2xl">

            {/* OFFER */}

            <div className="inline-flex items-center gap-2 rounded-full border border-orange-100 bg-white px-4 py-2 text-xs font-black text-[#ff5a36] shadow-sm">
              🔥
              <span>50% OFF on your first order</span>
            </div>


            {/* TITLE */}

            <h1 className="mt-6 text-4xl font-black leading-[1.05] tracking-tight text-neutral-950 sm:text-5xl lg:text-6xl">

              Good food.

              <span className="block text-[#ff5a36]">
                Good mood.
              </span>

            </h1>


            {/* DESCRIPTION */}

            <p className="mt-5 max-w-lg text-sm leading-7 text-neutral-600 sm:text-base">
              Order from your favorite restaurants and get
              delicious food delivered straight to your
              doorstep.
            </p>


            {/* BUTTONS */}

            <div className="mt-7 flex flex-wrap gap-3">

              <button
                type="button"
                onClick={() => navigate("/restaurants")}
                className="inline-flex h-12 items-center gap-2 rounded-xl bg-[#ff5a36] px-6 text-sm font-black text-white shadow-sm transition hover:-translate-y-0.5 hover:bg-[#e94b2d]"
              >
                Order now
                <ArrowRight size={17} />
              </button>

              <button
                type="button"
                onClick={() =>
                  document
                    .getElementById("categories")
                    ?.scrollIntoView({
                      behavior: "smooth",
                    })
                }
                className="h-12 rounded-xl border border-neutral-200 bg-white px-6 text-sm font-bold text-neutral-800 transition hover:bg-neutral-50"
              >
                Explore food
              </button>

            </div>


            {/* BENEFITS */}

            <div className="mt-8 flex flex-wrap gap-x-7 gap-y-3">

              <div className="flex items-center gap-2 text-xs font-bold text-neutral-600">
                <Clock3
                  size={16}
                  className="text-[#ff5a36]"
                />
                25 min delivery
              </div>

              <div className="flex items-center gap-2 text-xs font-bold text-neutral-600">
                <Percent
                  size={16}
                  className="text-[#ff5a36]"
                />
                Best offers
              </div>

              <div className="flex items-center gap-2 text-xs font-bold text-neutral-600">
                <MapPin
                  size={16}
                  className="text-[#ff5a36]"
                />
                Local favorites
              </div>

            </div>

          </div>

        </div>

      </section>


      {/* =================================================
          LOCATION + SEARCH
      ================================================= */}

      <section className="container-app mt-6">

        <div className="flex flex-col gap-3 md:flex-row">

          {/* LOCATION */}

          <button
            type="button"
            className="flex h-14 items-center gap-3 rounded-2xl border border-neutral-100 bg-white px-4 text-left shadow-sm md:w-64"
          >

            <MapPin
              size={19}
              className="shrink-0 text-[#ff5a36]"
            />

            <div className="min-w-0 flex-1">

              <p className="text-[10px] font-black uppercase tracking-wider text-neutral-400">
                Deliver to
              </p>

              <p className="truncate text-sm font-black text-neutral-900">
                Bengaluru, India
              </p>

            </div>

            <ChevronDown
              size={17}
              className="text-neutral-400"
            />

          </button>


          {/* SEARCH */}

          <form
            onSubmit={handleSearch}
            className="relative flex-1"
          >

            <Search
              size={20}
              className="absolute left-4 top-1/2 -translate-y-1/2 text-neutral-400"
            />

            <input
              value={search}
              onChange={(e) =>
                setSearch(e.target.value)
              }
              placeholder="Search restaurants, food or dishes..."
              className="h-14 w-full rounded-2xl border border-neutral-200 bg-white pl-12 pr-28 text-sm outline-none transition focus:border-[#ff5a36] focus:ring-4 focus:ring-orange-100"
            />

            <button
              type="submit"
              className="absolute right-2 top-2 h-10 rounded-xl bg-[#ff5a36] px-4 text-xs font-black text-white transition hover:bg-[#e94b2d]"
            >
              Search
            </button>

          </form>

        </div>

      </section>


      {/* =================================================
          CATEGORIES
      ================================================= */}

      <section
        id="categories"
        className="container-app mt-10"
      >

        <div className="flex items-end justify-between">

          <div>

            <p className="text-xs font-black uppercase tracking-[0.2em] text-[#ff5a36]">
              Explore
            </p>

            <h2 className="mt-1 text-2xl font-black sm:text-3xl">
              What are you craving?
            </h2>

          </div>

          <button
            type="button"
            onClick={() =>
              navigate("/restaurants")
            }
            className="hidden items-center gap-1 text-xs font-black text-[#ff5a36] sm:flex"
          >
            View all
            <ArrowRight size={14} />
          </button>

        </div>


        {/* CATEGORY SCROLL */}

        <div className="hide-scrollbar mt-5 flex gap-3 overflow-x-auto pb-2">

          {/* ALL */}

          <button
            type="button"
            onClick={() => handleCategory("All")}
            className={`group w-[94px] shrink-0 rounded-2xl border p-2.5 text-center transition ${
              activeCategory === "All"
                ? "border-[#ff5a36] bg-orange-50"
                : "border-neutral-100 bg-white hover:-translate-y-1 hover:shadow-md"
            }`}
          >

            <div className="mx-auto flex h-14 w-full items-center justify-center overflow-hidden rounded-xl bg-white text-2xl shadow-sm">
              ✨
            </div>

            <p
              className={`mt-2 text-xs font-black ${
                activeCategory === "All"
                  ? "text-[#ff5a36]"
                  : "text-neutral-700"
              }`}
            >
              All
            </p>

          </button>


          {/* REAL CATEGORY IMAGES */}

          {categories.map((category) => (

            <button
              key={category.id}
              type="button"
              onClick={() =>
                handleCategory(category.name)
              }
              className={`group w-[94px] shrink-0 rounded-2xl border p-2.5 text-center transition ${
                activeCategory === category.name
                  ? "border-[#ff5a36] bg-orange-50"
                  : "border-neutral-100 bg-white hover:-translate-y-1 hover:shadow-md"
              }`}
            >

              <div className="h-14 w-full overflow-hidden rounded-xl bg-neutral-100">

                <img
                  src={category.image}
                  alt={category.name}
                  className="h-full w-full object-cover transition duration-300 group-hover:scale-110"
                />

              </div>

              <p
                className={`mt-2 truncate text-xs font-black ${
                  activeCategory === category.name
                    ? "text-[#ff5a36]"
                    : "text-neutral-700"
                }`}
              >
                {category.name}
              </p>

            </button>

          ))}

        </div>

      </section>


      {/* =================================================
          FOOD FILTER
      ================================================= */}

      <section
        id="popular-food"
        className="container-app mt-10 scroll-mt-24"
      >

        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">

          <div>

            <p className="text-xs font-black uppercase tracking-[0.2em] text-[#ff5a36]">
              Popular
            </p>

            <h2 className="mt-1 text-2xl font-black sm:text-3xl">
              Popular dishes
            </h2>

          </div>


          {/* VEG FILTER */}

          <div className="flex gap-2">

            <button
              type="button"
              onClick={() =>
                setActiveType("All")
              }
              className={`rounded-xl px-4 py-2 text-xs font-black transition ${
                activeType === "All"
                  ? "bg-neutral-950 text-white"
                  : "border border-neutral-200 bg-white text-neutral-600"
              }`}
            >
              All
            </button>

            <button
              type="button"
              onClick={() =>
                setActiveType("Veg")
              }
              className={`rounded-xl px-4 py-2 text-xs font-black transition ${
                activeType === "Veg"
                  ? "bg-green-600 text-white"
                  : "border border-neutral-200 bg-white text-neutral-600"
              }`}
            >
              🟢 Veg
            </button>

            <button
              type="button"
              onClick={() =>
                setActiveType("Non-Veg")
              }
              className={`rounded-xl px-4 py-2 text-xs font-black transition ${
                activeType === "Non-Veg"
                  ? "bg-red-500 text-white"
                  : "border border-neutral-200 bg-white text-neutral-600"
              }`}
            >
              🔴 Non-Veg
            </button>

          </div>

        </div>


        {/* FOOD GRID */}

        {displayedFoods.length > 0 ? (

          <div className="mt-5 grid gap-4 sm:grid-cols-2">

            {displayedFoods.map((food) => (

              <div
                key={food.id}
                className="rounded-2xl border border-neutral-100 bg-white px-4 shadow-sm"
              >

                <FoodCard
                  food={food}
                  onAdd={onAdd}
                />

              </div>

            ))}

          </div>

        ) : (

          <div className="mt-5 rounded-2xl border border-neutral-100 bg-white py-16 text-center">

            <div className="text-5xl">
              🍽️
            </div>

            <h3 className="mt-4 text-xl font-black">
              No dishes found
            </h3>

            <p className="mt-2 text-sm text-neutral-500">
              Try another category or search.
            </p>

            <button
              type="button"
              onClick={() => {
                setSearch("");
                setActiveCategory("All");
                setActiveType("All");
              }}
              className="mt-5 rounded-xl bg-[#ff5a36] px-5 py-3 text-xs font-black text-white"
            >
              Clear filters
            </button>

          </div>

        )}

      </section>


      {/* =================================================
          POPULAR RESTAURANTS
      ================================================= */}

      <section className="container-app mt-12">

        <div className="flex items-end justify-between">

          <div>

            <p className="text-xs font-black uppercase tracking-[0.2em] text-[#ff5a36]">
              Top picks
            </p>

            <h2 className="mt-1 text-2xl font-black sm:text-3xl">
              Popular restaurants
            </h2>

          </div>

          <button
            type="button"
            onClick={() =>
              navigate("/restaurants")
            }
            className="flex items-center gap-1 text-xs font-black text-[#ff5a36]"
          >
            View all
            <ArrowRight size={14} />
          </button>

        </div>


        <div className="mt-5 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">

          {popularRestaurants.map(
            (restaurant) => (

              <RestaurantCard
                key={restaurant.id}
                restaurant={restaurant}
              />

            )
          )}

        </div>

      </section>


      {/* =================================================
          PROMO SECTION
      ================================================= */}

      <section className="container-app mt-12">

        <div className="grid gap-4 sm:grid-cols-2">

          {/* OFFER */}

          <div className="relative overflow-hidden rounded-3xl bg-neutral-950 p-7 text-white sm:p-8">

            <div className="relative z-10 max-w-sm">

              <p className="text-xs font-black uppercase tracking-[0.2em] text-orange-300">
                Special offer
              </p>

              <h3 className="mt-3 text-2xl font-black sm:text-3xl">
                50% off your first order
              </h3>

              <p className="mt-3 text-sm leading-6 text-neutral-300">
                Get amazing food delivered to your
                doorstep with exclusive new-user offers.
              </p>

              <button
                type="button"
                onClick={() =>
                  navigate("/restaurants")
                }
                className="mt-6 inline-flex items-center gap-2 rounded-xl bg-[#ff5a36] px-5 py-3 text-xs font-black text-white"
              >
                Order now
                <ArrowRight size={15} />
              </button>

            </div>

          </div>


          {/* DINING OUT */}

          <div className="rounded-3xl border border-orange-100 bg-orange-50 p-7 sm:p-8">

            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-white text-[#ff5a36] shadow-sm">
              <Utensils size={21} />
            </div>

            <h3 className="mt-5 text-2xl font-black">
              Dining out
            </h3>

            <p className="mt-2 text-sm leading-6 text-neutral-600">
              Discover restaurants around you,
              explore menus and reserve your table.
            </p>

            <button
              type="button"
              onClick={() =>
                navigate("/dining-out")
              }
              className="mt-5 inline-flex items-center gap-2 rounded-xl bg-white px-5 py-3 text-xs font-black text-neutral-900 shadow-sm transition hover:bg-neutral-950 hover:text-white"
            >
              Explore dining
              <ArrowRight size={15} />
            </button>

          </div>

        </div>

      </section>


      {/* =================================================
          TRUST FEATURES
      ================================================= */}

      <section className="container-app mt-10">

        <div className="grid overflow-hidden rounded-2xl border border-neutral-100 bg-white sm:grid-cols-3">

          <div className="flex items-center gap-3 p-5 sm:justify-center sm:border-r sm:border-neutral-100">

            <div className="text-2xl">
              ⚡
            </div>

            <div>

              <p className="text-xs font-black">
                Fast delivery
              </p>

              <p className="mt-1 text-[10px] text-neutral-500">
                Fresh food at your door
              </p>

            </div>

          </div>


          <div className="flex items-center gap-3 border-t border-neutral-100 p-5 sm:justify-center sm:border-t-0 sm:border-r">

            <ShieldCheck
              size={24}
              className="text-[#ff5a36]"
            />

            <div>

              <p className="text-xs font-black">
                Safe & secure
              </p>

              <p className="mt-1 text-[10px] text-neutral-500">
                Secure ordering experience
              </p>

            </div>

          </div>


          <div className="flex items-center gap-3 border-t border-neutral-100 p-5 sm:justify-center sm:border-t-0">

            <Heart
              size={23}
              className="text-red-500"
              fill="currentColor"
            />

            <div>

              <p className="text-xs font-black">
                Local favorites
              </p>

              <p className="mt-1 text-[10px] text-neutral-500">
                Loved by food lovers
              </p>

            </div>

          </div>

        </div>

      </section>


      {/* =================================================
          FOOTER
      ================================================= */}

      <div className="mt-14">

        <Footer />

      </div>

    </div>
  );
}

export default Home;