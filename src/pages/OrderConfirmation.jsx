import {
  CheckCircle2,
  Home,
  PackageCheck,
  Truck,
} from "lucide-react";
import { useNavigate } from "react-router-dom";

function OrderConfirmation() {
  const navigate = useNavigate();

  return (
    <main className="container-app py-12 sm:py-20">
      <div className="mx-auto max-w-2xl rounded-3xl border border-neutral-100 bg-white p-7 text-center shadow-sm sm:p-12">
        
        {/* SUCCESS ICON */}
        <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-green-50 text-green-600">
          <CheckCircle2 size={45} />
        </div>

        <p className="mt-6 text-xs font-black uppercase tracking-[0.2em] text-green-600">
          Order confirmed
        </p>

        <h1 className="mt-3 text-3xl font-black sm:text-4xl">
          Your food is on the way!
        </h1>

        <p className="mx-auto mt-3 max-w-md text-sm leading-6 text-neutral-500">
          Thank you for ordering with BiteGo. Your restaurant
          has received the order and is preparing it now.
        </p>

        {/* ORDER INFO */}
        <div className="mt-8 rounded-2xl bg-neutral-50 p-5 text-left">
          <div className="flex items-center justify-between">
            <span className="text-sm text-neutral-500">
              Order ID
            </span>

            <strong className="text-sm">
              #BG284731
            </strong>
          </div>

          <div className="mt-4 flex items-center justify-between">
            <span className="text-sm text-neutral-500">
              Estimated delivery
            </span>

            <strong className="text-sm">
              25–30 minutes
            </strong>
          </div>

          <div className="mt-4 flex items-center justify-between">
            <span className="text-sm text-neutral-500">
              Total amount
            </span>

            <strong className="text-lg">
              ₹648
            </strong>
          </div>
        </div>

        {/* TRACKING */}
        <div className="mt-5 rounded-2xl border border-neutral-100 p-5 text-left">
          <div className="flex items-center gap-4">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-orange-50 text-[#ff5a36]">
              <PackageCheck size={20} />
            </div>

            <div>
              <p className="font-extrabold">
                Preparing your order
              </p>

              <p className="mt-1 text-xs text-neutral-500">
                The restaurant has received your order.
              </p>
            </div>
          </div>

          <div className="my-4 ml-5 h-7 border-l-2 border-dashed border-neutral-200" />

          <div className="flex items-center gap-4 opacity-50">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-neutral-100 text-neutral-600">
              <Truck size={20} />
            </div>

            <div>
              <p className="font-extrabold">
                Out for delivery
              </p>

              <p className="mt-1 text-xs text-neutral-500">
                Your delivery partner will pick it up soon.
              </p>
            </div>
          </div>
        </div>

        {/* BUTTONS */}
        <div className="mt-7 grid gap-3 sm:grid-cols-2">
          <button
            onClick={() =>
              alert("Live order tracking coming soon!")
            }
            className="flex items-center justify-center gap-2 rounded-xl bg-[#ff5a36] px-5 py-3 text-sm font-extrabold text-white transition hover:bg-[#e94b2d]"
          >
            <Truck size={17} />
            Track order
          </button>

          <button
            onClick={() => navigate("/")}
            className="flex items-center justify-center gap-2 rounded-xl border border-neutral-200 px-5 py-3 text-sm font-extrabold transition hover:bg-neutral-50"
          >
            <Home size={17} />
            Back to home
          </button>
        </div>
      </div>
    </main>
  );
}

export default OrderConfirmation;