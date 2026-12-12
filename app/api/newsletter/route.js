import { NextResponse } from "next/server";
import { dbConnect } from "@/lib/mongodb";
import Subscriber from "@/models/Subscriber";
import { consumeRateLimit, getClientIp, rateLimitResponse } from "@/lib/rate-limit";

export async function POST(request) {
  // 10 signups per IP per 10 minutes: enough for normal use, blocks scripted
  // address-collection / DB-flooding against this public endpoint.
  if (!consumeRateLimit(`newsletter:${getClientIp(request)}`, 10, 10 * 60_000)) {
    return rateLimitResponse(600);
  }

  const { email, plan } = (await request.json()) || {};

  if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return NextResponse.json({ error: "Adresse e-mail invalide." }, { status: 400 });
  }

  const conn = await dbConnect();
  if (!conn) {
    return NextResponse.json({
      message:
        "Inscription confirmée en mode démo (configurez MONGODB_URI pour la persistance réelle).",
      demoMode: true,
    });
  }

  try {
    await Subscriber.findOneAndUpdate(
      { email: email.toLowerCase() },
      { email: email.toLowerCase(), plan: plan === "premium" ? "premium" : "free" },
      { upsert: true, new: true }
    );
  } catch (err) {
    return NextResponse.json(
      { error: "Impossible d'enregistrer l'inscription." },
      { status: 500 }
    );
  }

  return NextResponse.json({
    message: "Merci ! Vérifiez votre boîte mail pour confirmer votre abonnement Premium.",
  });
}
