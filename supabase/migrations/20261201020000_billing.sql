-- Billing fields. Only the server (service role) writes these, from verified Stripe webhooks.
alter table public.businesses
  add column stripe_customer_id text unique,
  add column stripe_subscription_id text unique,
  add column subscription_status text;

-- Stripe events we've already processed (so retries are harmless)
create table public.stripe_events (
  id text primary key,
  type text not null,
  processed_at timestamptz not null default now()
);
alter table public.stripe_events enable row level security;
revoke all on public.stripe_events from anon, authenticated;
