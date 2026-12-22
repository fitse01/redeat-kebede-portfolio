"use client";

import Link from "next/link";
import { ArrowLeft } from "lucide-react";
const copy = {
  title: "That case study wandered off.",
  message: "The project may have moved, but there is more work to explore.",
  home: "Back to the portfolio",
};

export default function ProjectNotFound() {
  return (
    <main className="container-page flex min-h-[70vh] flex-col items-start justify-center py-24">
      <p className="kicker">404</p>
      <h1 className="mt-3 max-w-xl font-display text-5xl italic tracking-tight sm:text-6xl">{copy.title}</h1>
      <p className="mt-5 max-w-lg text-muted">{copy.message}</p>
      <Link href="/" className="btn-primary mt-8">
        <ArrowLeft className="h-4 w-4" aria-hidden />
        {copy.home}
      </Link>
    </main>
  );
}
