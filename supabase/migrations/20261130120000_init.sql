-- DAYMAKER initial schema
-- Every table has row level security (RLS). Owners can only touch rows that belong to
-- their own business. The public (anon) can read published pages, and can only write
-- through the narrow security-definer functions at the bottom of this file.

create extension if not exists pgcrypto with schema extensions;

-- ---------------------------------------------------------------------------
-- Helpers
-- ---------------------------------------------------------------------------
create or replace function public.set_updated_at() returns trigger
language plpgsql as $$
begin
  new.updated_at = now();
  return new;
end $$;

-- ---------------------------------------------------------------------------
-- Businesses (one per owner account)
-- ---------------------------------------------------------------------------
create table public.businesses (
  id uuid primary key default gen_random_uuid(),
  owner_id uuid not null unique references auth.users (id) on delete cascade,
  slug text not null unique
    check (slug ~ '^[a-z0-9][a-z0-9-]{1,38}[a-z0-9]$')
    check (slug not in (
      'app', 'api', 'auth', 'login', 'logout', 'signup', 'admin', 'tools', 'r', 'p', 'legal',
      'privacy', 'terms', 'pricing', 'about', 'help', 'support', 'blog', 'settings', 'static',
      'daymaker', 'www', 'mail', 'dashboard', 'account', 'favicon-ico', 'robots-txt', 'sitemap-xml'
    )),
  name text not null check (char_length(name) between 2 and 80),
  services text check (char_length(services) <= 120),
  area text check (char_length(area) <= 80),
  phone text check (char_length(phone) <= 30),
  whatsapp text check (char_length(whatsapp) <= 30),
  instagram text check (char_length(instagram) <= 60),
  google_review_url text check (google_review_url is null or google_review_url ~ '^https://'),
  brand_color text not null default '#0E3B43' check (brand_color ~ '^#[0-9A-Fa-f]{6}$'),
  plan text not null default 'free' check (plan in ('free', 'pro')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create trigger businesses_updated_at before update on public.businesses
  for each row execute function public.set_updated_at();

-- Owners cannot upgrade themselves to Pro; only the service role (billing) may change `plan`.
create or replace function public.protect_plan() returns trigger
language plpgsql as $$
begin
  if new.plan is distinct from old.plan and coalesce(auth.role(), '') <> 'service_role' then
    raise exception 'plan can only be changed by billing';
  end if;
  return new;
end $$;

create trigger businesses_protect_plan before update on public.businesses
  for each row execute function public.protect_plan();

-- ---------------------------------------------------------------------------
-- Jobs (a before/after pair shown on the public page)
-- ---------------------------------------------------------------------------
create table public.jobs (
  id uuid primary key default gen_random_uuid(),
  business_id uuid not null references public.businesses (id) on delete cascade,
  title text not null check (char_length(title) between 2 and 80),
  caption text check (char_length(caption) <= 600),
  location text check (char_length(location) <= 60),
  before_path text not null,
  after_path text not null,
  consent_confirmed boolean not null check (consent_confirmed),
  created_at timestamptz not null default now(),
  -- photos must live inside the business's own storage folder
  check (before_path like business_id::text || '/%' and before_path not like '%..%'),
  check (after_path like business_id::text || '/%' and after_path not like '%..%')
);

create index jobs_business_created_idx on public.jobs (business_id, created_at desc);

-- ---------------------------------------------------------------------------
-- Reviews (submitted by customers through a one-time review link)
-- ---------------------------------------------------------------------------
create table public.reviews (
  id uuid primary key default gen_random_uuid(),
  business_id uuid not null references public.businesses (id) on delete cascade,
  job_id uuid references public.jobs (id) on delete set null,
  author_name text not null check (char_length(author_name) between 1 and 60),
  rating smallint not null check (rating between 1 and 5),
  body text not null check (char_length(body) between 2 and 800),
  hidden boolean not null default false,
  created_at timestamptz not null default now()
);

create index reviews_business_created_idx on public.reviews (business_id, created_at desc);

create table public.review_requests (
  token text primary key
    default translate(encode(extensions.gen_random_bytes(18), 'base64'), '+/=', '-_'),
  business_id uuid not null references public.businesses (id) on delete cascade,
  job_id uuid references public.jobs (id) on delete set null,
  customer_name text check (char_length(customer_name) <= 60),
  created_at timestamptz not null default now(),
  used_at timestamptz
);

-- ---------------------------------------------------------------------------
-- Quote requests (from the "Get a quote" form on the public page)
-- ---------------------------------------------------------------------------
create table public.quote_requests (
  id uuid primary key default gen_random_uuid(),
  business_id uuid not null references public.businesses (id) on delete cascade,
  name text not null check (char_length(name) between 1 and 80),
  contact text not null check (char_length(contact) between 3 and 120),
  message text check (char_length(message) <= 1000),
  seen boolean not null default false,
  created_at timestamptz not null default now()
);

create index quote_requests_business_created_idx on public.quote_requests (business_id, created_at desc);

-- ---------------------------------------------------------------------------
-- Page stats (daily counters)
-- ---------------------------------------------------------------------------
create table public.page_stats (
  business_id uuid not null references public.businesses (id) on delete cascade,
  day date not null default current_date,
  views integer not null default 0,
  quote_clicks integer not null default 0,
  badge_clicks integer not null default 0,
  primary key (business_id, day)
);

-- ---------------------------------------------------------------------------
-- Row level security
-- ---------------------------------------------------------------------------
alter table public.businesses enable row level security;
alter table public.jobs enable row level security;
alter table public.reviews enable row level security;
alter table public.review_requests enable row level security;
alter table public.quote_requests enable row level security;
alter table public.page_stats enable row level security;

-- Is the signed-in user the owner of this business?
create or replace function public.owns_business(bid uuid) returns boolean
language sql stable security definer set search_path = '' as $$
  select exists (
    select 1 from public.businesses b where b.id = bid and b.owner_id = (select auth.uid())
  );
$$;
revoke all on function public.owns_business(uuid) from public, anon;
grant execute on function public.owns_business(uuid) to authenticated;

-- Same check for a storage folder name (folder = business id as text)
create or replace function public.owns_business_folder(folder text) returns boolean
language sql stable security definer set search_path = '' as $$
  select exists (
    select 1 from public.businesses b where b.id::text = folder and b.owner_id = (select auth.uid())
  );
$$;
revoke all on function public.owns_business_folder(text) from public, anon;
grant execute on function public.owns_business_folder(text) to authenticated;

-- businesses
revoke all on public.businesses from anon, authenticated;
grant select (id, slug, name, services, area, phone, whatsapp, instagram, google_review_url,
              brand_color, plan, created_at)
  on public.businesses to anon;
grant select, insert, delete on public.businesses to authenticated;
grant update (slug, name, services, area, phone, whatsapp, instagram, google_review_url, brand_color)
  on public.businesses to authenticated;

create policy "public can read pages" on public.businesses
  for select to anon using (true);
create policy "owner reads own business" on public.businesses
  for select to authenticated using (owner_id = (select auth.uid()));
create policy "owner creates own business" on public.businesses
  for insert to authenticated with check (owner_id = (select auth.uid()) and plan = 'free');
create policy "owner updates own business" on public.businesses
  for update to authenticated using (owner_id = (select auth.uid()))
  with check (owner_id = (select auth.uid()));
create policy "owner deletes own business" on public.businesses
  for delete to authenticated using (owner_id = (select auth.uid()));

-- jobs
revoke all on public.jobs from anon, authenticated;
grant select on public.jobs to anon;
grant select, insert, update, delete on public.jobs to authenticated;
create policy "public can read jobs" on public.jobs for select to anon using (true);
create policy "owner reads jobs" on public.jobs for select to authenticated
  using (public.owns_business(business_id));
create policy "owner adds jobs" on public.jobs for insert to authenticated
  with check (public.owns_business(business_id));
create policy "owner edits jobs" on public.jobs for update to authenticated
  using (public.owns_business(business_id)) with check (public.owns_business(business_id));
create policy "owner deletes jobs" on public.jobs for delete to authenticated
  using (public.owns_business(business_id));

-- reviews (customers write only through submit_review)
revoke all on public.reviews from anon, authenticated;
grant select (id, business_id, job_id, author_name, rating, body, created_at) on public.reviews to anon;
grant select, update (hidden), delete on public.reviews to authenticated;
create policy "public reads visible reviews" on public.reviews for select to anon using (not hidden);
create policy "owner reads reviews" on public.reviews for select to authenticated
  using (public.owns_business(business_id));
create policy "owner hides reviews" on public.reviews for update to authenticated
  using (public.owns_business(business_id)) with check (public.owns_business(business_id));
create policy "owner deletes reviews" on public.reviews for delete to authenticated
  using (public.owns_business(business_id));

-- review requests (owner only)
revoke all on public.review_requests from anon, authenticated;
grant select, insert, delete on public.review_requests to authenticated;
create policy "owner reads review requests" on public.review_requests for select to authenticated
  using (public.owns_business(business_id));
create policy "owner creates review requests" on public.review_requests for insert to authenticated
  with check (public.owns_business(business_id) and used_at is null);
create policy "owner deletes review requests" on public.review_requests for delete to authenticated
  using (public.owns_business(business_id));

-- quote requests (owner only; public writes through submit_quote_request)
revoke all on public.quote_requests from anon, authenticated;
grant select, update (seen), delete on public.quote_requests to authenticated;
create policy "owner reads quote requests" on public.quote_requests for select to authenticated
  using (public.owns_business(business_id));
create policy "owner marks quote requests" on public.quote_requests for update to authenticated
  using (public.owns_business(business_id)) with check (public.owns_business(business_id));
create policy "owner deletes quote requests" on public.quote_requests for delete to authenticated
  using (public.owns_business(business_id));

-- page stats (owner reads; counted through track_page_event)
revoke all on public.page_stats from anon, authenticated;
grant select on public.page_stats to authenticated;
create policy "owner reads stats" on public.page_stats for select to authenticated
  using (public.owns_business(business_id));

-- ---------------------------------------------------------------------------
-- Public write functions (narrow, validated, security definer)
-- ---------------------------------------------------------------------------

-- Look up a review link (returns nothing for unknown tokens)
create or replace function public.get_review_request(p_token text)
returns table (business_name text, business_slug text, google_review_url text, brand_color text,
               job_title text, customer_name text, used boolean)
language sql stable security definer set search_path = '' as $$
  select b.name, b.slug, b.google_review_url, b.brand_color, j.title, rr.customer_name,
         rr.used_at is not null
  from public.review_requests rr
  join public.businesses b on b.id = rr.business_id
  left join public.jobs j on j.id = rr.job_id
  where rr.token = p_token
    and rr.created_at > now() - interval '90 days';
$$;

-- Submit a review once per link
create or replace function public.submit_review(p_token text, p_author text, p_rating int, p_body text)
returns void
language plpgsql security definer set search_path = '' as $$
declare
  rr public.review_requests%rowtype;
begin
  select * into rr from public.review_requests
    where token = p_token and created_at > now() - interval '90 days'
    for update;
  if not found then
    raise exception 'This review link is not valid' using errcode = 'P0002';
  end if;
  if rr.used_at is not null then
    raise exception 'This review link has already been used' using errcode = 'P0001';
  end if;
  insert into public.reviews (business_id, job_id, author_name, rating, body)
    values (rr.business_id, rr.job_id, trim(p_author), p_rating, trim(p_body));
  update public.review_requests set used_at = now() where token = p_token;
end $$;

-- Send a quote request to a business (with a simple flood guard per business)
create or replace function public.submit_quote_request(p_slug text, p_name text, p_contact text, p_message text)
returns void
language plpgsql security definer set search_path = '' as $$
declare
  bid uuid;
  recent int;
begin
  select id into bid from public.businesses where slug = p_slug;
  if bid is null then
    raise exception 'Business not found' using errcode = 'P0002';
  end if;
  select count(*) into recent from public.quote_requests
    where business_id = bid and created_at > now() - interval '10 minutes';
  if recent >= 20 then
    raise exception 'Too many requests, please try again later' using errcode = 'P0001';
  end if;
  insert into public.quote_requests (business_id, name, contact, message)
    values (bid, trim(p_name), trim(p_contact), nullif(trim(coalesce(p_message, '')), ''));
end $$;

-- Count a page view / quote click / badge click
create or replace function public.track_page_event(p_slug text, p_kind text)
returns void
language plpgsql security definer set search_path = '' as $$
declare
  bid uuid;
begin
  if p_kind not in ('view', 'quote', 'badge') then
    return;
  end if;
  select id into bid from public.businesses where slug = p_slug;
  if bid is null then
    return;
  end if;
  insert into public.page_stats as s (business_id, day, views, quote_clicks, badge_clicks)
    values (bid, current_date,
            (p_kind = 'view')::int, (p_kind = 'quote')::int, (p_kind = 'badge')::int)
  on conflict (business_id, day) do update set
    views = s.views + excluded.views,
    quote_clicks = s.quote_clicks + excluded.quote_clicks,
    badge_clicks = s.badge_clicks + excluded.badge_clicks;
end $$;

revoke all on function public.get_review_request(text) from public;
revoke all on function public.submit_review(text, text, int, text) from public;
revoke all on function public.submit_quote_request(text, text, text, text) from public;
revoke all on function public.track_page_event(text, text) from public;
grant execute on function public.get_review_request(text) to anon, authenticated;
grant execute on function public.submit_review(text, text, int, text) to anon, authenticated;
grant execute on function public.submit_quote_request(text, text, text, text) to anon, authenticated;
grant execute on function public.track_page_event(text, text) to anon, authenticated;

-- ---------------------------------------------------------------------------
-- Storage: public bucket for job photos; owners write only inside their own folder
-- ---------------------------------------------------------------------------
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('job-photos', 'job-photos', true, 8388608, array['image/jpeg', 'image/png', 'image/webp'])
on conflict (id) do nothing;

create policy "owner uploads job photos" on storage.objects for insert to authenticated
  with check (bucket_id = 'job-photos'
              and public.owns_business_folder((storage.foldername(name))[1]));
create policy "owner updates job photos" on storage.objects for update to authenticated
  using (bucket_id = 'job-photos' and public.owns_business_folder((storage.foldername(name))[1]));
create policy "owner deletes job photos" on storage.objects for delete to authenticated
  using (bucket_id = 'job-photos' and public.owns_business_folder((storage.foldername(name))[1]));
create policy "owner lists job photos" on storage.objects for select to authenticated
  using (bucket_id = 'job-photos' and public.owns_business_folder((storage.foldername(name))[1]));
