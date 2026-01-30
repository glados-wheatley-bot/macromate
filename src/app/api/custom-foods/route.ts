import { NextResponse } from "next/server";
import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";

export async function GET() {
  const session = await auth();
  if (!session?.user?.id) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const foods = await prisma.customFood.findMany({
    where: { userId: session.user.id },
    orderBy: { name: "asc" },
  });

  return NextResponse.json(foods);
}

export async function POST(request: Request) {
  const session = await auth();
  if (!session?.user?.id) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const body = await request.json();

  const food = await prisma.customFood.create({
    data: {
      userId: session.user.id,
      name: body.name,
      brand: body.brand,
      proteinPer100g: body.proteinPer100g,
      carbsPer100g: body.carbsPer100g,
      fatPer100g: body.fatPer100g,
      caloriesPer100g: body.caloriesPer100g,
    },
  });

  return NextResponse.json(food);
}
