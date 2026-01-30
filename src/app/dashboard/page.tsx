import { auth } from "@/auth";
import { redirect } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { MacroProgress } from "@/components/MacroProgress";
import { DashboardClient } from "./DashboardClient";

export default async function Dashboard() {
  const session = await auth();

  if (!session?.user?.id) {
    redirect("/");
  }

  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const [user, entries] = await Promise.all([
    prisma.user.findUnique({
      where: { id: session.user.id },
    }),
    prisma.foodEntry.findMany({
      where: {
        userId: session.user.id,
        date: today,
      },
      orderBy: { createdAt: "desc" },
    }),
  ]);

  if (!user) {
    redirect("/");
  }

  const totals = entries.reduce(
    (acc, entry) => ({
      protein: acc.protein + entry.protein,
      carbs: acc.carbs + entry.carbs,
      fat: acc.fat + entry.fat,
      calories: acc.calories + entry.calories,
    }),
    { protein: 0, carbs: 0, fat: 0, calories: 0 }
  );

  const mealGroups = {
    breakfast: entries.filter((e) => e.meal === "breakfast"),
    lunch: entries.filter((e) => e.meal === "lunch"),
    dinner: entries.filter((e) => e.meal === "dinner"),
    snack: entries.filter((e) => e.meal === "snack"),
  };

  return (
    <main className="min-h-screen pb-20">
      {/* Header */}
      <header className="bg-secondary p-4 sticky top-0 z-10">
        <div className="max-w-lg mx-auto flex items-center justify-between">
          <div>
            <h1 className="text-xl font-bold text-foreground">MacroMate</h1>
            <p className="text-sm text-gray-400">
              {today.toLocaleDateString("en-US", {
                weekday: "long",
                month: "short",
                day: "numeric",
              })}
            </p>
          </div>
          <a
            href="/settings"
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
                d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z"
              />
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
              />
            </svg>
          </a>
        </div>
      </header>

      <div className="max-w-lg mx-auto p-4 space-y-6">
        {/* Macro Progress */}
        <section className="space-y-3">
          <MacroProgress
            label="Calories"
            current={totals.calories}
            target={user.targetCalories}
            unit="kcal"
            color="#F59E0B"
          />
          <MacroProgress
            label="Protein"
            current={totals.protein}
            target={user.targetProtein}
            unit="g"
            color="#DC2626"
          />
          <MacroProgress
            label="Carbs"
            current={totals.carbs}
            target={user.targetCarbs}
            unit="g"
            color="#3B82F6"
          />
          <MacroProgress
            label="Fat"
            current={totals.fat}
            target={user.targetFat}
            unit="g"
            color="#10B981"
          />
        </section>

        {/* Food Log */}
        <DashboardClient
          initialEntries={mealGroups}
          userId={session.user.id}
        />
      </div>
    </main>
  );
}
