import { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import {
  ArrowLeft,
  CalendarDays,
  Clock3,
  MapPin,
  Users,
  CheckCircle2,
  Minus,
  Plus,
} from "lucide-react";

import { restaurants } from "../data/restaurants";

function ReserveTable() {
  const navigate = useNavigate();
  const { id } = useParams();

  const restaurant = restaurants.find(
    (item) => String(item.id) === String(id)
  );

  const [guests, setGuests] = useState(2);
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [specialRequest, setSpecialRequest] = useState("");

  const [bookingConfirmed, setBookingConfirmed] = useState(false);
  const [bookingId, setBookingId] = useState("");

  if (!restaurant) {
    return (
      <main className="container-app py-20">
        <div className="mx-auto max-w-md text-center">
          <div className="text-6xl">🍽️</div>

          <h1 className="mt-5 text-2xl font-black">
            Restaurant not found
          </h1>

          <p className="mt-2 text-sm text-neutral-500">
            We couldn't find this restaurant.
          </p>

          <button
            type="button"
            onClick={() => navigate("/dining-out")}
            className="mt-6 rounded-xl bg-neutral-950 px-6 py-3 text-sm font-black text-white"
          >
            Back to Dining Out
          </button>
        </div>
      </main>
    );
  }

  const increaseGuests = () => {
    if (guests < 20) {
      setGuests((value) => value + 1);
    }
  };

  const decreaseGuests = () => {
    if (guests > 1) {
      setGuests((value) => value - 1);
    }
  };

  const handleBooking = (e) => {
    e.preventDefault();

    if (!date || !time || !name || !phone) {
      return;
    }

    const generatedId =
      "BG" +
      Math.floor(100000 + Math.random() * 900000);

    setBookingId(generatedId);
    setBookingConfirmed(true);
  };

  /* =====================================================
     BOOKING SUCCESS
  ===================================================== */

  if (bookingConfirmed) {
    return (
      <main className="min-h-[calc(100vh-68px)] bg-[#fafafa] px-4 py-10 sm:py-16">
        <div className="mx-auto max-w-lg">

          <div className="overflow-hidden rounded-3xl border border-neutral-100 bg-white shadow-sm">

            {/* SUCCESS HEADER */}

            <div className="bg-neutral-950 px-6 py-10 text-center text-white sm:px-10">

              <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-green-500/15">
                <CheckCircle2
                  size={48}
                  className="text-green-400"
                />
              </div>

              <h1 className="mt-5 text-2xl font-black sm:text-3xl">
                Table reserved!
              </h1>

              <p className="mt-2 text-sm text-neutral-400">
                Your reservation has been confirmed.
              </p>

            </div>


            {/* BOOKING DETAILS */}

            <div className="p-6 sm:p-8">

              <div className="rounded-2xl bg-orange-50 p-4 text-center">

                <p className="text-[10px] font-black uppercase tracking-[0.2em] text-[#ff5a36]">
                  Booking ID
                </p>

                <p className="mt-1 text-xl font-black text-neutral-950">
                  {bookingId}
                </p>

              </div>


              <div className="mt-6 flex items-center gap-4">

                <img
                  src={restaurant.image}
                  alt={restaurant.name}
                  className="h-20 w-20 rounded-xl object-cover"
                />

                <div className="min-w-0">

                  <h2 className="truncate text-lg font-black">
                    {restaurant.name}
                  </h2>

                  <p className="mt-1 truncate text-xs text-neutral-500">
                    {restaurant.cuisine}
                  </p>

                </div>

              </div>


              <div className="mt-6 space-y-3">

                <div className="flex items-center justify-between rounded-xl bg-neutral-50 p-3">

                  <span className="flex items-center gap-2 text-xs font-bold text-neutral-500">
                    <CalendarDays size={16} />
                    Date
                  </span>

                  <span className="text-sm font-black">
                    {date}
                  </span>

                </div>


                <div className="flex items-center justify-between rounded-xl bg-neutral-50 p-3">

                  <span className="flex items-center gap-2 text-xs font-bold text-neutral-500">
                    <Clock3 size={16} />
                    Time
                  </span>

                  <span className="text-sm font-black">
                    {time}
                  </span>

                </div>


                <div className="flex items-center justify-between rounded-xl bg-neutral-50 p-3">

                  <span className="flex items-center gap-2 text-xs font-bold text-neutral-500">
                    <Users size={16} />
                    Guests
                  </span>

                  <span className="text-sm font-black">
                    {guests}{" "}
                    {guests === 1 ? "Guest" : "Guests"}
                  </span>

                </div>

              </div>


              <div className="mt-6 rounded-xl border border-neutral-100 p-4">

                <p className="text-xs font-bold text-neutral-400">
                  Reserved for
                </p>

                <p className="mt-1 text-sm font-black">
                  {name}
                </p>

                <p className="mt-1 text-xs text-neutral-500">
                  {phone}
                </p>

              </div>


              <button
                type="button"
                onClick={() => navigate("/dining-out")}
                className="mt-6 h-12 w-full rounded-xl bg-[#ff5a36] text-sm font-black text-white transition hover:bg-[#e94b2d]"
              >
                Explore more restaurants
              </button>


              <button
                type="button"
                onClick={() => navigate("/")}
                className="mt-2 h-12 w-full rounded-xl border border-neutral-200 bg-white text-sm font-black text-neutral-700 hover:bg-neutral-50"
              >
                Back to Home
              </button>

            </div>

          </div>

        </div>
      </main>
    );
  }

  /* =====================================================
     RESERVATION FORM
  ===================================================== */

  return (
    <main className="min-h-[calc(100vh-68px)] bg-[#fafafa] py-6 sm:py-10">

      <div className="container-app">

        {/* BACK */}

        <button
          type="button"
          onClick={() => navigate("/dining-out")}
          className="mb-5 flex items-center gap-2 text-sm font-black text-neutral-600 hover:text-[#ff5a36]"
        >
          <ArrowLeft size={17} />
          Back to Dining Out
        </button>


        <div className="grid gap-6 lg:grid-cols-[1fr_380px]">

          {/* =================================================
              FORM
          ================================================= */}

          <section className="rounded-3xl border border-neutral-100 bg-white p-5 shadow-sm sm:p-8">

            <div>

              <p className="text-[11px] font-black uppercase tracking-[0.2em] text-[#ff5a36]">
                Reserve a table
              </p>

              <h1 className="mt-2 text-2xl font-black sm:text-3xl">
                Plan your dining experience
              </h1>

              <p className="mt-2 text-sm leading-6 text-neutral-500">
                Choose your date, time and number of guests.
              </p>

            </div>


            <form
              onSubmit={handleBooking}
              className="mt-8 space-y-6"
            >

              {/* DATE */}

              <div>

                <label className="mb-2 block text-xs font-black text-neutral-800">
                  Date
                </label>

                <div className="relative">

                  <CalendarDays
                    size={18}
                    className="absolute left-4 top-1/2 -translate-y-1/2 text-neutral-400"
                  />

                  <input
                    type="date"
                    value={date}
                    min={new Date().toISOString().split("T")[0]}
                    onChange={(e) => setDate(e.target.value)}
                    className="h-12 w-full rounded-xl border border-neutral-200 bg-neutral-50 pl-11 pr-4 text-sm font-semibold outline-none transition focus:border-[#ff5a36] focus:bg-white"
                    required
                  />

                </div>

              </div>


              {/* TIME */}

              <div>

                <label className="mb-2 block text-xs font-black text-neutral-800">
                  Time
                </label>

                <div className="grid grid-cols-3 gap-2 sm:grid-cols-4">

                  {[
                    "12:00 PM",
                    "12:30 PM",
                    "1:00 PM",
                    "1:30 PM",
                    "7:00 PM",
                    "7:30 PM",
                    "8:00 PM",
                    "8:30 PM",
                    "9:00 PM",
                    "9:30 PM",
                    "10:00 PM",
                    "10:30 PM",
                  ].map((item) => (

                    <button
                      key={item}
                      type="button"
                      onClick={() => setTime(item)}
                      className={`rounded-xl border px-2 py-3 text-xs font-black transition ${
                        time === item
                          ? "border-[#ff5a36] bg-[#ff5a36] text-white"
                          : "border-neutral-200 bg-white text-neutral-600 hover:border-[#ff5a36] hover:text-[#ff5a36]"
                      }`}
                    >
                      {item}
                    </button>

                  ))}

                </div>

              </div>


              {/* GUESTS */}

              <div>

                <label className="mb-2 block text-xs font-black text-neutral-800">
                  Number of guests
                </label>

                <div className="flex h-12 items-center justify-between rounded-xl border border-neutral-200 bg-neutral-50 px-3">

                  <div className="flex items-center gap-3">

                    <Users
                      size={18}
                      className="text-[#ff5a36]"
                    />

                    <span className="text-sm font-black">
                      {guests}{" "}
                      {guests === 1 ? "Guest" : "Guests"}
                    </span>

                  </div>


                  <div className="flex items-center gap-2">

                    <button
                      type="button"
                      onClick={decreaseGuests}
                      disabled={guests <= 1}
                      className="flex h-8 w-8 items-center justify-center rounded-lg border border-neutral-200 bg-white disabled:opacity-40"
                    >
                      <Minus size={15} />
                    </button>


                    <button
                      type="button"
                      onClick={increaseGuests}
                      disabled={guests >= 20}
                      className="flex h-8 w-8 items-center justify-center rounded-lg border border-neutral-200 bg-white disabled:opacity-40"
                    >
                      <Plus size={15} />
                    </button>

                  </div>

                </div>

              </div>


              {/* PERSONAL DETAILS */}

              <div className="grid gap-4 sm:grid-cols-2">

                <div>

                  <label className="mb-2 block text-xs font-black text-neutral-800">
                    Your name
                  </label>

                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Enter your name"
                    className="h-12 w-full rounded-xl border border-neutral-200 bg-neutral-50 px-4 text-sm outline-none transition focus:border-[#ff5a36] focus:bg-white"
                    required
                  />

                </div>


                <div>

                  <label className="mb-2 block text-xs font-black text-neutral-800">
                    Phone number
                  </label>

                  <input
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="Enter phone number"
                    className="h-12 w-full rounded-xl border border-neutral-200 bg-neutral-50 px-4 text-sm outline-none transition focus:border-[#ff5a36] focus:bg-white"
                    required
                  />

                </div>

              </div>


              {/* SPECIAL REQUEST */}

              <div>

                <label className="mb-2 block text-xs font-black text-neutral-800">
                  Special request
                  <span className="ml-1 font-medium text-neutral-400">
                    (optional)
                  </span>
                </label>

                <textarea
                  value={specialRequest}
                  onChange={(e) =>
                    setSpecialRequest(e.target.value)
                  }
                  placeholder="Birthday, anniversary, window seat..."
                  rows={4}
                  className="w-full resize-none rounded-xl border border-neutral-200 bg-neutral-50 px-4 py-3 text-sm outline-none transition focus:border-[#ff5a36] focus:bg-white"
                />

              </div>


              {/* SUBMIT */}

              <button
                type="submit"
                className="h-13 w-full rounded-xl bg-[#ff5a36] px-6 py-3.5 text-sm font-black text-white transition hover:bg-[#e94b2d] active:scale-[0.99]"
              >
                Confirm reservation
              </button>

            </form>

          </section>


          {/* =================================================
              RESTAURANT CARD
          ================================================= */}

          <aside className="h-fit lg:sticky lg:top-24">

            <div className="overflow-hidden rounded-3xl border border-neutral-100 bg-white shadow-sm">

              <div className="relative aspect-[1.5]">

                <img
                  src={restaurant.image}
                  alt={restaurant.name}
                  className="h-full w-full object-cover"
                />

                <span className="absolute left-4 top-4 rounded-lg bg-white px-3 py-1.5 text-xs font-black text-[#ff5a36] shadow-sm">
                  {restaurant.offer}
                </span>

              </div>


              <div className="p-5">

                <h2 className="text-xl font-black">
                  {restaurant.name}
                </h2>

                <p className="mt-1 text-xs leading-5 text-neutral-500">
                  {restaurant.cuisine}
                </p>


                <div className="mt-4 flex flex-wrap gap-2">

                  <span className="flex items-center gap-1 rounded-lg bg-green-50 px-2.5 py-1.5 text-xs font-black text-green-700">
                    ⭐ {restaurant.rating}
                  </span>

                  <span className="rounded-lg bg-neutral-100 px-2.5 py-1.5 text-xs font-black text-neutral-600">
                    {restaurant.reviews?.toLocaleString() || "500"} reviews
                  </span>

                  <span className="rounded-lg bg-neutral-100 px-2.5 py-1.5 text-xs font-black text-neutral-600">
                    {restaurant.priceRange}
                  </span>

                </div>


                <div className="mt-5 space-y-3 border-t border-neutral-100 pt-5">

                  <div className="flex items-center gap-3">

                    <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-orange-50 text-[#ff5a36]">
                      <Clock3 size={17} />
                    </div>

                    <div>
                      <p className="text-[10px] font-bold text-neutral-400">
                        Opening hours
                      </p>

                      <p className="text-xs font-black">
                        11:00 AM - 11:00 PM
                      </p>
                    </div>

                  </div>


                  <div className="flex items-center gap-3">

                    <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-orange-50 text-[#ff5a36]">
                      <MapPin size={17} />
                    </div>

                    <div>
                      <p className="text-[10px] font-bold text-neutral-400">
                        Location
                      </p>

                      <p className="text-xs font-black">
                        Near your location
                      </p>
                    </div>

                  </div>

                </div>

              </div>

            </div>

          </aside>

        </div>

      </div>

    </main>
  );
}

export default ReserveTable;