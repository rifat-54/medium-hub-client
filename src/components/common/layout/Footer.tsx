import Link from "next/link";
import {
  BookOpen,
  Mail,
  ArrowRight,
  PenLine,
} from "lucide-react";

import {
  FaFacebookF,
  FaInstagram,
  FaLinkedinIn,
  FaGithub,
} from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="bg-[#142c25] text-white">

      {/* Main Footer */}
      <div className="mx-auto max-w-7xl px-5 py-14 sm:px-8 lg:px-10 lg:py-16">

        <div className="grid grid-cols-1 gap-12 sm:grid-cols-2 lg:grid-cols-4 lg:gap-10">

          {/* Brand */}
          <div className="lg:col-span-1">
            <Link href="/" className="inline-flex items-center gap-2">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-500 text-white">
                <BookOpen size={22} />
              </div>

              <span className="text-2xl font-bold tracking-tight">
                Medium<span className="text-emerald-400">Hub</span>
              </span>
            </Link>

            <p className="mt-5 max-w-xs text-sm leading-7 text-gray-300/70">
              A place where ideas become stories, knowledge gets shared,
              and curious minds connect. Read, write, and grow together
              with Medium Hub.
            </p>

            {/* Social Links */}
            <div className="mt-6 flex items-center gap-3">
              {[
{
  icon: FaFacebookF,
  href: "https://facebook.com",
  label: "Facebook",
},
{
  icon: FaInstagram,
  href: "https://instagram.com",
  label: "Instagram",
},
{
  icon: FaLinkedinIn,
  href: "https://linkedin.com",
  label: "LinkedIn",
},
{
  icon: FaGithub,
  href: "https://github.com",
  label: "GitHub",
},
              ].map((social) => {
                const Icon = social.icon;

                return (
                  <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.label}
                    className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 bg-white/5 text-gray-300 transition-all hover:border-emerald-400/40 hover:bg-emerald-500 hover:text-white"
                  >
                    <Icon size={17} />
                  </a>
                );
              })}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-white">
              Quick Links
            </h3>

            <ul className="mt-6 space-y-4 text-sm text-gray-300/70">
              <li>
                <Link href="/" className="transition hover:text-emerald-400">
                  Home
                </Link>
              </li>

              <li>
                <Link href="/explore" className="transition hover:text-emerald-400">
                  Explore Stories
                </Link>
              </li>

              <li>
                <Link href="/categories" className="transition hover:text-emerald-400">
                  Categories
                </Link>
              </li>

              <li>
                <Link href="/about" className="transition hover:text-emerald-400">
                  About Us
                </Link>
              </li>

              <li>
                <Link href="/#" className="transition hover:text-emerald-400">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Writing */}
          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-white">
              For Writers
            </h3>

            <ul className="mt-6 space-y-4 text-sm text-gray-300/70">
              <li>
                <Link href="/register" className="transition hover:text-emerald-400">
                  Join Medium Hub
                </Link>
              </li>

              <li>
                <Link href="/dashboard" className="transition hover:text-emerald-400">
                  Writer Dashboard
                </Link>
              </li>

              <li>
                <Link href="/dashboard/create-blog" className="transition hover:text-emerald-400">
                  Write an Article
                </Link>
              </li>

              <li>
                <Link href="/login" className="transition hover:text-emerald-400">
                  Sign In
                </Link>
              </li>
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-white">
              Stay Connected
            </h3>

            <p className="mt-6 text-sm leading-7 text-gray-300/70">
              Have questions or suggestions? We&apos;d love to hear from you.
            </p>

            <a
              href="mailto:hello@mediumhub.com"
              className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-emerald-400 transition hover:text-emerald-300"
            >
              <Mail size={17} />
              Get in touch
              <ArrowRight size={15} />
            </a>

            <div className="mt-8 rounded-xl border border-white/10 bg-white/5 p-4">
              <div className="flex items-center gap-2">
                <PenLine size={17} className="text-emerald-400" />

                <span className="text-sm font-semibold">
                  Have a story?
                </span>
              </div>

              <p className="mt-2 text-xs leading-5 text-gray-300/60">
                Your ideas deserve to be shared with the world.
              </p>

              <Link
                href="/dashboard/create-blog"
                className="mt-4 inline-flex items-center gap-2 text-xs font-bold text-emerald-400 transition hover:text-emerald-300"
              >
                Start writing
                <ArrowRight size={14} />
              </Link>
            </div>
          </div>

        </div>
      </div>

      {/* Bottom Footer */}
      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-5 py-6 text-center sm:px-8 md:flex-row md:text-left lg:px-10">

          <p className="text-xs text-gray-400">
            © {new Date().getFullYear()} Medium Hub. All rights reserved.
          </p>

          <div className="flex items-center gap-6 text-xs text-gray-400">
            <Link
              href="/privacy"
              className="transition hover:text-emerald-400"
            >
              Privacy Policy
            </Link>

            <Link
              href="/terms"
              className="transition hover:text-emerald-400"
            >
              Terms of Service
            </Link>
          </div>

        </div>
      </div>

    </footer>
  );
};

export default Footer;