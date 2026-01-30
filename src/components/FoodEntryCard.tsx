"use client";

import { useState } from "react";

interface FoodEntryCardProps {
  id: string;
  foodName: string;
  servingSize: number;
  servingUnit: string;
  protein: number;
  carbs: number;
  fat: number;
  calories: number;
  onDelete: (id: string) => void;
  onEdit: (id: string) => void;
}

export function FoodEntryCard({
  id,
  foodName,
  servingSize,
  servingUnit,
  protein,
  carbs,
  fat,
  calories,
  onDelete,
  onEdit,
}: FoodEntryCardProps) {
  const [showActions, setShowActions] = useState(false);

  return (
    <div
      className="bg-secondary rounded-lg p-3 flex items-center justify-between"
      onClick={() => setShowActions(!showActions)}
    >
      <div className="flex-1">
        <h4 className="font-medium text-foreground truncate">{foodName}</h4>
        <p className="text-sm text-gray-400">
          {servingSize}{servingUnit}
        </p>
      </div>
      <div className="flex items-center gap-4">
        <div className="text-right text-sm">
          <div className="text-foreground font-semibold">{Math.round(calories)} cal</div>
          <div className="text-gray-400 text-xs">
            P: {Math.round(protein)}g • C: {Math.round(carbs)}g • F: {Math.round(fat)}g
          </div>
        </div>
        {showActions && (
          <div className="flex gap-2">
            <button
              onClick={(e) => {
                e.stopPropagation();
                onEdit(id);
              }}
              className="p-2 text-accent hover:bg-gray-700 rounded"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
              </svg>
            </button>
            <button
              onClick={(e) => {
                e.stopPropagation();
                onDelete(id);
              }}
              className="p-2 text-primary hover:bg-gray-700 rounded"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
              </svg>
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
