-- edukula website: contact messages and school pilot waitlist
create table if not exists public.enquiries (
  id          bigint generated always as identity primary key,
  created_at  timestamptz not null default now(),
  kind        text not null default 'contact' check (kind in ('contact','school_waitlist')),
  who         text not null check (char_length(who) <= 60),
  name        text not null check (char_length(name) between 1 and 120),
  reach       text not null check (char_length(reach) between 3 and 200),
  message     text check (char_length(message) <= 4000),
  page        text check (char_length(page) <= 120),
  user_agent  text check (char_length(user_agent) <= 200),
  handled     boolean not null default false,
  handled_note text
);
comment on table public.enquiries is 'Website contact form and school waitlist. Inserted anonymously from edukula site; read only in the dashboard.';
alter table public.enquiries enable row level security;
-- Visitors (anon key) may add a row and nothing else. Nobody can read with the publishable key.
drop policy if exists "website can insert" on public.enquiries;
create policy "website can insert" on public.enquiries for insert to anon with check (true);
revoke all on public.enquiries from anon, authenticated;
grant insert (kind, who, name, reach, message, page, user_agent) on public.enquiries to anon;
create index if not exists enquiries_created_at_idx on public.enquiries (created_at desc);
create index if not exists enquiries_kind_idx on public.enquiries (kind, handled);
