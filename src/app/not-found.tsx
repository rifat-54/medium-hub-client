import Link from "next/link";
import {
    ArrowLeft,
    Home,
    SearchX,
} from "lucide-react";

const NotFound = () => {
    return (
        <main className="flex min-h-[80vh] items-center justify-center bg-background px-4">

            <div className="w-full max-w-lg text-center">

                {/* Icon */}
                <div className="mx-auto flex size-20 items-center justify-center rounded-3xl bg-emerald-500/10 text-emerald-600">
                    <SearchX size={40} />
                </div>

                {/* Error Code */}
                <h1 className="mt-8 text-8xl font-extrabold tracking-tighter text-emerald-600 sm:text-9xl">
                    404
                </h1>

                {/* Heading */}
                <h2 className="mt-5 text-2xl font-bold tracking-tight sm:text-3xl">
                    Oops! Page Not Found
                </h2>

                {/* Description */}
                <p className="mx-auto mt-4 max-w-md text-sm leading-7 text-muted-foreground sm:text-base">
                    The page you&apos;re looking for doesn&apos;t exist, may have been
                    moved, or is temporarily unavailable. Let&apos;s get you back
                    to discovering great stories.
                </p>

                {/* Buttons */}
                <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">

                    <Link
                        href="/"
                        className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-emerald-600 px-6 py-3 text-sm font-semibold text-white shadow-sm transition-all hover:bg-emerald-700 hover:shadow-md sm:w-auto"
                    >
                        <Home size={17} />
                        Back to Home
                    </Link>

                    <Link
                        href="/explore"
                        className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-border px-6 py-3 text-sm font-semibold transition-colors hover:bg-muted sm:w-auto"
                    >
                        <ArrowLeft size={17} />
                        Explore Stories
                    </Link>

                </div>

                {/* Branding */}
                <div className="mt-16 border-t border-border pt-6">
                    <p className="text-sm font-semibold text-muted-foreground">
                        <span className="text-emerald-600">Medium</span>Hub
                    </p>
                    <p className="mt-1 text-xs text-muted-foreground">
                        Discover stories. Share ideas. Inspire others.
                    </p>
                </div>

            </div>

        </main>
    );
};

export default NotFound;