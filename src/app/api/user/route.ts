import { NextResponse } from "next/server";
import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";

export async function GET() {
  const session = await auth();
  if (!session?.user?.id) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const user = await prisma.user.findUnique({
    where: { id: session.user.id },
    select: {
      id: true,
      email: true,
      name: true,
      image: true,
      targetProtein: true,
      targetCarbs: true,
      targetFat: true,
      targetCalories: true,
    },
  });

  return NextResponse.json(user);
}

export async function PUT(request: Request) {
  const session = await auth();
  if (!session?.user?.id) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const body = await request.json();

  const user = await prisma.user.update({
    where: { id: session.user.id },
    data: {
      targetProtein: body.targetProtein,
      targetCarbs: body.targetCarbs,
      targetFat: body.targetFat,
      targetCalories: body.targetCalories,
    },
  });

  return NextResponse.json(user);
}
