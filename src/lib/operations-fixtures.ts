import type { LedgerEvent } from "./reconciliation";

export const demoEvents: LedgerEvent[] = [
  { eventId:"EVT-1001",source:"belo",operationId:"OP-1001",externalRef:"TRX-7001",rail:"USDC",direction:"credit",amount:1250,currency:"USD",status:"settled",occurredAt:"2026-12-07T09:10:00Z",synthetic:true },
  { eventId:"EVT-1002",source:"partner-bank",operationId:"OP-1001",externalRef:"trx 7001",rail:"ACH",direction:"debit",amount:1250,currency:"USD",status:"settled",occurredAt:"2026-12-07T09:10:04Z",synthetic:true },
  { eventId:"EVT-1003",source:"belo",operationId:"OP-1002",externalRef:"PIX-8802",rail:"PIX",direction:"credit",amount:840,currency:"BRL",status:"settled",occurredAt:"2026-12-07T09:12:00Z",synthetic:true },
  { eventId:"EVT-1004",source:"settlement-partner",operationId:"OP-1002",externalRef:"PIX-8802",rail:"PIX",direction:"debit",amount:840,currency:"BRL",status:"settled",occurredAt:"2026-12-07T09:12:02Z",synthetic:true },
  { eventId:"EVT-1005",source:"belo",operationId:"OP-1003",externalRef:"WIRE-9911",rail:"WIRE",direction:"credit",amount:2750,currency:"USD",status:"settled",occurredAt:"2026-12-07T09:14:00Z",synthetic:true },
  { eventId:"EVT-1006",source:"belo",operationId:"OP-1004",externalRef:"FX-5520",rail:"FX",direction:"debit",amount:500,currency:"USD",status:"settled",occurredAt:"2026-12-07T09:15:00Z",synthetic:true },
  { eventId:"EVT-1007",source:"fx-partner",operationId:"OP-1004",externalRef:"FX-5520",rail:"FX",direction:"credit",amount:498,currency:"USD",status:"settled",occurredAt:"2026-12-07T09:15:03Z",synthetic:true },
  { eventId:"EVT-1008",source:"belo",operationId:"OP-1005",externalRef:"CARD-1098",rail:"CARD",direction:"debit",amount:82.5,currency:"USD",status:"pending",occurredAt:"2026-12-07T09:17:00Z",synthetic:true },
  { eventId:"EVT-1009",source:"card-processor",operationId:"OP-1005",externalRef:"CARD-1098",rail:"CARD",direction:"credit",amount:82.5,currency:"USD",status:"settled",occurredAt:"2026-12-07T09:17:01Z",synthetic:true },
  { eventId:"EVT-1010",source:"belo",operationId:"OP-1006",externalRef:"PAYOUT-2201",rail:"PIX",direction:"debit",amount:310,currency:"BRL",status:"settled",occurredAt:"2026-12-07T09:19:00Z",synthetic:true },
  { eventId:"EVT-1011",source:"payout-partner",operationId:"OP-1006",externalRef:"PAYOUT-2201",rail:"PIX",direction:"credit",amount:310,currency:"ARS",status:"settled",occurredAt:"2026-12-07T09:19:05Z",synthetic:true },
  { eventId:"EVT-1012",source:"belo",operationId:"OP-1007",externalRef:"REFUND-7002",rail:"CARD",direction:"credit",amount:42,currency:"USD",status:"failed",occurredAt:"2026-12-07T09:22:00Z",synthetic:true },
  { eventId:"EVT-1012",source:"belo-retry",operationId:"OP-1007",externalRef:"REFUND-7002",rail:"CARD",direction:"credit",amount:42,currency:"USD",status:"failed",occurredAt:"2026-12-07T09:22:01Z",synthetic:true },
];
