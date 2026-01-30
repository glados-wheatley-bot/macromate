import { auth, signOut } from "@/auth";
import { redirect } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { SettingsForm } from "./SettingsForm";

export default async function Settings() {
  const session = await auth();

  if (!session?.user?.id) {
    redirect("/");
  }

  const user = await prisma.user.findUnique({
    where: { id: session.user.id },
  });

  if (!user) {
    redirect("/");
  }

  return (
    <main className="min-h-screen">
      {/* Header */}
      <header className="bg-secondary p-4 sticky top-0 z-10">
        <div className="max-w-lg mx-auto flex items-center gap-4">
          <a
            href="/dashboard"
            className="p-2 hover:bg-gray-700 rounded-lg transition-colors"
          >
            <svg
              className="w-6 h-6 text-gray-400"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M15 19l-7-7 7-7"
              />
            </svg>
          </a>
          <h1 className="text-xl font-bold text-foreground">Settings</h1>
        </div>
      </header>

      <div className="max-w-lg mx-auto p-4 space-y-6">
        {/* Profile Section */}
        <section className="bg-secondary rounded-lg p-4">
          <div className="flex items-center gap-4">
            {user.image && (
              <img
                src={user.image}
                alt={user.name || "Profile"}
                className="w-16 h-16 rounded-full"
              />
            )}
            <div>
              <h2 className="font-semibold text-foreground">{user.name}</h2>
              <p className="text-sm text-gray-400">{user.email}</p>
            </div>
          </div>
        </section>

        {/* Macro Targets */}
        <section className="bg-secondary rounded-lg p-4 space-y-4">
          <h3 className="font-semibold text-foreground">Daily Macro Targets</h3>
          <SettingsForm
            initialTargets={{
              targetCalories: user.targetCalories,
              targetProtein: user.targetProtein,
              targetCarbs: user.targetCarbs,
              targetFat: user.targetFat,
            }}
          />
        </section>

        {/* Sign Out */}
        <section>
          <form
            action={async () => {
              "use server";
              await signOut({ redirectTo: "/" });
            }}
          >
            <button
              type="submit"
              className="w-full bg-primary/20 text-primary font-semibold py-3 rounded-lg hover:bg-primary/30 transition-colors"
            >
              Sign Out
            </button>
          </form>
        </section>
      </div>
    </main>
  );
}
