-- migrations/0004_crypto_bep20_raast.sql
alter table payment_rails
  add column if not exists usdt_bep20 text not null default '',
  add column if not exists raast text not null default '';

insert into payment_rails (id)
values (1)
on conflict (id) do nothing;
