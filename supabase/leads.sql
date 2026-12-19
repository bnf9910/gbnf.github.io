-- Contact form messages. Run once in the Supabase SQL editor.
--
-- Row level security is on with no policies, so the table cannot be read or
-- written with the public (anon) key. The website writes to it from the server
-- with the service role key, which is set only in Vercel's environment.

create table if not exists public.leads (
  id          uuid primary key default gen_random_uuid(),
  created_at  timestamptz not null default now(),
  name        text not null,
  company     text not null default '',
  email       text not null,
  phone       text not null default '',
  topic       text not null default '',
  message     text not null,
  locale      text not null default 'en'
);

alter table public.leads enable row level security;

create index if not exists leads_created_at_idx on public.leads (created_at desc);
