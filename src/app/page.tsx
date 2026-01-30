import { auth, signIn } from "@/auth";
import { redirect } from "next/navigation";

export default async function Home() {
  const session = await auth();

  if (session?.user) {
    redirect("/dashboard");
  }

  return (
    <main className="min-h-screen flex flex-col items-center justify-center p-4">
      <div className="max-w-md w-full text-center space-y-8">
        {/* Logo/Brand */}
        <div className="space-y-4">
          <div className="w-20 h-20 bg-primary rounded-2xl mx-auto flex items-center justify-center">
            <svg
              className="w-12 h-12 text-white"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"
              />
            </svg>
          </div>
          <h1 className="text-4xl font-bold text-foreground">MacroMate</h1>
          <p className="text-gray-400 text-lg">
            Track your macros. Crush your goals.
          </p>
        </div>

        {/* Features */}
        <div className="grid grid-cols-2 gap-4 text-left">
          <div className="bg-secondary p-4 rounded-lg">
            <div className="text-accent text-2xl mb-2">🎯</div>
            <h3 className="font-semibold text-foreground">Set Goals</h3>
            <p className="text-sm text-gray-400">
              Customize protein, carbs, fat targets
            </p>
          </div>
          <div className="bg-secondary p-4 rounded-lg">
            <div className="text-accent text-2xl mb-2">🔍</div>
            <h3 className="font-semibold text-foreground">USDA Database</h3>
            <p className="text-sm text-gray-400">
              Search thousands of foods
            </p>
          </div>
          <div className="bg-secondary p-4 rounded-lg">
            <div className="text-accent text-2xl mb-2">📊</div>
            <h3 className="font-semibold text-foreground">Track Progress</h3>
            <p className="text-sm text-gray-400">
              Visual macro breakdowns
            </p>
          </div>
          <div className="bg-secondary p-4 rounded-lg">
            <div className="text-accent text-2xl mb-2">🍽️</div>
            <h3 className="font-semibold text-foreground">Custom Foods</h3>
            <p className="text-sm text-gray-400">
              Add your own recipes
            </p>
          </div>
        </div>

        {/* Sign In Button */}
        <form
          action={async () => {
            "use server";
            await signIn("google");
          }}
        >
          <button
            type="submit"
            className="w-full bg-white text-gray-800 font-semibold py-3 px-6 rounded-lg flex items-center justify-center gap-3 hover:bg-gray-100 transition-colors"
          >
            <svg className="w-5 h-5" viewBox="0 0 24 24">
              <path
                fill="#4285F4"
                d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
              />
              <path
                fill="#34A853"
                d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
              />
              <path
                fill="#FBBC05"
                d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
              />
              <path
                fill="#EA4335"
                d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
              />
            </svg>
            Sign in with Google
          </button>
        </form>

        <p className="text-sm text-gray-500">
          Access is invite-only. Contact the admin for access.
        </p>
      </div>
    </main>
  );
}
