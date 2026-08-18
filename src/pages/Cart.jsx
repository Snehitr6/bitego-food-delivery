import { ShoppingBag } from "lucide-react";
import { useNavigate } from "react-router-dom";

import CartItem from "../components/CartItem";
import OrderSummary from "../components/OrderSummary";

function Cart({
  cart,
  onIncrease,
  onDecrease,
  onRemove,
  totals,
}) {
  const navigate = useNavigate();

  if (cart.length === 0) {
    return (
      <main className="container-app py-20">
        <div className="mx-auto max-w-md text-center">
          <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-orange-50 text-[#ff5a36]">
            <ShoppingBag size={36} />
          </div>

          <h1 className="mt-6 text-2xl font-black">
            Your cart is empty
          </h1>

          <p className="mt-2 text-sm leading-6 text-neutral-500">
            Looks like you haven't added anything yet.
            Explore restaurants and order something delicious.
          </p>

          <button
            onClick={() => navigate("/restaurants")}
            className="mt-7 rounded-xl bg-neutral-950 px-6 py-3 text-sm font-extrabold text-white transition hover:bg-[#ff5a36]"
          >
            Browse restaurants
          </button>
        </div>
      </main>
    );
  }

  return (
    <main className="container-app py-8 sm:py-12">
      <div>
        <p className="text-xs font-black uppercase tracking-[0.2em] text-[#ff5a36]">
          Your order
        </p>

        <h1 className="mt-2 text-3xl font-black sm:text-4xl">
          Shopping cart
        </h1>

        <p className="mt-2 text-sm text-neutral-500">
          Review your items before checkout.
        </p>
      </div>

      <div className="mt-8 grid gap-6 lg:grid-cols-[1fr_380px]">
        
        {/* ITEMS */}
        <section className="rounded-2xl border border-neutral-100 bg-white px-5">
          {cart.map((item) => (
            <CartItem
              key={item.id}
              item={item}
              onIncrease={onIncrease}
              onDecrease={onDecrease}
              onRemove={onRemove}
            />
          ))}
        </section>

        {/* SUMMARY */}
        <aside className="h-fit lg:sticky lg:top-24">
          <OrderSummary
            cart={cart}
            {...totals}
          />

          <button
            onClick={() => navigate("/checkout")}
            className="mt-3 h-12 w-full rounded-xl bg-[#ff5a36] text-sm font-extrabold text-white transition hover:bg-[#e94b2d]"
          >
            Proceed to checkout
          </button>

          <button
            onClick={() => navigate("/restaurants")}
            className="mt-2 h-12 w-full rounded-xl border border-neutral-200 bg-white text-sm font-bold hover:bg-neutral-50"
          >
            Continue shopping
          </button>
        </aside>
      </div>
    </main>
  );
}

export default Cart;