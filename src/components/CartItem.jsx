import { X } from "lucide-react";

function CartItem({ item, onIncrease, onDecrease, onRemove }) {
  return (
    <div className="flex gap-4 border-b border-neutral-100 py-5 last:border-0">
      <img
        src={item.image}
        alt={item.name}
        className="h-20 w-20 shrink-0 rounded-xl object-cover"
      />

      <div className="min-w-0 flex-1">
        <div className="flex justify-between gap-3">
          <div>
            <h3 className="font-extrabold">
              {item.name}
            </h3>

            <p className="mt-1 text-xs text-neutral-500">
              ₹{item.price} each
            </p>
          </div>

          <button
            onClick={() => onRemove(item.id)}
            className="text-neutral-400 hover:text-red-500"
          >
            <X size={18} />
          </button>
        </div>

        <div className="mt-3 flex items-center justify-between">
          <div className="flex overflow-hidden rounded-lg border border-neutral-200">
            <button
              onClick={() => onDecrease(item.id)}
              className="px-3 py-1.5 font-bold hover:bg-neutral-50"
            >
              −
            </button>

            <span className="flex min-w-9 items-center justify-center text-sm font-bold">
              {item.quantity}
            </span>

            <button
              onClick={() => onIncrease(item.id)}
              className="px-3 py-1.5 font-bold hover:bg-neutral-50"
            >
              +
            </button>
          </div>

          <strong>
            ₹{item.price * item.quantity}
          </strong>
        </div>
      </div>
    </div>
  );
}

export default CartItem;