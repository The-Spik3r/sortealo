"use server";

import { redirect } from "next/navigation";
import { validateRaffleInput } from "@/lib/raffle";
import { createRaffle } from "@/lib/supabase/raffles";

export type CreateRaffleState = {
  ok: boolean;
  errors: {
    title?: string;
    prize?: string;
    participants?: string;
    drawDate?: string;
    _form?: string;
  };
  raffleId?: string;
};

export async function createRaffleAction(
  _prevState: CreateRaffleState,
  formData: FormData,
): Promise<CreateRaffleState> {
  const input = {
    title: String(formData.get("title") ?? ""),
    prize: String(formData.get("prize") ?? ""),
    participants: String(formData.get("participants") ?? ""),
    drawDate: String(formData.get("drawDate") ?? ""),
  };

  const { errors, normalized } = validateRaffleInput(input);

  if (Object.keys(errors).length > 0) {
    return {
      ok: false,
      errors,
    };
  }

  const result = await createRaffle({
    title: normalized.title,
    prize: normalized.prize,
    participants: normalized.participants,
    draw_date: new Date(normalized.drawDate).toISOString(),
  });

  if (!result.ok) {
    return {
      ok: false,
      errors: { _form: result.error },
    };
  }

  redirect(`/pay?raffle=${result.raffle.id}`);
}
