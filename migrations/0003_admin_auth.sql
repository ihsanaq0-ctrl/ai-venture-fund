-- migrations/0003_admin_auth.sql
alter table campaign_settings
  add column if not exists admin_username text not null default 'ihsan_admin';

update campaign_settings
set
  admin_username = 'ihsan_admin',
  admin_pin_hash = '04cd4877d828f6f5fc8078d088c272aa52933ce0ce5a91cdf4039f7098862359',
  updated_at = now()
where id = 1
  and (admin_pin_hash is null or admin_pin_hash = '');
