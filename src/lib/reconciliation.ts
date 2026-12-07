export type LedgerEvent = {
  eventId: string;
  source: string;
  operationId: string;
  externalRef: string;
  rail: string;
  direction: "debit" | "credit";
  amount: number;
  currency: string;
  status: "settled" | "pending" | "failed";
  occurredAt: string;
  synthetic: boolean;
};

export type ReconciliationException = {
  id: string;
  type: "unmatched" | "amount_mismatch" | "currency_mismatch" | "direction_mismatch" | "pending" | "failed" | "duplicate" | "ambiguous";
  severity: "low" | "medium" | "high";
  reference: string;
  eventIds: string[];
  message: string;
};

export type ReconciliationResult = {
  totalEvents: number;
  uniqueEvents: number;
  matchedPairs: Array<{ reference: string; eventIds: string[]; amount: number; currency: string }>;
  exceptions: ReconciliationException[];
  matchRate: number;
};

export function normalizeReference(value: string) {
  return value.trim().toUpperCase().replace(/[^A-Z0-9]/g, "");
}

export function reconcileEvents(events: LedgerEvent[]): ReconciliationResult {
  const seen = new Set<string>();
  const unique: LedgerEvent[] = [];
  const exceptions: ReconciliationException[] = [];

  for (const event of events) {
    const id = event.eventId.trim();
    if (!id || seen.has(id)) {
      exceptions.push({
        id: "duplicate-" + (id || "missing"),
        type: "duplicate",
        severity: "high",
        reference: event.externalRef || event.operationId || "UNKNOWN",
        eventIds: id ? [id] : [],
        message: "Evento duplicado o sin identificador único.",
      });
      continue;
    }
    seen.add(id);
    unique.push(event);
  }

  const groups = new Map<string, LedgerEvent[]>();
  for (const event of unique) {
    const reference = normalizeReference(event.externalRef || event.operationId);
    if (!reference) {
      exceptions.push({
        id: "unmatched-" + event.eventId,
        type: "unmatched",
        severity: "medium",
        reference: "NO_REFERENCE",
        eventIds: [event.eventId],
        message: "El evento no tiene referencia de correlación.",
      });
      continue;
    }
    const group = groups.get(reference) || [];
    group.push(event);
    groups.set(reference, group);
  }

  const matchedPairs: ReconciliationResult["matchedPairs"] = [];
  for (const [reference, group] of groups) {
    if (group.length === 1) {
      const event = group[0];
      const type = event.status === "pending" ? "pending" : event.status === "failed" ? "failed" : "unmatched";
      exceptions.push({
        id: type + "-" + event.eventId,
        type,
        severity: type === "failed" ? "high" : "medium",
        reference,
        eventIds: [event.eventId],
        message: type === "pending" ? "Operación pendiente de liquidación." : type === "failed" ? "La fuente reportó una operación fallida." : "No se encontró un evento contraparte.",
      });
      continue;
    }

    if (group.length > 2) {
      exceptions.push({
        id: "ambiguous-" + reference,
        type: "ambiguous",
        severity: "high",
        reference,
        eventIds: group.map((event) => event.eventId),
        message: "Más de dos eventos comparten la referencia; requiere revisión humana.",
      });
      continue;
    }

    const [left, right] = group;
    if (left.status === "failed" || right.status === "failed") {
      exceptions.push({ id: "failed-" + reference, type: "failed", severity: "high", reference, eventIds: group.map((event) => event.eventId), message: "Al menos una fuente marcó la operación como fallida." });
    } else if (left.status === "pending" || right.status === "pending") {
      exceptions.push({ id: "pending-" + reference, type: "pending", severity: "medium", reference, eventIds: group.map((event) => event.eventId), message: "La operación todavía no está liquidada en todas las fuentes." });
    } else if (left.currency !== right.currency) {
      exceptions.push({ id: "currency-" + reference, type: "currency_mismatch", severity: "high", reference, eventIds: group.map((event) => event.eventId), message: "La moneda no coincide entre las fuentes." });
    } else if (Math.abs(left.amount - right.amount) > 0.000001) {
      exceptions.push({ id: "amount-" + reference, type: "amount_mismatch", severity: "high", reference, eventIds: group.map((event) => event.eventId), message: "El importe difiere entre las fuentes." });
    } else if (left.direction === right.direction || left.source === right.source) {
      exceptions.push({ id: "direction-" + reference, type: "direction_mismatch", severity: "medium", reference, eventIds: group.map((event) => event.eventId), message: "No se identificó una contraparte consistente entre fuentes." });
    } else {
      matchedPairs.push({ reference, eventIds: group.map((event) => event.eventId), amount: left.amount, currency: left.currency });
    }
  }

  const matchRate = unique.length === 0 ? 0 : Math.round((matchedPairs.length * 2 / unique.length) * 10000) / 100;
  return { totalEvents: events.length, uniqueEvents: unique.length, matchedPairs, exceptions, matchRate };
}
