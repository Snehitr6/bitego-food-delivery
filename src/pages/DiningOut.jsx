import { useMemo, useState } from "react";
import {
  Search,
  MapPin,
  Star,
  Clock3,
  Users,
  CalendarDays,
  ArrowRight,
  SlidersHorizontal,
} from "lucide-react";
import { useNavigate } from "react-router-dom";

import { restaurants } from "../data/restaurants";
import Footer from "../components/Footer";

function DiningOut() {
  const navigate = useNavigate();

  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");

  const diningCategories = [
    "All",
    "North Indian",
    "South Indian",
    "Chinese",
    "Italian",
    "Biryani",
    "Cafe",
    "Desserts",
  ];

  /* =====================================================
     FILTER RESTAURANTS
  ===================================================== */

  const filteredRestaurants = useMemo(() => {
    return restaurants.filter((restaurant) => {
      const searchText = `
        ${restaurant.name}
        ${restaurant.cuisine}
        ${restaurant.category}
      `.toLowerCase();

      const matchesSearch = searchText.includes(
        search.toLowerCase()
      );

      const matchesCategory =
        category === "All" ||
        searchText.includes(category.toLowerCase());

      return matchesSearch && matchesCategory;
    });
  }, [search, category]);

  /* =====================================================
     RESERVE TABLE
  ===================================================== */

  const handleReserve = (restaurant) => {
    navigate(`/reserve/${restaurant.id}`);
  };

  return (
    <>
      <main className="bg-[#fafafa]">

        {/* =================================================
            HERO
        ================================================= */}

        <section className="container-app pt-6 sm:pt-10">

          <div className="relative overflow-hidden rounded-[28px] bg-[#171717]">

            <div className="grid items-center lg:grid-cols-2">

              {/* CONTENT */}

              <div className="px-6 py-10 sm:px-10 sm:py-14 lg:px-14">

                <div className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-2 text-xs font-black text-white">
                  🍽️
                  <span>Discover great places to eat</span>
                </div>

                <h1 className="mt-6 max-w-xl text-4xl font-black leading-tight tracking-tight text-white sm:text-5xl">

                  Dine out.
                  <br />

                  <span className="text-[#ff5a36]">
                    Make memories.
                  </span>

                </h1>

                <p className="mt-5 max-w-lg text-sm leading-6 text-neutral-400 sm:text-base sm:leading-7">
                  Discover the best restaurants around you,
                  explore menus, check offers and reserve your
                  table in just a few taps.
                </p>

                {/* LOCATION */}

                <div className="mt-7 flex items-center gap-3 rounded-xl bg-white p-3">

                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-orange-50 text-[#ff5a36]">
                    <MapPin size={19} />
                  </div>

                  <div className="min-w-0">
                    <p className="text-[10px] font-bold uppercase tracking-wider text-neutral-400">
                      Dining near
                    </p>

                    <p className="truncate text-sm font-black text-neutral-900">
                      Your current location
                    </p>
                  </div>

                </div>

              </div>


              {/* IMAGE */}

              <div className="hidden h-full min-h-[390px] lg:block">

                <img
                  src="https://images.unsplash.com/photo-1515003197210-e0cd71810b5f?auto=format&fit=crop&w=1200&q=85"
                  alt="Restaurant dining"
                  className="h-full w-full object-cover"
                />

              </div>

            </div>

          </div>

        </section>


        {/* =================================================
            QUICK BENEFITS
        ================================================= */}

        <section className="container-app mt-5 sm:mt-6">

          <div className="grid grid-cols-3 overflow-hidden rounded-2xl border border-neutral-100 bg-white shadow-sm">

            <div className="flex min-h-[88px] flex-col items-center justify-center gap-2 border-r border-neutral-100 px-2 text-center sm:flex-row sm:gap-3">

              <CalendarDays
                size={22}
                className="text-[#ff5a36]"
              />

              <div>
                <p className="text-[10px] font-black sm:text-xs">
                  Easy booking
                </p>

                <p className="hidden text-[10px] text-neutral-400 sm:block">
                  Reserve in seconds
                </p>
              </div>

            </div>


            <div className="flex min-h-[88px] flex-col items-center justify-center gap-2 border-r border-neutral-100 px-2 text-center sm:flex-row sm:gap-3">

              <Users
                size={22}
                className="text-blue-500"
              />

              <div>
                <p className="text-[10px] font-black sm:text-xs">
                  Any group size
                </p>

                <p className="hidden text-[10px] text-neutral-400 sm:block">
                  Tables for everyone
                </p>
              </div>

            </div>


            <div className="flex min-h-[88px] flex-col items-center justify-center gap-2 px-2 text-center sm:flex-row sm:gap-3">

              <Star
                size={22}
                className="text-amber-500"
                fill="currentColor"
              />

              <div>
                <p className="text-[10px] font-black sm:text-xs">
                  Top rated
                </p>

                <p className="hidden text-[10px] text-neutral-400 sm:block">
                  Loved by diners
                </p>
              </div>

            </div>

          </div>

        </section>


        {/* =================================================
            SEARCH
        ================================================= */}

        <section className="container-app mt-8 sm:mt-10">

          <div className="rounded-2xl border border-neutral-100 bg-white p-3 sm:p-4">

            <div className="flex flex-col gap-3 sm:flex-row">

              <div className="relative flex-1">

                <Search
                  size={19}
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-neutral-400"
                />

                <input
                  type="text"
                  value={search}
                  onChange={(e) =>
                    setSearch(e.target.value)
                  }
                  placeholder="Search restaurants, cuisines..."
                  className="h-12 w-full rounded-xl border border-neutral-200 bg-neutral-50 pl-11 pr-4 text-sm font-medium outline-none transition focus:border-[#ff5a36] focus:bg-white"
                />

              </div>


              <button
                type="button"
                className="flex h-12 items-center justify-center gap-2 rounded-xl border border-neutral-200 px-5 text-sm font-black text-neutral-700 hover:border-[#ff5a36] hover:text-[#ff5a36]"
              >
                <SlidersHorizontal size={17} />
                Filters
              </button>

            </div>


            {/* CATEGORY FILTER */}

            <div className="hide-scrollbar mt-3 flex gap-2 overflow-x-auto pb-1">

              {diningCategories.map((item) => (

                <button
                  key={item}
                  type="button"
                  onClick={() => setCategory(item)}
                  className={`whitespace-nowrap rounded-xl px-4 py-2.5 text-xs font-black transition ${
                    category === item
                      ? "bg-neutral-950 text-white"
                      : "border border-neutral-200 bg-white text-neutral-600 hover:border-[#ff5a36] hover:text-[#ff5a36]"
                  }`}
                >
                  {item}
                </button>

              ))}

            </div>

          </div>

        </section>


        {/* =================================================
            RESTAURANT HEADER
        ================================================= */}

        <section className="container-app mt-10 sm:mt-12">

          <div className="flex items-end justify-between">

            <div>

              <p className="text-[11px] font-black uppercase tracking-[0.2em] text-[#ff5a36]">
                Explore
              </p>

              <h2 className="mt-1 text-2xl font-black tracking-tight sm:text-3xl">
                Best places to dine
              </h2>

              <p className="mt-2 text-sm text-neutral-500">
                {filteredRestaurants.length} restaurants found
              </p>

            </div>

          </div>


          {/* =================================================
              RESTAURANT GRID
          ================================================= */}

          {filteredRestaurants.length > 0 ? (

            <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">

              {filteredRestaurants.map((restaurant) => (

                <article
                  key={restaurant.id}
                  className="group overflow-hidden rounded-2xl border border-neutral-100 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-xl"
                >

                  {/* IMAGE */}

                  <div className="relative aspect-[1.55] overflow-hidden">

                    <img
                      src={restaurant.image}
                      alt={restaurant.name}
                      className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                    />


                    {/* OFFER */}

                    <span className="absolute left-3 top-3 rounded-lg bg-white px-2.5 py-1.5 text-[10px] font-black text-[#e94b2d] shadow-sm">
                      {restaurant.offer}
                    </span>


                    {/* RATING */}

                    <span className="absolute right-3 top-3 flex items-center gap-1 rounded-lg bg-green-600 px-2.5 py-1.5 text-xs font-black text-white">
                      <Star
                        size={11}
                        fill="currentColor"
                      />
                      {restaurant.rating}
                    </span>

                  </div>


                  {/* CONTENT */}

                  <div className="p-4">

                    <div className="flex items-start justify-between gap-3">

                      <div className="min-w-0">

                        <h3 className="truncate text-base font-black text-neutral-900">
                          {restaurant.name}
                        </h3>

                        <p className="mt-1 line-clamp-1 text-xs text-neutral-500">
                          {restaurant.cuisine}
                        </p>

                      </div>

                      <span className="shrink-0 text-xs font-bold text-neutral-500">
                        {restaurant.priceRange}
                      </span>

                    </div>


                    {/* DETAILS */}

                    <div className="mt-4 flex items-center gap-3 text-[11px] font-bold text-neutral-500">

                      <span className="flex items-center gap-1">
                        <Clock3 size={13} />
                        {restaurant.deliveryTime}
                      </span>

                      <span>
                        ₹{restaurant.deliveryFee}
                      </span>

                      <span>
                        {restaurant.reviews?.toLocaleString() || "500"}+
                        reviews
                      </span>

                    </div>


                    {/* ACTIONS */}

                    <div className="mt-4 flex gap-2">

                      <button
                        type="button"
                        onClick={() =>
                          navigate(
                            `/restaurant/${restaurant.id}`
                          )
                        }
                        className="flex h-10 flex-1 items-center justify-center rounded-xl border border-neutral-200 text-xs font-black text-neutral-700 hover:border-[#ff5a36] hover:text-[#ff5a36]"
                      >
                        View restaurant
                      </button>


                      <button
                        type="button"
                        onClick={() =>
                          handleReserve(restaurant)
                        }
                        className="flex h-10 flex-1 items-center justify-center gap-1 rounded-xl bg-[#ff5a36] text-xs font-black text-white hover:bg-[#e94b2d]"
                      >
                        Reserve table
                        <ArrowRight size={14} />
                      </button>

                    </div>

                  </div>

                </article>

              ))}

            </div>

          ) : (

            /* EMPTY STATE */

            <div className="mt-6 rounded-2xl border border-neutral-100 bg-white px-5 py-16 text-center">

              <div className="text-5xl">
                🍽️
              </div>

              <h3 className="mt-4 text-xl font-black">
                No restaurants found
              </h3>

              <p className="mt-2 text-sm text-neutral-500">
                Try another restaurant or cuisine.
              </p>

              <button
                type="button"
                onClick={() => {
                  setSearch("");
                  setCategory("All");
                }}
                className="mt-5 rounded-xl bg-neutral-950 px-5 py-3 text-xs font-black text-white hover:bg-[#ff5a36]"
              >
                Clear filters
              </button>

            </div>

          )}

        </section>


        {/* =================================================
            DINING OFFER
        ================================================= */}

        <section className="container-app mt-12 pb-12 sm:mt-16 sm:pb-16">

          <div className="overflow-hidden rounded-3xl bg-[#fff0ea]">

            <div className="grid items-center lg:grid-cols-2">

              <div className="px-6 py-9 sm:px-10">

                <div className="inline-flex items-center gap-2 rounded-full bg-white px-3 py-1.5 text-[10px] font-black uppercase tracking-wider text-[#ff5a36]">
                  ✨ Dining offer
                </div>

                <h2 className="mt-4 text-2xl font-black text-neutral-950 sm:text-3xl">
                  Make your next dinner special.
                </h2>

                <p className="mt-3 max-w-lg text-sm leading-6 text-neutral-600">
                  Find restaurants with exclusive dining
                  offers and reserve your table before you
                  arrive.
                </p>

                <button
                  type="button"
                  onClick={() => {
                    window.scrollTo({
                      top: 0,
                      behavior: "smooth",
                    });
                  }}
                  className="mt-6 inline-flex h-11 items-center gap-2 rounded-xl bg-neutral-950 px-5 text-sm font-black text-white hover:bg-[#ff5a36]"
                >
                  Find a table
                  <ArrowRight size={17} />
                </button>

              </div>


              <div className="hidden h-[240px] lg:block">

                <img
                  src="https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=1000&q=85"
                  alt="Restaurant table"
                  className="h-full w-full object-cover"
                />

              </div>

            </div>

          </div>

        </section>

      </main>


      <Footer />
    </>
  );
}

export default DiningOut;