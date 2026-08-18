import {
  ArrowLeft,
  Check,
  CreditCard,
  MapPin,
  Smartphone,
  Wallet,
} from "lucide-react";

import { useState } from "react";
import { useNavigate } from "react-router-dom";

import OrderSummary from "../components/OrderSummary";

function Checkout({ cart = [], totals = {} }) {
  const navigate = useNavigate();

  const [paymentMethod, setPaymentMethod] =
    useState("card");

  const [address, setAddress] = useState("");
  const [phone, setPhone] = useState("");
  const [promo, setPromo] = useState("");

  const [promoApplied, setPromoApplied] =
    useState(false);

  const [placingOrder, setPlacingOrder] =
    useState(false);

  // =====================================================
  // EMPTY CART
  // =====================================================

  if (cart.length === 0) {
    return (
      <main className="container-app flex min-h-[70vh] items-center justify-center py-12">
        <div className="w-full max-w-md text-center">

          <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-orange-50 text-3xl">
            🛒
          </div>

          <h1 className="mt-6 text-2xl font-black">
            Your cart is empty
          </h1>

          <p className="mt-2 text-sm leading-6 text-neutral-500">
            Add some delicious food before
            proceeding to checkout.
          </p>

          <button
            type="button"
            onClick={() =>
              navigate("/restaurants")
            }
            className="mt-7 rounded-xl bg-[#ff5a36] px-6 py-3.5 text-sm font-black text-white transition hover:bg-[#e94b2d]"
          >
            Browse restaurants
          </button>

        </div>
      </main>
    );
  }


  // =====================================================
  // APPLY PROMO
  // =====================================================

  const handlePromo = () => {
    if (promo.trim().toUpperCase() === "BITE50") {
      setPromoApplied(true);
    } else {
      setPromoApplied(false);
    }
  };


  // =====================================================
  // PLACE ORDER
  // =====================================================

  const handlePlaceOrder = () => {

    // Basic validation
    if (!address.trim()) {
      return;
    }

    if (!phone.trim()) {
      return;
    }

    setPlacingOrder(true);

    // Create order ID
    const orderId =
      "BG" +
      Math.floor(
        100000 + Math.random() * 900000
      );

    const order = {
      id: orderId,
      items: cart,
      total: totals.total || 0,
      paymentMethod,
      address,
      phone,
      promo: promoApplied ? "BITE50" : null,
      estimatedTime: "25–35 min",
      createdAt: new Date().toISOString(),
    };

    // Save current order
    localStorage.setItem(
      "bitego-order",
      JSON.stringify(order)
    );

    // Clear cart
    localStorage.removeItem(
      "bitego-cart"
    );

    // Tell App/cart components
    window.dispatchEvent(
      new Event("cartUpdated")
    );

    // Small loading effect
    setTimeout(() => {
      navigate("/order-confirmation");
    }, 500);
  };


  return (
    <main className="container-app py-8 pb-28 sm:py-12">

      {/* =================================================
          HEADER
      ================================================= */}

      <div className="flex items-center gap-3">

        <button
          type="button"
          onClick={() => navigate(-1)}
          className="flex h-10 w-10 items-center justify-center rounded-xl border border-neutral-200 bg-white transition hover:bg-neutral-50"
        >
          <ArrowLeft size={18} />
        </button>

        <div>
          <p className="text-xs font-black uppercase tracking-[0.2em] text-[#ff5a36]">
            Final step
          </p>

          <h1 className="mt-1 text-3xl font-black sm:text-4xl">
            Checkout
          </h1>
        </div>

      </div>


      <div className="mt-8 grid gap-6 lg:grid-cols-[1fr_380px]">

        {/* =================================================
            LEFT SIDE
        ================================================= */}

        <div className="space-y-5">

          {/* DELIVERY ADDRESS */}

          <section className="rounded-2xl border border-neutral-100 bg-white p-5 shadow-sm sm:p-6">

            <div className="flex items-center gap-3">

              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-orange-50 text-[#ff5a36]">
                <MapPin size={19} />
              </div>

              <div>
                <h2 className="font-black">
                  Delivery address
                </h2>

                <p className="text-xs text-neutral-500">
                  Where should we deliver your order?
                </p>
              </div>

            </div>


            <textarea
              value={address}
              onChange={(e) =>
                setAddress(e.target.value)
              }
              placeholder="Enter your full delivery address..."
              rows={4}
              className="mt-5 w-full resize-none rounded-xl border border-neutral-200 bg-neutral-50 p-4 text-sm outline-none transition focus:border-[#ff5a36] focus:bg-white"
            />

          </section>


          {/* CONTACT */}

          <section className="rounded-2xl border border-neutral-100 bg-white p-5 shadow-sm sm:p-6">

            <h2 className="font-black">
              Contact information
            </h2>

            <p className="mt-1 text-xs text-neutral-500">
              We'll use this number for delivery updates.
            </p>

            <input
              type="tel"
              value={phone}
              onChange={(e) =>
                setPhone(e.target.value)
              }
              placeholder="Enter mobile number"
              className="mt-5 h-12 w-full rounded-xl border border-neutral-200 bg-neutral-50 px-4 text-sm outline-none transition focus:border-[#ff5a36] focus:bg-white"
            />

          </section>


          {/* PAYMENT */}

          <section className="rounded-2xl border border-neutral-100 bg-white p-5 shadow-sm sm:p-6">

            <h2 className="font-black">
              Payment method
            </h2>

            <div className="mt-4 space-y-3">

              {/* CARD */}

              <button
                type="button"
                onClick={() =>
                  setPaymentMethod("card")
                }
                className={`flex w-full items-center gap-4 rounded-xl border p-4 text-left transition ${
                  paymentMethod === "card"
                    ? "border-[#ff5a36] bg-orange-50"
                    : "border-neutral-200 hover:border-neutral-300"
                }`}
              >

                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-white">
                  <CreditCard size={19} />
                </div>

                <div className="flex-1">

                  <p className="text-sm font-black">
                    Credit / Debit Card
                  </p>

                  <p className="mt-0.5 text-xs text-neutral-500">
                    Visa, Mastercard, RuPay
                  </p>

                </div>

                {paymentMethod === "card" && (
                  <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#ff5a36] text-white">
                    <Check size={14} />
                  </span>
                )}

              </button>


              {/* UPI */}

              <button
                type="button"
                onClick={() =>
                  setPaymentMethod("upi")
                }
                className={`flex w-full items-center gap-4 rounded-xl border p-4 text-left transition ${
                  paymentMethod === "upi"
                    ? "border-[#ff5a36] bg-orange-50"
                    : "border-neutral-200 hover:border-neutral-300"
                }`}
              >

                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-white">
                  <Smartphone size={19} />
                </div>

                <div className="flex-1">

                  <p className="text-sm font-black">
                    UPI
                  </p>

                  <p className="mt-0.5 text-xs text-neutral-500">
                    Google Pay, PhonePe, Paytm
                  </p>

                </div>

                {paymentMethod === "upi" && (
                  <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#ff5a36] text-white">
                    <Check size={14} />
                  </span>
                )}

              </button>


              {/* COD */}

              <button
                type="button"
                onClick={() =>
                  setPaymentMethod("cod")
                }
                className={`flex w-full items-center gap-4 rounded-xl border p-4 text-left transition ${
                  paymentMethod === "cod"
                    ? "border-[#ff5a36] bg-orange-50"
                    : "border-neutral-200 hover:border-neutral-300"
                }`}
              >

                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-white">
                  <Wallet size={19} />
                </div>

                <div className="flex-1">

                  <p className="text-sm font-black">
                    Cash on Delivery
                  </p>

                  <p className="mt-0.5 text-xs text-neutral-500">
                    Pay when your order arrives
                  </p>

                </div>

                {paymentMethod === "cod" && (
                  <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#ff5a36] text-white">
                    <Check size={14} />
                  </span>
                )}

              </button>

            </div>

          </section>


          {/* PROMO */}

          <section className="rounded-2xl border border-neutral-100 bg-white p-5 shadow-sm sm:p-6">

            <h2 className="font-black">
              Promo code
            </h2>

            <div className="mt-4 flex gap-2">

              <input
                value={promo}
                onChange={(e) =>
                  setPromo(e.target.value)
                }
                placeholder="Enter promo code"
                className="h-12 min-w-0 flex-1 rounded-xl border border-neutral-200 bg-neutral-50 px-4 text-sm uppercase outline-none focus:border-[#ff5a36] focus:bg-white"
              />

              <button
                type="button"
                onClick={handlePromo}
                className="rounded-xl bg-neutral-950 px-5 text-sm font-black text-white transition hover:bg-[#ff5a36]"
              >
                Apply
              </button>

            </div>

            {promoApplied && (
              <p className="mt-3 text-xs font-bold text-green-600">
                ✓ BITE50 applied successfully
              </p>
            )}

            <p className="mt-3 text-xs text-neutral-400">
              Try code BITE50
            </p>

          </section>

        </div>


        {/* =================================================
            RIGHT SIDE - SUMMARY
        ================================================= */}

        <aside className="h-fit lg:sticky lg:top-24">

          <OrderSummary
            cart={cart}
            {...totals}
          />


          {/* PLACE ORDER */}

          <button
            type="button"
            disabled={placingOrder}
            onClick={handlePlaceOrder}
            className="mt-3 flex h-13 w-full items-center justify-center rounded-xl bg-[#ff5a36] text-sm font-black text-white transition hover:bg-[#e94b2d] disabled:cursor-not-allowed disabled:opacity-60"
          >

            {placingOrder
              ? "Placing order..."
              : "Place order"}

          </button>


          <p className="mt-3 text-center text-[11px] leading-5 text-neutral-400">
            By placing this order, you agree to our
            terms and conditions.
          </p>

        </aside>

      </div>

    </main>
  );
}

export default Checkout;