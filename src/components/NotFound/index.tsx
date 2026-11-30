import React from "react";
import Link from "next/link";

// On-brand 404: a "no signal" mark drawn with the site's own colours instead of
// a stock illustration, a plain explanation, and routes back into the site.
const NotFound = () => {
  return (
    <section className="relative overflow-hidden bg-white dark:bg-darkmode pt-36 pb-24 md:pt-44 md:pb-32">
      <div
        aria-hidden="true"
        className="absolute inset-x-0 top-0 bottom-10 md:bottom-14 bg-heroBg dark:bg-search rounded-b-[60px] md:rounded-b-[119px]"
      />
      <div className="container relative mx-auto lg:max-w-screen-xl md:max-w-screen-md px-4">
        <div className="mx-auto flex max-w-2xl flex-col items-center text-center">
          <svg
            aria-hidden="true"
            viewBox="0 0 120 120"
            className="h-24 w-24 md:h-28 md:w-28 text-primary"
            fill="none"
            stroke="currentColor"
            strokeLinecap="round"
            strokeWidth="5"
          >
            <circle cx="60" cy="60" r="56" className="fill-white dark:fill-darkmode" stroke="none" />
            <path d="M38 50a31 31 0 0 1 44 0" opacity="0.35" />
            <path d="M46 59a19 19 0 0 1 28 0" opacity="0.6" />
            <circle cx="60" cy="72" r="5" fill="currentColor" stroke="none" />
            <path d="M32 88 88 32" className="text-midnight_text dark:text-white" stroke="currentColor" />
          </svg>

          <p className="mt-8 text-16 font-semibold uppercase tracking-widest text-primary dark:text-blue-300">
            Error 404 · Signal lost
          </p>
          <h1 className="mt-4 text-28 md:text-48 font-bold text-midnight_text dark:text-white text-balance">
            We can&rsquo;t find that page
          </h1>
          <p className="mt-5 max-w-xl text-18 leading-normal text-muted dark:text-white dark:text-opacity-70">
            The link may be out of date or the address mistyped. Our radio
            systems, solutions and team are still one click away.
          </p>

          <div className="mt-10 flex w-full flex-col items-stretch gap-4 sm:w-auto sm:flex-row sm:items-center sm:justify-center">
            <Link
              href="/"
              className="inline-flex min-h-12 items-center justify-center rounded-lg bg-primary px-8 text-16 font-medium text-white transition hover:bg-blue-700"
            >
              Back to Home
            </Link>
            <Link
              href="/products/"
              className="inline-flex min-h-12 items-center justify-center rounded-lg border-2 border-primary px-8 text-16 font-medium text-primary transition hover:bg-primary hover:text-white dark:text-white"
            >
              View Products
            </Link>
            <Link
              href="/contact/"
              className="inline-flex min-h-12 items-center justify-center rounded-lg border-2 border-primary px-8 text-16 font-medium text-primary transition hover:bg-primary hover:text-white dark:text-white"
            >
              Contact Us
            </Link>
          </div>

          <nav aria-label="More pages" className="mt-10 text-16 text-muted dark:text-white dark:text-opacity-70">
            <span>Or explore </span>
            <Link href="/solutions/" className="inline-block py-2 font-medium text-midnight_text underline underline-offset-4 hover:text-primary dark:text-white">
              Solutions
            </Link>
            <span> and </span>
            <Link href="/about/" className="inline-block py-2 font-medium text-midnight_text underline underline-offset-4 hover:text-primary dark:text-white">
              About Ethery Tech
            </Link>
          </nav>
        </div>
      </div>
    </section>
  );
};

export default NotFound;
