import Link from "next/link";
import {
  ArrowRight,
  PenLine,
  Sparkles,
  BookOpen,
  Users,
} from "lucide-react";

const JoinCommunity = () => {
  return (
    <section className="bg-white px-4 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
      <div className="relative mx-auto max-w-7xl overflow-hidden rounded-3xl bg-gradient-to-br from-[#173f35] via-[#245b49] to-[#163d33] px-6 py-16 sm:px-12 sm:py-20 lg:px-20">

        {/* Decorative Background */}
        <div className="pointer-events-none absolute -right-24 -top-32 h-96 w-96 rounded-full border border-white/10" />

        <div className="pointer-events-none absolute -right-12 -top-20 h-72 w-72 rounded-full border border-white/10" />

        <div className="pointer-events-none absolute -bottom-32 -left-20 h-80 w-80 rounded-full bg-emerald-400/10 blur-3xl" />

        <div className="pointer-events-none absolute right-1/4 top-10 h-2 w-2 rounded-full bg-emerald-300/60" />

        {/* Content */}
        <div className="relative z-10 mx-auto max-w-3xl text-center">

          {/* Badge */}
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 backdrop-blur-sm">
            <Sparkles size={15} className="text-emerald-300" />

            <span className="text-xs font-semibold uppercase tracking-widest text-emerald-100">
              Your Voice Matters
            </span>
          </div>

          {/* Heading */}
          <h2 className="text-3xl font-bold leading-tight tracking-tight text-white sm:text-4xl lg:text-5xl">
            Your Ideas Deserve
            <br className="hidden sm:block" />

            <span className="text-emerald-300">
              {" "}To Be Read.
            </span>
          </h2>

          {/* Description */}
          <p className="mx-auto mt-6 max-w-xl text-sm leading-7 text-emerald-50/75 sm:text-base">
            Everyone has a story worth sharing. Join Medium Hub,
            express your thoughts, share your knowledge, and connect
            with people who love learning something new.
          </p>

          {/* Buttons */}
          <div className="mt-9 flex flex-col items-center justify-center gap-4 sm:flex-row">

            <Link
              href="/register"
              className="group inline-flex w-full items-center justify-center gap-2 rounded-xl bg-white px-7 py-3.5 text-sm font-bold text-[#245b49] shadow-lg transition-all duration-300 hover:-translate-y-1 hover:bg-emerald-50 hover:shadow-xl sm:w-auto"
            >
              <PenLine size={17} />

              Start Writing Today

              <ArrowRight
                size={17}
                className="transition-transform group-hover:translate-x-1"
              />
            </Link>

            <Link
              href="/explore"
              className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-white/25 bg-white/10 px-7 py-3.5 text-sm font-semibold text-white backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:bg-white/20 sm:w-auto"
            >
              <BookOpen size={17} />

              Explore Stories
            </Link>

          </div>

          {/* Bottom Information */}
          <div className="mt-12 flex flex-wrap items-center justify-center gap-x-7 gap-y-4 border-t border-white/15 pt-8">

            <div className="flex items-center gap-2 text-sm text-emerald-50/80">
              <PenLine size={16} className="text-emerald-300" />
              Share your ideas
            </div>

            <div className="flex items-center gap-2 text-sm text-emerald-50/80">
              <Users size={16} className="text-emerald-300" />
              Connect with writers
            </div>

            <div className="flex items-center gap-2 text-sm text-emerald-50/80">
              <Sparkles size={16} className="text-emerald-300" />
              Grow together
            </div>

          </div>

        </div>
      </div>
    </section>
  );
};

export default JoinCommunity;