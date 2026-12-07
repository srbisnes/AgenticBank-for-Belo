-- BELO TRUSTOPS private event store
-- Apply only after provisioning a dedicated Supabase project.
create extension if not exists pgcrypto;

create table if not exists public.financial_events (
  event_id text primary key,
  source text not null check (char_length(source) between 1 and 64),
  operation_id text,
  external_ref text,
  rail text not null check (char_length(rail) between 1 and 32),
  direction text not null check (direction in ('debit','credit')),
  amount numeric(20,8) not null check (amount > 0),
  currency text not null check (currency ~ '^[A-Z]{3,8}$'),
  status text not null default 'settled' check (status in ('settled','pending','failed')),
  occurred_at timestamptz not null,
  raw_hash text not null check (raw_hash ~ '^[a-f0-9]{64}$'),
  metadata jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now()
);

create index if not exists financial_events_occurred_at_idx
  on public.financial_events (occurred_at desc);
create index if not exists financial_events_external_ref_idx
  on public.financial_events (external_ref);
create index if not exists financial_events_operation_id_idx
  on public.financial_events (operation_id);
create index if not exists financial_events_status_idx
  on public.financial_events (status);

create table if not exists public.evidence_records (
  id uuid primary key default gen_random_uuid(),
  event_id text not null references public.financial_events(event_id) on delete restrict,
  schema_version text not null,
  algorithm text not null check (algorithm = 'SHA-256'),
  fingerprint text not null check (fingerprint ~ '^[a-f0-9]{64}$'),
  anchor_status text not null default 'local' check (anchor_status in ('local','pending','anchored','failed')),
  hedera_topic_id text,
  consensus_timestamp text,
  consensus_sequence text,
  created_at timestamptz not null default now()
);
create index if not exists evidence_records_event_id_idx on public.evidence_records(event_id);

alter table public.financial_events enable row level security;
alter table public.evidence_records enable row level security;
revoke all on public.financial_events from anon, authenticated, public;
revoke all on public.evidence_records from anon, authenticated, public;
grant select, insert on public.financial_events to service_role;
grant select, insert on public.evidence_records to service_role;

comment on table public.financial_events is 'Private operational event store. No public Data API access.';
comment on table public.evidence_records is 'Private cryptographic evidence metadata. Never store PII or raw documents here.';
