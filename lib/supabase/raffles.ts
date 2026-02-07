import {
  createSupabaseServerClient,
  createSupabaseAdminClient,
} from "./server";
import type { Raffle, RaffleInsert } from "./types";

export type CreateRaffleResult =
  | { ok: true; raffle: Raffle }
  | { ok: false; error: string };

export async function createRaffle(
  data: Omit<RaffleInsert, "status" | "user_id">,
): Promise<CreateRaffleResult> {
  const supabase = await createSupabaseServerClient();

  // Get current user
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return { ok: false, error: "Debes iniciar sesión para crear un sorteo." };
  }

  const { data: raffle, error } = await supabase
    .from("raffles")
    .insert({
      ...data,
      user_id: user.id,
      status: "pending",
    })
    .select()
    .single();

  if (error) {
    console.error("[createRaffle] DB error:", error);

    if (error.code === "23505") {
      return { ok: false, error: "Ya existe un sorteo con esos datos." };
    }

    return {
      ok: false,
      error: "Error al guardar el sorteo. Intenta de nuevo.",
    };
  }

  return { ok: true, raffle };
}

/**
 * Get raffle by ID using admin client (bypasses RLS).
 * Used for public result pages.
 */
export async function getRaffleById(id: string): Promise<Raffle | null> {
  const supabase = createSupabaseAdminClient();

  const { data, error } = await supabase
    .from("raffles")
    .select()
    .eq("id", id)
    .single();

  if (error) {
    console.error("[getRaffleById] DB error:", error);
    return null;
  }

  return data;
}

/**
 * Get raffle by ID for the current user (respects RLS).
 */
export async function getUserRaffleById(id: string): Promise<Raffle | null> {
  const supabase = await createSupabaseServerClient();

  const { data, error } = await supabase
    .from("raffles")
    .select()
    .eq("id", id)
    .single();

  if (error) {
    console.error("[getUserRaffleById] DB error:", error);
    return null;
  }

  return data;
}

export async function updateRaffleStatus(
  id: string,
  status: Raffle["status"],
  extra?: Partial<Pick<Raffle, "winner" | "finished_at">>,
): Promise<boolean> {
  const supabase = await createSupabaseServerClient();

  const { error } = await supabase
    .from("raffles")
    .update({ status, ...extra })
    .eq("id", id);

  if (error) {
    console.error("[updateRaffleStatus] DB error:", error);
    return false;
  }

  return true;
}

/**
 * Get all raffles for the current user (respects RLS).
 */
export async function getUserRaffles(): Promise<Raffle[]> {
  const supabase = await createSupabaseServerClient();

  const { data, error } = await supabase
    .from("raffles")
    .select()
    .order("created_at", { ascending: false });

  if (error) {
    console.error("[getUserRaffles] DB error:", error);
    return [];
  }

  return data ?? [];
}
