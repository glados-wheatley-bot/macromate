import Link from "next/link";

export default function AuthError({
  searchParams,
}: {
  searchParams: Promise<{ error?: string }>;
}) {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center p-4">
      <div className="max-w-md w-full text-center space-y-6">
        <div className="w-16 h-16 bg-primary/20 rounded-full mx-auto flex items-center justify-center">
          <svg
            className="w-8 h-8 text-primary"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"
            />
          </svg>
        </div>

        <h1 className="text-2xl font-bold text-foreground">Access Denied</h1>

        <p className="text-gray-400">
          Sorry, your email address is not on the allowlist. This app is
          invite-only.
        </p>

        <p className="text-sm text-gray-500">
          If you think this is a mistake, contact the administrator to add your
          email.
        </p>

        <Link
          href="/"
          className="inline-block bg-secondary text-foreground font-semibold py-3 px-6 rounded-lg hover:bg-secondary/80 transition-colors"
        >
          Back to Home
        </Link>
      </div>
    </main>
  );
}
