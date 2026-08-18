import { Plus, Star } from "lucide-react";

function FoodCard({ food, onAdd }) {
  const handleAddToCart = () => {
    if (typeof onAdd === "function") {
      onAdd(food);
    }
  };

  return (
    <article className="flex gap-4 border-b border-neutral-100 py-5 last:border-0 sm:gap-5">

      {/* FOOD INFO */}
      <div className="min-w-0 flex-1">

        {/* VEG / NON-VEG */}
        <div
          className={`mb-2 flex h-4 w-4 items-center justify-center rounded-sm border-2 ${
            food.veg
              ? "border-green-600"
              : "border-red-600"
          }`}
        >
          <span
            className={`h-1.5 w-1.5 rounded-full ${
              food.veg
                ? "bg-green-600"
                : "bg-red-600"
            }`}
          />
        </div>

        {/* NAME */}
        <h3 className="font-extrabold text-neutral-900">
          {food.name}
        </h3>

        {/* RATING */}
        <div className="mt-1 flex items-center gap-1 text-xs font-bold text-amber-500">
          <Star
            size={13}
            fill="currentColor"
          />

          {food.rating}
        </div>

        {/* DESCRIPTION */}
        <p className="mt-2 line-clamp-2 text-xs leading-5 text-neutral-500 sm:text-sm">
          {food.description}
        </p>

        {/* PRICE */}
        <p className="mt-3 font-extrabold text-neutral-900">
          ₹{food.price}
        </p>

        {/* ADD TO CART */}
        <button
          type="button"
          onClick={handleAddToCart}
          className="mt-3 inline-flex items-center gap-1.5 rounded-lg border border-[#ff5a36] px-4 py-2 text-xs font-extrabold text-[#ff5a36] transition hover:bg-[#ff5a36] hover:text-white active:scale-95"
        >
          <Plus size={14} />

          Add to cart
        </button>

      </div>


      {/* FOOD IMAGE */}
      <div className="relative h-28 w-32 shrink-0 overflow-hidden rounded-xl sm:h-36 sm:w-44">

        <img
          src={food.image}
          alt={food.name}
          className="h-full w-full object-cover transition duration-300 hover:scale-105"
        />

      </div>

    </article>
  );
}

export default FoodCard;