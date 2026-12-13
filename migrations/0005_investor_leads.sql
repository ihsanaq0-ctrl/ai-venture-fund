-- migrations/0005_investor_leads.sql
create table if not exists investor_leads (
  id text primary key,
  name text not null,
  email text not null,
  organization text not null default '',
  social_url text not null default '',
  track text not null,
  ticket_size text not null default '',
  message text not null default '',
  status text not null default 'new',
  created_at timestamptz not null default now()
);

create index if not exists investor_leads_created_at_idx on investor_leads (created_at desc);
create index if not exists investor_leads_status_idx on investor_leads (status);
