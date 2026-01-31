import { NextResponse } from "next/server";

type UserCoins = {
  [telegramId: string]: number;
};

// Temporary in-memory store
const users: UserCoins = {};

export async function POST(req: Request) {
  const { telegramId, action } = await req.json();

  if (!telegramId) {
    return NextResponse.json({ error: "No Telegram ID" }, { status: 400 });
  }

  if (!users[telegramId]) {
    users[telegramId] = 0;
  }

  if (action === "reward") {
    users[telegramId] += 1; // 🎁 مكافأة الإعلان
  }

  return NextResponse.json({
    telegramId,
    coins: users[telegramId],
  });
}
