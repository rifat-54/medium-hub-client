import Link from "next/link";
import { ArrowRight, PenLine } from "lucide-react";

const Hero = () => {
    return (
        <section className="relative isolate overflow-hidden border-b border-emerald-100 bg-gradient-to-br from-emerald-50 via-background to-teal-50 dark:border-emerald-900/30 dark:from-emerald-950/30 dark:via-background dark:to-teal-950/20">

            {/* Background Decorations */}
            <div className="absolute -left-32 -top-32 -z-10 size-96 rounded-full bg-emerald-400/20 blur-3xl" />

            <div className="absolute -bottom-40 -right-20 -z-10 size-96 rounded-full bg-teal-400/20 blur-3xl" />

            {/* Hero Content */}
            <div className="mx-auto max-w-7xl px-5 py-24 text-center sm:py-28 lg:py-32">

                {/* Badge */}
                <div className="inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-white/70 px-4 py-2 text-sm font-medium text-emerald-700 shadow-sm backdrop-blur dark:border-emerald-800 dark:bg-emerald-950/50 dark:text-emerald-400">

                    <span className="size-2 animate-pulse rounded-full bg-emerald-500" />

                    Welcome to Medium Hub

                </div>

                {/* Heading */}
                <h1 className="mx-auto mt-8 max-w-4xl text-4xl font-extrabold leading-tight tracking-tight text-gray-950 dark:text-white sm:text-6xl lg:text-7xl">

                    Ideas worth{" "}
                    <span className="text-emerald-600 dark:text-emerald-400">
                        sharing.
                    </span>

                    <br />

                    Stories worth{" "}
                    <span className="text-emerald-600 dark:text-emerald-400">
                        reading.
                    </span>

                </h1>

                {/* Description */}
                <p className="mx-auto mt-7 max-w-2xl text-base leading-8 text-muted-foreground sm:text-lg">

                    Discover interesting stories, explore new ideas,
                    and learn something new from talented writers
                    around the world.

                </p>

                {/* CTA Buttons */}
                <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">

                    <Link
                        href="/explore"
                        className="group inline-flex items-center gap-2 rounded-xl bg-emerald-600 px-7 py-4 text-sm font-semibold text-white shadow-lg shadow-emerald-600/20 transition-all duration-300 hover:-translate-y-1 hover:bg-emerald-700 hover:shadow-xl"
                    >
                        Explore Stories

                        <ArrowRight
                            size={18}
                            className="transition-transform duration-300 group-hover:translate-x-1"
                        />
                    </Link>

                    <Link
                        href="/dashboard/create-blog"
                        className="inline-flex items-center gap-2 rounded-xl border border-border bg-background/80 px-7 py-4 text-sm font-semibold text-foreground transition-all duration-300 hover:-translate-y-1 hover:bg-muted"
                    >
                        <PenLine size={17} />

                        Start Writing
                    </Link>

                </div>

            </div>

        </section>
    );
};

export default Hero;