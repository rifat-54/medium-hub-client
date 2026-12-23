
import Link from "next/link";
import {
  BookOpen,
  Users,
  PenLine,
  Heart,
  Lightbulb,
  Globe,
  ArrowRight,
  Sparkles,
} from "lucide-react";

const values = [
  {
    icon: Lightbulb,
    title: "Knowledge Sharing",
    description:
      "We believe knowledge becomes more valuable when people share their ideas, experiences, and discoveries.",
  },
  {
    icon: Users,
    title: "Community First",
    description:
      "We are building a welcoming community where readers and writers can connect, learn, and grow together.",
  },
  {
    icon: Heart,
    title: "Quality Content",
    description:
      "We encourage meaningful, original, and helpful content that brings real value to readers.",
  },
  {
    icon: Globe,
    title: "Open for Everyone",
    description:
      "Everyone has a story worth sharing. We want to make publishing accessible to people from all backgrounds.",
  },
];

const features = [
  {
    number: "01",
    title: "Write Your Stories",
    description:
      "Share your knowledge, experiences, opinions, and creative ideas with the world.",
  },
  {
    number: "02",
    title: "Discover New Ideas",
    description:
      "Explore articles across technology, programming, lifestyle, business, and many more topics.",
  },
  {
    number: "03",
    title: "Connect and Grow",
    description:
      "Engage with other writers and readers through meaningful discussions and interactions.",
  },
];

export default function About() {
  return (
    <main className="min-h-screen bg-white text-slate-900">
      {/* Hero */}
      <section className="relative overflow-hidden bg-[#142c25] px-6 py-24 text-white sm:py-32">
        <div className="absolute -right-24 -top-24 h-80 w-80 rounded-full bg-emerald-500/10 blur-3xl" />
        <div className="absolute -bottom-32 -left-20 h-80 w-80 rounded-full bg-teal-500/10 blur-3xl" />

        <div className="relative mx-auto max-w-5xl text-center">
          <span className="mb-6 inline-flex items-center gap-2 rounded-full border border-emerald-400/20 bg-emerald-400/10 px-4 py-2 text-sm text-emerald-300">
            <Sparkles size={16} />
            About MediumHub
          </span>

          <h1 className="text-4xl font-bold leading-tight tracking-tight sm:text-5xl lg:text-6xl">
            A Place Where
            <span className="block text-emerald-400">
              Ideas Come to Life.
            </span>
          </h1>

          <p className="mx-auto mt-7 max-w-2xl text-base leading-8 text-slate-300 sm:text-lg">
            MediumHub is a place for curious minds, passionate writers, and
            lifelong learners to share stories, exchange knowledge, and
            discover new perspectives.
          </p>

          <div className="mt-10 flex flex-wrap justify-center gap-4">
            <Link
              href="/explore"
              className="inline-flex items-center gap-2 rounded-full bg-emerald-500 px-7 py-3.5 font-semibold text-white transition hover:bg-emerald-600"
            >
              Explore Articles <ArrowRight size={18} />
            </Link>

            <Link
              href="/register"
              className="rounded-full border border-white/20 px-7 py-3.5 font-semibold transition hover:bg-white/10"
            >
              Join Our Community
            </Link>
          </div>
        </div>
      </section>

      {/* Mission */}
      <section className="px-6 py-20 sm:py-28">
        <div className="mx-auto grid max-w-6xl items-center gap-12 lg:grid-cols-2">
          <div>
            <span className="text-sm font-semibold uppercase tracking-widest text-emerald-600">
              Our Mission
            </span>

            <h2 className="mt-4 text-3xl font-bold leading-tight sm:text-4xl">
              Empowering People Through the Power of Words.
            </h2>

            <p className="mt-6 leading-8 text-slate-600">
              We believe everyone has something valuable to share. A simple
              story, a technical tutorial, a personal experience, or a fresh
              perspective can inspire someone and make a difference.
            </p>

            <p className="mt-4 leading-8 text-slate-600">
              Our mission is to create a platform where people can express
              themselves, learn from one another, and build meaningful
              connections through writing and reading.
            </p>
          </div>

          <div className="relative rounded-3xl bg-[#142c25] p-8 text-white sm:p-12">
            <div className="mb-8 flex h-14 w-14 items-center justify-center rounded-2xl bg-emerald-500/20 text-emerald-400">
              <BookOpen size={28} />
            </div>

            <h3 className="text-2xl font-bold">
              Every Story Has Value.
            </h3>

            <p className="mt-4 leading-8 text-slate-300">
              Whether you are an experienced writer or publishing your first
              article, MediumHub gives you a space to share what matters to
              you.
            </p>

            <div className="mt-10 h-1 w-20 rounded-full bg-emerald-400" />
          </div>
        </div>
      </section>

      {/* What We Do */}
      <section className="bg-slate-50 px-6 py-20 sm:py-24">
        <div className="mx-auto max-w-6xl">
          <div className="mx-auto mb-14 max-w-2xl text-center">
            <span className="text-sm font-semibold uppercase tracking-widest text-emerald-600">
              What We Do
            </span>
            <h2 className="mt-4 text-3xl font-bold sm:text-4xl">
              More Than Just a Blogging Platform
            </h2>
            <p className="mt-5 leading-7 text-slate-600">
              We bring readers and writers together through knowledge,
              creativity, and meaningful conversations.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            {features.map((feature) => (
              <div
                key={feature.number}
                className="rounded-2xl border border-slate-200 bg-white p-8 transition hover:-translate-y-1 hover:shadow-lg"
              >
                <span className="text-sm font-bold text-emerald-600">
                  {feature.number}
                </span>
                <h3 className="mt-6 text-xl font-bold">{feature.title}</h3>
                <p className="mt-4 leading-7 text-slate-600">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Our Values */}
      <section className="px-6 py-20 sm:py-24">
        <div className="mx-auto max-w-6xl">
          <div className="mb-14 max-w-2xl">
            <span className="text-sm font-semibold uppercase tracking-widest text-emerald-600">
              Our Values
            </span>
            <h2 className="mt-4 text-3xl font-bold sm:text-4xl">
              What We Believe In
            </h2>
            <p className="mt-5 leading-7 text-slate-600">
              These principles guide how we build our platform and support our
              community.
            </p>
          </div>

          <div className="grid gap-8 sm:grid-cols-2">
            {values.map((value) => {
              const Icon = value.icon;

              return (
                <div key={value.title} className="flex gap-5">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600">
                    <Icon size={23} />
                  </div>

                  <div>
                    <h3 className="text-lg font-bold">{value.title}</h3>
                    <p className="mt-2 leading-7 text-slate-600">
                      {value.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="px-6 pb-20 sm:pb-24">
        <div className="mx-auto max-w-6xl rounded-3xl bg-[#142c25] px-6 py-16 text-center text-white sm:px-12">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-emerald-500/20 text-emerald-400">
            <PenLine size={28} />
          </div>

          <h2 className="mt-6 text-3xl font-bold sm:text-4xl">
            Your Story Deserves to Be Heard.
          </h2>

          <p className="mx-auto mt-5 max-w-xl leading-7 text-slate-300">
            Become part of a growing community of thinkers, creators, and
            storytellers. Start writing and share your ideas today.
          </p>

          <Link
            href="/register"
            className="mt-8 inline-flex items-center gap-2 rounded-full bg-emerald-500 px-8 py-3.5 font-semibold text-white transition hover:bg-emerald-600"
          >
            Start Writing <ArrowRight size={18} />
          </Link>
        </div>
      </section>
    </main>
  );
}
