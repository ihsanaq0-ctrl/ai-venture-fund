-- migrations/0002_fund.sql
create table if not exists campaign_settings (
  id integer primary key,
  goal_amount numeric(12, 2) not null default 15000,
  urgency_note text not null default '',
  admin_pin_hash text,
  updated_at timestamptz not null default now()
);

insert into campaign_settings (id, goal_amount, urgency_note)
values (
  1,
  15000,
  'Urgent Seed Round Open — Backing GPU compute, cloud inference clusters, and 6 months of full-time runway to scale GhostForge AI & Agentic OS.'
)
on conflict (id) do nothing;

create table if not exists payment_rails (
  id integer primary key,
  bank_holder text not null default '',
  bank_name text not null default '',
  routing text not null default '',
  account text not null default '',
  iban text not null default '',
  btc text not null default '',
  eth text not null default '',
  sol text not null default '',
  usdt text not null default '',
  usdt_trc20 text not null default '',
  binance text not null default '',
  bitget text not null default '',
  okx text not null default '',
  bybit text not null default '',
  updated_at timestamptz not null default now()
);

insert into payment_rails (id)
values (1)
on conflict (id) do nothing;

create table if not exists donations (
  id text primary key,
  donor_name text not null,
  amount numeric(12, 2) not null,
  method text not null,
  asset text,
  tx_ref text not null default '',
  note text not null default '',
  status text not null default 'pending',
  created_at timestamptz not null default now()
);

create index if not exists donations_created_at_idx on donations (created_at desc);
create index if not exists donations_status_idx on donations (status);
