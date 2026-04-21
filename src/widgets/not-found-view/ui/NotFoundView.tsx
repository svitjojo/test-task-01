import Link from "next/link";

export function NotFoundView() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen gap-6 px-4 text-center">
      <span className="text-8xl font-black text-primary opacity-20 select-none">
        404
      </span>
      <div className="flex flex-col gap-2">
        <h1 className="text-3xl font-bold text-themed-text">Page Not Found</h1>
        <p className="text-themed-text opacity-70 max-w-sm">
          The page you&apos;re looking for doesn&apos;t exist or has been moved.
        </p>
      </div>
      <Link
        href="/store"
        className="px-6 py-3 rounded-xl bg-primary hover:bg-primary-hover text-white font-semibold transition-colors"
      >
        Back to Store
      </Link>
    </div>
  );
}
