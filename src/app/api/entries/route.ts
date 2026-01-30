import { NextResponse } from "next/server";
import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";

export async function POST(request: Request) {
  const session = await auth();
  if (!session?.user?.id) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const body = await request.json();
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const entry = await prisma.foodEntry.create({
    data: {
      userId: session.user.id,
      date: today,
      meal: body.meal,
      foodName: body.foodName,
      sourceType: body.sourceType,
      servingSize: body.servingSize,
      servingUnit: body.servingUnit || "g",
      protein: body.protein,
      carbs: body.carbs,
      fat: body.fat,
      calories: body.calories,
    },
  });

  return NextResponse.json(entry);
}

export async function GET(request: Request) {
  const session = await auth();
  if (!session?.user?.id) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { searchParams } = new URL(request.url);
  const dateStr = searchParams.get("date");
  
  const date = dateStr ? new Date(dateStr) : new Date();
  date.setHours(0, 0, 0, 0);

  const entries = await prisma.foodEntry.findMany({
    where: {
      userId: session.user.id,
      date,
    },
    orderBy: { createdAt: "desc" },
  });

  return NextResponse.json(entries);
}
