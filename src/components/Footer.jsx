function Footer() {
  return (
    <footer className="mt-16 bg-neutral-950 text-white">

      {/* MAIN FOOTER */}
      <div className="container-app py-12 sm:py-16">

        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">

          {/* BRAND */}
          <div>
            <div className="text-2xl font-black tracking-tight">
              Bite<span className="text-[#ff5a36]">Go</span>
            </div>

            <p className="mt-4 max-w-xs text-sm leading-6 text-neutral-400">
              Good food, great mood. Discover local restaurants
              and get your favorite meals delivered fast.
            </p>

            <div className="mt-6 flex gap-2">
              <button
                type="button"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-neutral-800 text-xs font-bold text-neutral-400 transition hover:border-[#ff5a36] hover:bg-[#ff5a36] hover:text-white"
              >
                f
              </button>

              <button
                type="button"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-neutral-800 text-xs font-bold text-neutral-400 transition hover:border-[#ff5a36] hover:bg-[#ff5a36] hover:text-white"
              >
                X
              </button>

              <button
                type="button"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-neutral-800 text-xs font-bold text-neutral-400 transition hover:border-[#ff5a36] hover:bg-[#ff5a36] hover:text-white"
              >
                in
              </button>
            </div>
          </div>


          {/* COMPANY */}
          <div>
            <h3 className="text-sm font-black">
              Company
            </h3>

            <div className="mt-5 space-y-3">
              <button className="block text-sm text-neutral-400 transition hover:text-white">
                About us
              </button>

              <button className="block text-sm text-neutral-400 transition hover:text-white">
                Careers
              </button>

              <button className="block text-sm text-neutral-400 transition hover:text-white">
                Partner with us
              </button>

              <button className="block text-sm text-neutral-400 transition hover:text-white">
                Contact us
              </button>
            </div>
          </div>


          {/* SUPPORT */}
          <div>
            <h3 className="text-sm font-black">
              Support
            </h3>

            <div className="mt-5 space-y-3">
              <button className="block text-sm text-neutral-400 transition hover:text-white">
                Help center
              </button>

              <button className="block text-sm text-neutral-400 transition hover:text-white">
                Terms
              </button>

              <button className="block text-sm text-neutral-400 transition hover:text-white">
                Privacy
              </button>

              <button className="block text-sm text-neutral-400 transition hover:text-white">
                Refund policy
              </button>
            </div>
          </div>


          {/* DOWNLOAD */}
          <div>
            <h3 className="text-sm font-black">
              Download the app
            </h3>

            <p className="mt-5 text-sm leading-6 text-neutral-400">
              Get the BiteGo experience on your phone.
            </p>

            <div className="mt-5 flex flex-wrap gap-2">
              <button
                type="button"
                className="rounded-xl bg-white px-4 py-3 text-sm font-bold text-neutral-950 transition hover:bg-neutral-200"
              >
                App Store
              </button>

              <button
                type="button"
                className="rounded-xl bg-white px-4 py-3 text-sm font-bold text-neutral-950 transition hover:bg-neutral-200"
              >
                Google Play
              </button>
            </div>
          </div>

        </div>
      </div>


      {/* COPYRIGHT */}
      <div className="border-t border-neutral-800">

        <div className="container-app flex flex-col gap-3 py-5 text-center sm:flex-row sm:items-center sm:justify-between sm:text-left">

          <p className="text-xs text-neutral-500">
            © {new Date().getFullYear()} BiteGo. All rights reserved.
          </p>

          <p className="text-xs text-neutral-600">
            Made with ❤️ for food lovers.
          </p>

        </div>

      </div>

    </footer>
  );
}

export default Footer;