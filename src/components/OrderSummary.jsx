function OrderSummary({
  cart,
  subtotal,
  deliveryFee,
  taxes,
  total,
}) {
  return (
    <div className="rounded-2xl border border-neutral-100 bg-white p-5">
      <h2 className="text-lg font-extrabold">
        Order summary
      </h2>

      <div className="mt-4 grid gap-3">
        {cart.map((item) => (
          <div
            key={item.id}
            className="flex justify-between gap-3 text-sm"
          >
            <span className="text-neutral-600">
              {item.name} × {item.quantity}
            </span>

            <b>
              ₹{item.price * item.quantity}
            </b>
          </div>
        ))}
      </div>

      <div className="my-5 border-t border-dashed border-neutral-200" />

      <div className="grid gap-3 text-sm">
        <div className="flex justify-between">
          <span className="text-neutral-500">
            Subtotal
          </span>
          <b>₹{subtotal}</b>
        </div>

        <div className="flex justify-between">
          <span className="text-neutral-500">
            Delivery fee
          </span>
          <b>₹{deliveryFee}</b>
        </div>

        <div className="flex justify-between">
          <span className="text-neutral-500">
            Taxes & charges
          </span>
          <b>₹{taxes}</b>
        </div>
      </div>

      <div className="my-5 border-t border-neutral-200" />

      <div className="flex items-center justify-between">
        <span className="font-extrabold">
          Total
        </span>

        <span className="text-xl font-black">
          ₹{total}
        </span>
      </div>
    </div>
  );
}

export default OrderSummary;