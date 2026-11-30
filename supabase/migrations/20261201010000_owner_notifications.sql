-- Owners can choose whether to get emails about new quote requests and reviews.
alter table public.businesses add column notify_owner boolean not null default true;
grant update (notify_owner) on public.businesses to authenticated;
