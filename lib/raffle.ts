export type RaffleFormInput = {
  title: string;
  prize: string;
  participants: string;
  drawDate: string;
};

export type NormalizedRaffleInput = {
  title: string;
  prize: string;
  participants: string[];
  drawDate: string;
};

export type RaffleValidationErrors = Partial<
  Record<keyof RaffleFormInput, string>
>;

const normalizeWhitespace = (value: string) =>
  value.replace(/\s+/g, " ").trim();

const normalizeParticipant = (value: string) => {
  const trimmed = normalizeWhitespace(value);
  if (!trimmed) {
    return "";
  }

  if (trimmed.includes("@")) {
    return trimmed.toLowerCase();
  }

  return trimmed;
};

export const normalizeParticipants = (value: string) => {
  const entries = value
    .split(/\r?\n/)
    .map(normalizeParticipant)
    .filter(Boolean);

  const seen = new Set<string>();
  const unique: string[] = [];

  for (const entry of entries) {
    const key = entry.toLowerCase();
    if (seen.has(key)) {
      continue;
    }
    seen.add(key);
    unique.push(entry);
  }

  return unique;
};

export const validateRaffleInput = (input: RaffleFormInput) => {
  const errors: RaffleValidationErrors = {};
  const title = normalizeWhitespace(input.title);
  const prize = normalizeWhitespace(input.prize);
  const participants = normalizeParticipants(input.participants);
  const drawDate = input.drawDate;

  if (!title) {
    errors.title = "Ingresa un título para el sorteo.";
  }

  if (!prize) {
    errors.prize = "Describe el premio del sorteo.";
  }

  if (participants.length < 2) {
    errors.participants =
      "Agrega al menos 2 participantes únicos (los duplicados se eliminan).";
  }

  if (!drawDate) {
    errors.drawDate = "Selecciona la fecha y hora del sorteo.";
  } else {
    const drawDateTime = new Date(drawDate);
    const now = new Date();
    if (drawDateTime <= now) {
      errors.drawDate = "La fecha del sorteo debe ser en el futuro.";
    }
  }

  return {
    normalized: {
      title,
      prize,
      participants,
      drawDate,
    },
    errors,
  };
};
