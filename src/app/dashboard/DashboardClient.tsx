"use client";

import { useState } from "react";
import { FoodEntryCard } from "@/components/FoodEntryCard";
import { FoodSearchModal } from "@/components/FoodSearchModal";
import { useRouter } from "next/navigation";

interface FoodEntry {
  id: string;
  foodName: string;
  servingSize: number;
  servingUnit: string;
  protein: number;
  carbs: number;
  fat: number;
  calories: number;
  meal: string;
}

interface DashboardClientProps {
  initialEntries: {
    breakfast: FoodEntry[];
    lunch: FoodEntry[];
    dinner: FoodEntry[];
    snack: FoodEntry[];
  };
  userId: string;
}

const MEAL_LABELS = {
  breakfast: "🌅 Breakfast",
  lunch: "☀️ Lunch",
  dinner: "🌙 Dinner",
  snack: "🍎 Snacks",
};

export function DashboardClient({ initialEntries, userId }: DashboardClientProps) {
  const [showSearch, setShowSearch] = useState(false);
  const [selectedMeal, setSelectedMeal] = useState<string | null>(null);
  const [editingEntry, setEditingEntry] = useState<FoodEntry | null>(null);
  const router = useRouter();

  const handleAddFood = (meal: string) => {
    setSelectedMeal(meal);
    setEditingEntry(null);
    setShowSearch(true);
  };

  const handleEditEntry = (id: string) => {
    const allEntries = [
      ...initialEntries.breakfast,
      ...initialEntries.lunch,
      ...initialEntries.dinner,
      ...initialEntries.snack,
    ];
    const entry = allEntries.find((e) => e.id === id);
    if (entry) {
      setEditingEntry(entry);
      setSelectedMeal(entry.meal);
      setShowSearch(true);
    }
  };

  const handleDeleteEntry = async (id: string) => {
    if (!confirm("Delete this entry?")) return;

    await fetch(`/api/entries/${id}`, {
      method: "DELETE",
    });
    router.refresh();
  };

  const handleFoodLogged = () => {
    setShowSearch(false);
    setSelectedMeal(null);
    setEditingEntry(null);
    router.refresh();
  };

  return (
    <>
      <section className="space-y-4">
        {(Object.keys(MEAL_LABELS) as Array<keyof typeof MEAL_LABELS>).map((meal) => (
          <div key={meal} className="space-y-2">
            <div className="flex items-center justify-between">
              <h3 className="font-semibold text-foreground">{MEAL_LABELS[meal]}</h3>
              <button
                onClick={() => handleAddFood(meal)}
                className="text-accent text-sm font-medium hover:underline"
              >
                + Add Food
              </button>
            </div>
            <div className="space-y-2">
              {initialEntries[meal].length === 0 ? (
                <p className="text-gray-500 text-sm italic">No foods logged</p>
              ) : (
                initialEntries[meal].map((entry) => (
                  <FoodEntryCard
                    key={entry.id}
                    {...entry}
                    onDelete={handleDeleteEntry}
                    onEdit={handleEditEntry}
                  />
                ))
              )}
            </div>
          </div>
        ))}
      </section>

      {showSearch && selectedMeal && (
        <FoodSearchModal
          meal={selectedMeal}
          userId={userId}
          editingEntry={editingEntry}
          onClose={() => {
            setShowSearch(false);
            setSelectedMeal(null);
            setEditingEntry(null);
          }}
          onFoodLogged={handleFoodLogged}
        />
      )}
    </>
  );
}
