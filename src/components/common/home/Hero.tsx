import React from "react"

export default function Hero() {
  return (
    <section className="border-b bg-muted/30">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 md:py-24 lg:px-8">
        <div className="mx-auto max-w-3xl space-y-6 text-center">
          <span className="inline-flex rounded-full border bg-background px-4 py-1.5 text-sm font-medium text-muted-foreground">
            Welcome to Medium Hub
          </span>

          <h1 className="text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl">
            Ideas worth sharing.
            <span className="block text-primary">Stories worth reading.</span>
          </h1>

          <p className="mx-auto max-w-2xl text-base leading-7 text-muted-foreground sm:text-lg">
            Discover interesting stories, explore new ideas, and learn something
            new from writers around the world.
          </p>
        </div>
      </div>
    </section>
  )
}
