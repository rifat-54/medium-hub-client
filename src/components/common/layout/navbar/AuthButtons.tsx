import { ArrowRight } from 'lucide-react'
import Link from 'next/link'
import React from 'react'

export default function AuthButtons() {
  return (
    <div className="flex items-center gap-3">
      <Link
        href="/login"
        className="text-sm font-medium text-[#656B66] transition-colors hover:text-[#315C50] dark:text-[#A4ACA6] dark:hover:text-[#79B5A0]"
      >
        Sign in
      </Link>

      <Link
        href="/register"
        className="inline-flex items-center gap-2 rounded-full bg-[#315C50] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#25483E] dark:bg-[#79B5A0] dark:text-[#171A19] dark:hover:bg-[#91C5B1]"
      >
        Get Started
        <ArrowRight size={15} />
      </Link>
    </div>
  )
}
