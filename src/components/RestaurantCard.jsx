import { Heart, Star } from "lucide-react";
import { useNavigate } from "react-router-dom";

function RestaurantCard({
  restaurant,
  onToggleFavorite,
  isFavorite = false,
}) {
  const navigate = useNavigate();

  const handleFavorite = (e) => {
    e.stopPropagation();

    if (onToggleFavorite) {
      onToggleFavorite(restaurant);
    }
  };

  const openRestaurant = () => {
    navigate(`/restaurant/${restaurant.id}`);
  };

  return (
    <article
      onClick={openRestaurant}
      className="group cursor-pointer overflow-hidden rounded-2xl border border-neutral-100 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg"
    >
      {/* IMAGE */}

      <div className="relative aspect-[1.55] overflow-hidden">

        <img
          src={restaurant.image}
          alt={restaurant.name}
          className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
        />

        {/* OFFER */}

        {restaurant.offer && (
          <span className="absolute left-3 top-3 rounded-lg bg-white px-2.5 py-1 text-xs font-extrabold text-[#e94b2d] shadow-sm">
            {restaurant.offer}
          </span>
        )}

        {/* FAVORITE */}

        <button
          type="button"
          onClick={handleFavorite}
          className="absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-full bg-white/95 shadow-sm transition hover:scale-105"
        >
          <Heart
            size={18}
            className={
              isFavorite
                ? "text-red-500"
                : "text-neutral-600"
            }
            fill={
              isFavorite
                ? "currentColor"
                : "none"
            }
          />
        </button>
      </div>

      {/* CONTENT */}

      <div className="p-4">

        <div className="flex items-start justify-between gap-3">

          <div className="min-w-0">

            <h3 className="truncate font-extrabold text-neutral-900">
              {restaurant.name}
            </h3>

            <p className="mt-1 truncate text-xs text-neutral-500">
              {restaurant.cuisine}
            </p>

          </div>

          {/* RATING */}

          <span className="flex shrink-0 items-center gap-1 rounded-md bg-green-600 px-2 py-1 text-xs font-bold text-white">
            <Star
              size={11}
              fill="currentColor"
            />

            {restaurant.rating}
          </span>

        </div>

        {/* DETAILS */}

        <div className="mt-4 flex items-center justify-between gap-2 text-xs font-semibold text-neutral-500">

          <span>
            {restaurant.deliveryTime}
          </span>

          <span>
            ₹{restaurant.deliveryFee} delivery
          </span>

          <span>
            {restaurant.priceRange}
          </span>

        </div>

        {/* VIEW MENU */}

        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            openRestaurant();
          }}
          className="mt-4 h-10 w-full rounded-xl bg-neutral-950 text-xs font-black text-white transition hover:bg-[#ff5a36]"
        >
          View Menu
        </button>

      </div>
    </article>
  );
}

export default RestaurantCard;