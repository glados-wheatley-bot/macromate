"use client";

import { useState, useEffect } from "react";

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

interface FoodSearchModalProps {
  meal: string;
  userId: string;
  editingEntry: FoodEntry | null;
  onClose: () => void;
  onFoodLogged: () => void;
}

interface USDAFood {
  fdcId: number;
  description: string;
  brandOwner?: string;
  foodNutrients: Array<{
    nutrientId: number;
    nutrientName: string;
    value: number;
    unitName: string;
  }>;
}

interface CustomFood {
  id: string;
  name: string;
  brand: string | null;
  proteinPer100g: number;
  carbsPer100g: number;
  fatPer100g: number;
  caloriesPer100g: number;
}

export function FoodSearchModal({
  meal,
  userId,
  editingEntry,
  onClose,
  onFoodLogged,
}: FoodSearchModalProps) {
  const [tab, setTab] = useState<"search" | "custom" | "create">("search");
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<USDAFood[]>([]);
  const [customFoods, setCustomFoods] = useState<CustomFood[]>([]);
  const [loading, setLoading] = useState(false);
  const [selectedFood, setSelectedFood] = useState<{
    name: string;
    brand?: string;
    proteinPer100g: number;
    carbsPer100g: number;
    fatPer100g: number;
    caloriesPer100g: number;
    sourceType: string;
  } | null>(null);
  const [servingSize, setServingSize] = useState(
    editingEntry?.servingSize?.toString() || "100"
  );

  // Custom food creation
  const [newFood, setNewFood] = useState({
    name: "",
    brand: "",
    proteinPer100g: "",
    carbsPer100g: "",
    fatPer100g: "",
    caloriesPer100g: "",
  });

  useEffect(() => {
    loadCustomFoods();
  }, []);

  const loadCustomFoods = async () => {
    const res = await fetch("/api/custom-foods");
    if (res.ok) {
      const data = await res.json();
      setCustomFoods(data);
    }
  };

  const searchUSDA = async () => {
    if (!query.trim()) return;
    setLoading(true);
    try {
      const res = await fetch(
        `/api/usda/search?query=${encodeURIComponent(query)}`
      );
      if (res.ok) {
        const data = await res.json();
        setResults(data.foods || []);
      }
    } catch (error) {
      console.error("Search error:", error);
    }
    setLoading(false);
  };

  const selectUSDAFood = (food: USDAFood) => {
    const getNutrient = (id: number) =>
      food.foodNutrients.find((n) => n.nutrientId === id)?.value || 0;

    setSelectedFood({
      name: food.description,
      brand: food.brandOwner,
      proteinPer100g: getNutrient(1003), // Protein
      carbsPer100g: getNutrient(1005), // Carbs
      fatPer100g: getNutrient(1004), // Fat
      caloriesPer100g: getNutrient(1008), // Calories
      sourceType: "usda",
    });
  };

  const selectCustomFood = (food: CustomFood) => {
    setSelectedFood({
      name: food.name,
      brand: food.brand || undefined,
      proteinPer100g: food.proteinPer100g,
      carbsPer100g: food.carbsPer100g,
      fatPer100g: food.fatPer100g,
      caloriesPer100g: food.caloriesPer100g,
      sourceType: "custom",
    });
  };

  const logFood = async () => {
    if (!selectedFood) return;

    const size = parseFloat(servingSize) || 100;
    const multiplier = size / 100;

    const entry = {
      meal,
      foodName: selectedFood.name,
      sourceType: selectedFood.sourceType,
      servingSize: size,
      servingUnit: "g",
      protein: selectedFood.proteinPer100g * multiplier,
      carbs: selectedFood.carbsPer100g * multiplier,
      fat: selectedFood.fatPer100g * multiplier,
      calories: selectedFood.caloriesPer100g * multiplier,
    };

    const url = editingEntry ? `/api/entries/${editingEntry.id}` : "/api/entries";
    const method = editingEntry ? "PUT" : "POST";

    const res = await fetch(url, {
      method,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(entry),
    });

    if (res.ok) {
      onFoodLogged();
    }
  };

  const createCustomFood = async () => {
    const res = await fetch("/api/custom-foods", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        name: newFood.name,
        brand: newFood.brand || null,
        proteinPer100g: parseFloat(newFood.proteinPer100g) || 0,
        carbsPer100g: parseFloat(newFood.carbsPer100g) || 0,
        fatPer100g: parseFloat(newFood.fatPer100g) || 0,
        caloriesPer100g: parseFloat(newFood.caloriesPer100g) || 0,
      }),
    });

    if (res.ok) {
      setNewFood({
        name: "",
        brand: "",
        proteinPer100g: "",
        carbsPer100g: "",
        fatPer100g: "",
        caloriesPer100g: "",
      });
      loadCustomFoods();
      setTab("custom");
    }
  };

  return (
    <div className="fixed inset-0 bg-black/80 z-50 flex items-end sm:items-center justify-center">
      <div className="bg-background w-full max-w-lg max-h-[90vh] rounded-t-2xl sm:rounded-2xl overflow-hidden flex flex-col">
        {/* Header */}
        <div className="bg-secondary p-4 flex items-center justify-between">
          <h2 className="text-lg font-semibold text-foreground">
            {editingEntry ? "Edit Food" : "Add Food"}
          </h2>
          <button onClick={onClose} className="text-gray-400 hover:text-foreground">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        {/* Selected Food Preview */}
        {selectedFood && (
          <div className="bg-secondary/50 p-4 border-b border-gray-700">
            <div className="flex items-center justify-between mb-3">
              <div>
                <h3 className="font-medium text-foreground">{selectedFood.name}</h3>
                {selectedFood.brand && (
                  <p className="text-sm text-gray-400">{selectedFood.brand}</p>
                )}
              </div>
              <button
                onClick={() => setSelectedFood(null)}
                className="text-gray-400 hover:text-foreground"
              >
                Change
              </button>
            </div>
            <div className="flex items-center gap-4">
              <div>
                <label className="text-sm text-gray-400">Serving (g)</label>
                <input
                  type="number"
                  value={servingSize}
                  onChange={(e) => setServingSize(e.target.value)}
                  className="w-24 bg-secondary text-foreground p-2 rounded mt-1"
                />
              </div>
              <div className="text-sm text-gray-400">
                <div>P: {Math.round(selectedFood.proteinPer100g * (parseFloat(servingSize) || 100) / 100)}g</div>
                <div>C: {Math.round(selectedFood.carbsPer100g * (parseFloat(servingSize) || 100) / 100)}g</div>
                <div>F: {Math.round(selectedFood.fatPer100g * (parseFloat(servingSize) || 100) / 100)}g</div>
              </div>
              <div className="text-accent font-semibold">
                {Math.round(selectedFood.caloriesPer100g * (parseFloat(servingSize) || 100) / 100)} cal
              </div>
            </div>
            <button
              onClick={logFood}
              className="w-full bg-primary text-white font-semibold py-3 rounded-lg mt-4 hover:bg-primary/90"
            >
              {editingEntry ? "Update Entry" : "Log Food"}
            </button>
          </div>
        )}

        {/* Tabs */}
        {!selectedFood && (
          <>
            <div className="flex border-b border-gray-700">
              <button
                onClick={() => setTab("search")}
                className={`flex-1 py-3 text-sm font-medium ${
                  tab === "search"
                    ? "text-primary border-b-2 border-primary"
                    : "text-gray-400"
                }`}
              >
                Search USDA
              </button>
              <button
                onClick={() => setTab("custom")}
                className={`flex-1 py-3 text-sm font-medium ${
                  tab === "custom"
                    ? "text-primary border-b-2 border-primary"
                    : "text-gray-400"
                }`}
              >
                My Foods
              </button>
              <button
                onClick={() => setTab("create")}
                className={`flex-1 py-3 text-sm font-medium ${
                  tab === "create"
                    ? "text-primary border-b-2 border-primary"
                    : "text-gray-400"
                }`}
              >
                Create
              </button>
            </div>

            {/* Content */}
            <div className="flex-1 overflow-y-auto p-4">
              {tab === "search" && (
                <div className="space-y-4">
                  <div className="flex gap-2">
                    <input
                      type="text"
                      value={query}
                      onChange={(e) => setQuery(e.target.value)}
                      onKeyDown={(e) => e.key === "Enter" && searchUSDA()}
                      placeholder="Search foods..."
                      className="flex-1 bg-secondary text-foreground p-3 rounded-lg"
                    />
                    <button
                      onClick={searchUSDA}
                      disabled={loading}
                      className="bg-primary text-white px-4 rounded-lg hover:bg-primary/90 disabled:opacity-50"
                    >
                      {loading ? "..." : "Search"}
                    </button>
                  </div>
                  <div className="space-y-2">
                    {results.map((food) => (
                      <button
                        key={food.fdcId}
                        onClick={() => selectUSDAFood(food)}
                        className="w-full text-left bg-secondary p-3 rounded-lg hover:bg-secondary/80"
                      >
                        <div className="font-medium text-foreground truncate">
                          {food.description}
                        </div>
                        {food.brandOwner && (
                          <div className="text-sm text-gray-400">{food.brandOwner}</div>
                        )}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {tab === "custom" && (
                <div className="space-y-2">
                  {customFoods.length === 0 ? (
                    <p className="text-gray-500 text-center py-8">
                      No custom foods yet. Create one!
                    </p>
                  ) : (
                    customFoods.map((food) => (
                      <button
                        key={food.id}
                        onClick={() => selectCustomFood(food)}
                        className="w-full text-left bg-secondary p-3 rounded-lg hover:bg-secondary/80"
                      >
                        <div className="font-medium text-foreground">{food.name}</div>
                        {food.brand && (
                          <div className="text-sm text-gray-400">{food.brand}</div>
                        )}
                        <div className="text-xs text-gray-500 mt-1">
                          Per 100g: {food.caloriesPer100g} cal | P: {food.proteinPer100g}g
                        </div>
                      </button>
                    ))
                  )}
                </div>
              )}

              {tab === "create" && (
                <div className="space-y-4">
                  <input
                    type="text"
                    value={newFood.name}
                    onChange={(e) => setNewFood({ ...newFood, name: e.target.value })}
                    placeholder="Food name *"
                    className="w-full bg-secondary text-foreground p-3 rounded-lg"
                  />
                  <input
                    type="text"
                    value={newFood.brand}
                    onChange={(e) => setNewFood({ ...newFood, brand: e.target.value })}
                    placeholder="Brand (optional)"
                    className="w-full bg-secondary text-foreground p-3 rounded-lg"
                  />
                  <p className="text-sm text-gray-400">Nutrition per 100g:</p>
                  <div className="grid grid-cols-2 gap-3">
                    <input
                      type="number"
                      value={newFood.caloriesPer100g}
                      onChange={(e) =>
                        setNewFood({ ...newFood, caloriesPer100g: e.target.value })
                      }
                      placeholder="Calories"
                      className="bg-secondary text-foreground p-3 rounded-lg"
                    />
                    <input
                      type="number"
                      value={newFood.proteinPer100g}
                      onChange={(e) =>
                        setNewFood({ ...newFood, proteinPer100g: e.target.value })
                      }
                      placeholder="Protein (g)"
                      className="bg-secondary text-foreground p-3 rounded-lg"
                    />
                    <input
                      type="number"
                      value={newFood.carbsPer100g}
                      onChange={(e) =>
                        setNewFood({ ...newFood, carbsPer100g: e.target.value })
                      }
                      placeholder="Carbs (g)"
                      className="bg-secondary text-foreground p-3 rounded-lg"
                    />
                    <input
                      type="number"
                      value={newFood.fatPer100g}
                      onChange={(e) =>
                        setNewFood({ ...newFood, fatPer100g: e.target.value })
                      }
                      placeholder="Fat (g)"
                      className="bg-secondary text-foreground p-3 rounded-lg"
                    />
                  </div>
                  <button
                    onClick={createCustomFood}
                    disabled={!newFood.name}
                    className="w-full bg-accent text-white font-semibold py-3 rounded-lg hover:bg-accent/90 disabled:opacity-50"
                  >
                    Create Food
                  </button>
                </div>
              )}
            </div>
          </>
        )}
      </div>
    </div>
  );
}
