"use client";

export default function Hero() {
  return (
    <section
      className="relative h-screen flex items-center justify-center bg-cover bg-center"
      style={{
        backgroundImage:
          "url('https://images.unsplash.com/photo-1677442136019-21780ecad995?q=80&w=1920&auto=format&fit=crop')",
      }}
    >
      {/* Overlay */}
      <div className="absolute inset-0 bg-black/60"></div>

      {/* Content */}
      <div className="relative z-10 text-center px-6 max-w-4xl">
        <h1 className="text-white text-4xl md:text-6xl font-bold leading-tight">
          AI-Powered Solutions for the Future
        </h1>

        <p className="mt-6 text-gray-200 text-lg md:text-xl">
          We build intelligent, scalable, and modern digital solutions using
          AI tools, automation, and next-gen web technologies to help businesses
          grow faster.
        </p>

        <div className="mt-8 flex justify-center gap-4">
          <button className="px-6 py-3 rounded-xl bg-white text-black font-semibold hover:bg-gray-200 transition">
            Get Started
          </button>

          <button className="px-6 py-3 rounded-xl border border-white text-white hover:bg-white hover:text-black transition">
            View Solutions
          </button>
        </div>
      </div>
    </section>
  );
}
