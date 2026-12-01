import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, HeartHandshake, Home } from 'lucide-react';

export const NotFoundPage: React.FC = () => {
  return (
    <section className="mx-auto flex min-h-[55vh] w-full max-w-3xl flex-col items-center justify-center px-4 py-20 text-center sm:px-6 lg:px-8">
      <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-brave-50 text-brave-700 shadow-soft-card">
        <HeartHandshake className="h-8 w-8" aria-hidden="true" />
      </div>
      <p className="text-sm font-bold uppercase tracking-[0.2em] text-brave-700">Page not found</p>
      <h1 className="mt-3 font-serif text-4xl font-bold tracking-tight text-brave-950 sm:text-5xl">
        This page could not be found
      </h1>
      <p className="mt-5 max-w-2xl text-base leading-7 text-stone-600 sm:text-lg">
        The link may have moved, but Brave Bold Living is still here with faith-filled encouragement, chronic illness resources, foundation support, events, and stories of courage.
      </p>
      <div className="mt-8 flex flex-col gap-3 sm:flex-row">
        <Link
          to="/"
          className="inline-flex items-center justify-center gap-2 rounded-full bg-brave-800 px-6 py-3 text-sm font-bold text-white shadow-soft-card transition hover:bg-brave-900"
        >
          <Home className="h-4 w-4" aria-hidden="true" />
          Go home
        </Link>
        <Link
          to="/foundation"
          className="inline-flex items-center justify-center gap-2 rounded-full border border-brave-200 bg-white px-6 py-3 text-sm font-bold text-brave-800 shadow-soft-card transition hover:border-brave-300 hover:bg-brave-50"
        >
          Explore the foundation
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Link>
      </div>
      <nav aria-label="Helpful Brave Bold Living pages" className="mt-10 flex flex-wrap justify-center gap-x-5 gap-y-2 text-sm font-semibold text-brave-700">
        <Link className="hover:text-brave-900 hover:underline" to="/blog">Blog</Link>
        <Link className="hover:text-brave-900 hover:underline" to="/services">Services</Link>
        <Link className="hover:text-brave-900 hover:underline" to="/events">Events</Link>
        <Link className="hover:text-brave-900 hover:underline" to="/shop">Shop</Link>
        <Link className="hover:text-brave-900 hover:underline" to="/contact">Contact</Link>
      </nav>
    </section>
  );
};
