import Link from "next/link";

export default function NotFound() {
  return (
    <main id="main" className="grid min-h-dvh place-items-center bg-aurora px-6 text-center">
      <div>
        <p className="font-mono text-sm text-muted">redeat@va:~$ cd ./this-page</p>
        <p className="mt-2 font-mono text-sm text-coral">404: no such page</p>
        <h1 className="mt-6 font-display text-5xl italic sm:text-6xl">Lost? Let me help.</h1>
        <p className="mt-4 text-muted">Let’s get you back on track.</p>
        <Link href="/" className="btn-primary mt-8">
          Take me home
        </Link>
      </div>
    </main>
  );
}
