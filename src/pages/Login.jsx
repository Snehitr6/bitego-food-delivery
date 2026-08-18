import { useState } from "react";
import {
  ArrowLeft,
  CheckCircle2,
  LockKeyhole,
  Mail,
  User,
} from "lucide-react";
import { useNavigate } from "react-router-dom";

function Login({ onLogin }) {
  const navigate = useNavigate();

  const [mode, setMode] = useState("login");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    setError("");

    if (mode === "signup" && !name.trim()) {
      setError("Please enter your name.");
      return;
    }

    if (!email.trim()) {
      setError("Please enter your email address.");
      return;
    }

    if (!password.trim()) {
      setError("Please enter your password.");
      return;
    }

    if (password.length < 6) {
      setError("Password must contain at least 6 characters.");
      return;
    }

    const user = {
      name:
        mode === "signup"
          ? name
          : email.split("@")[0],
      email,
    };

    localStorage.setItem(
      "bitego-user",
      JSON.stringify(user)
    );

    onLogin(user);

    navigate("/");
  };

  return (
    <main className="min-h-[calc(100vh-70px)] bg-[#fffaf7] px-4 py-8 sm:py-14">

      <div className="mx-auto grid max-w-5xl overflow-hidden rounded-3xl border border-neutral-100 bg-white shadow-sm lg:grid-cols-2">

        {/* LEFT SIDE */}

        <div className="hidden bg-[#fff0e9] p-10 lg:flex lg:flex-col lg:justify-between">

          <div>

            <button
              onClick={() => navigate("/")}
              className="text-2xl font-black"
            >
              Bite<span className="text-[#ff5a36]">
                Go
              </span>
            </button>

            <div className="mt-16">

              <p className="text-xs font-black uppercase tracking-[0.2em] text-[#ff5a36]">
                Welcome to BiteGo
              </p>

              <h1 className="mt-4 text-5xl font-black leading-tight tracking-tight">
                Good food is
                <br />
                just a few clicks
                <br />
                away.
              </h1>

              <p className="mt-5 max-w-md text-sm leading-7 text-neutral-600">
                Sign in to discover restaurants,
                save your favorites and order your
                favorite meals faster.
              </p>

            </div>

          </div>

          <div className="flex gap-5 text-xs font-bold text-neutral-600">
            <span>✓ Fast delivery</span>
            <span>✓ Great offers</span>
            <span>✓ Easy ordering</span>
          </div>

        </div>


        {/* RIGHT SIDE */}

        <div className="p-6 sm:p-10 lg:p-12">

          {/* BACK */}

          <button
            onClick={() => navigate(-1)}
            className="mb-8 flex items-center gap-2 text-sm font-bold text-neutral-500 hover:text-neutral-900"
          >
            <ArrowLeft size={17} />
            Back
          </button>


          {/* TITLE */}

          <div>

            <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-2xl bg-orange-50 text-[#ff5a36]">

              {mode === "login" ? (
                <LockKeyhole size={22} />
              ) : (
                <User size={22} />
              )}

            </div>

            <h2 className="text-3xl font-black">
              {mode === "login"
                ? "Welcome back"
                : "Create your account"}
            </h2>

            <p className="mt-2 text-sm text-neutral-500">
              {mode === "login"
                ? "Sign in to continue ordering."
                : "Join BiteGo and start ordering delicious food."}
            </p>

          </div>


          {/* LOGIN / SIGNUP TABS */}

          <div className="mt-7 grid grid-cols-2 rounded-xl bg-neutral-100 p-1">

            <button
              type="button"
              onClick={() => {
                setMode("login");
                setError("");
              }}
              className={`rounded-lg py-2.5 text-sm font-bold transition ${
                mode === "login"
                  ? "bg-white text-neutral-950 shadow-sm"
                  : "text-neutral-500"
              }`}
            >
              Login
            </button>

            <button
              type="button"
              onClick={() => {
                setMode("signup");
                setError("");
              }}
              className={`rounded-lg py-2.5 text-sm font-bold transition ${
                mode === "signup"
                  ? "bg-white text-neutral-950 shadow-sm"
                  : "text-neutral-500"
              }`}
            >
              Sign up
            </button>

          </div>


          {/* FORM */}

          <form
            onSubmit={handleSubmit}
            className="mt-6 grid gap-4"
          >

            {/* NAME */}

            {mode === "signup" && (
              <div>

                <label className="mb-2 block text-xs font-bold text-neutral-700">
                  Full name
                </label>

                <div className="relative">

                  <User
                    size={17}
                    className="absolute left-4 top-1/2 -translate-y-1/2 text-neutral-400"
                  />

                  <input
                    type="text"
                    value={name}
                    onChange={(e) =>
                      setName(e.target.value)
                    }
                    placeholder="Enter your name"
                    className="h-12 w-full rounded-xl border border-neutral-200 bg-white pl-11 pr-4 text-sm outline-none focus:border-[#ff5a36]"
                  />

                </div>

              </div>
            )}


            {/* EMAIL */}

            <div>

              <label className="mb-2 block text-xs font-bold text-neutral-700">
                Email address
              </label>

              <div className="relative">

                <Mail
                  size={17}
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-neutral-400"
                />

                <input
                  type="email"
                  value={email}
                  onChange={(e) =>
                    setEmail(e.target.value)
                  }
                  placeholder="you@example.com"
                  className="h-12 w-full rounded-xl border border-neutral-200 bg-white pl-11 pr-4 text-sm outline-none focus:border-[#ff5a36]"
                />

              </div>

            </div>


            {/* PASSWORD */}

            <div>

              <label className="mb-2 block text-xs font-bold text-neutral-700">
                Password
              </label>

              <div className="relative">

                <LockKeyhole
                  size={17}
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-neutral-400"
                />

                <input
                  type="password"
                  value={password}
                  onChange={(e) =>
                    setPassword(e.target.value)
                  }
                  placeholder="Minimum 6 characters"
                  className="h-12 w-full rounded-xl border border-neutral-200 bg-white pl-11 pr-4 text-sm outline-none focus:border-[#ff5a36]"
                />

              </div>

            </div>


            {/* ERROR */}

            {error && (
              <div className="rounded-xl bg-red-50 px-4 py-3 text-xs font-bold text-red-600">
                {error}
              </div>
            )}


            {/* SUBMIT */}

            <button
              type="submit"
              className="mt-1 flex h-12 items-center justify-center rounded-xl bg-[#ff5a36] text-sm font-black text-white transition hover:bg-[#e94b2d]"
            >
              {mode === "login"
                ? "Login to BiteGo"
                : "Create account"}
            </button>

          </form>


          {/* FOOTER */}

          <div className="mt-7 flex items-center justify-center gap-2 text-xs text-neutral-400">

            <CheckCircle2 size={14} />

            Your details are stored securely on this device.

          </div>

        </div>

      </div>

    </main>
  );
}

export default Login;