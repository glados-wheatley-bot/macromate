"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

interface SettingsFormProps {
  initialTargets: {
    targetCalories: number;
    targetProtein: number;
    targetCarbs: number;
    targetFat: number;
  };
}

export function SettingsForm({ initialTargets }: SettingsFormProps) {
  const [targets, setTargets] = useState(initialTargets);
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);
  const router = useRouter();

  const handleSave = async () => {
    setSaving(true);
    setSaved(false);

    const res = await fetch("/api/user", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(targets),
    });

    setSaving(false);
    if (res.ok) {
      setSaved(true);
      router.refresh();
      setTimeout(() => setSaved(false), 2000);
    }
  };

  return (
    <div className="space-y-4">
      <div>
        <label className="text-sm text-gray-400">Daily Calories</label>
        <input
          type="number"
          value={targets.targetCalories}
          onChange={(e) =>
            setTargets({ ...targets, targetCalories: parseInt(e.target.value) || 0 })
          }
          className="w-full bg-background text-foreground p-3 rounded-lg mt-1"
        />
      </div>
      <div>
        <label className="text-sm text-gray-400">Protein (g)</label>
        <input
          type="number"
          value={targets.targetProtein}
          onChange={(e) =>
            setTargets({ ...targets, targetProtein: parseInt(e.target.value) || 0 })
          }
          className="w-full bg-background text-foreground p-3 rounded-lg mt-1"
        />
      </div>
      <div>
        <label className="text-sm text-gray-400">Carbs (g)</label>
        <input
          type="number"
          value={targets.targetCarbs}
          onChange={(e) =>
            setTargets({ ...targets, targetCarbs: parseInt(e.target.value) || 0 })
          }
          className="w-full bg-background text-foreground p-3 rounded-lg mt-1"
        />
      </div>
      <div>
        <label className="text-sm text-gray-400">Fat (g)</label>
        <input
          type="number"
          value={targets.targetFat}
          onChange={(e) =>
            setTargets({ ...targets, targetFat: parseInt(e.target.value) || 0 })
          }
          className="w-full bg-background text-foreground p-3 rounded-lg mt-1"
        />
      </div>
      <button
        onClick={handleSave}
        disabled={saving}
        className="w-full bg-accent text-white font-semibold py-3 rounded-lg hover:bg-accent/90 disabled:opacity-50 transition-colors"
      >
        {saving ? "Saving..." : saved ? "✓ Saved!" : "Save Changes"}
      </button>
    </div>
  );
}
