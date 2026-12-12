-- Anatomie 3D: Lernfortschritt. Im Supabase-Dashboard unter "SQL Editor" ausführen.

create table if not exists public.quiz_answers (
  id bigint generated always as identity primary key,
  user_id uuid not null default auth.uid() references auth.users (id) on delete cascade,
  structure_id text not null,
  kind text not null check (kind in ('locate', 'identify')),
  correct boolean not null,
  created_at timestamptz not null default now()
);

create index if not exists quiz_answers_user_idx on public.quiz_answers (user_id, structure_id);

-- Jede Person sieht und schreibt nur ihre eigenen Antworten.
alter table public.quiz_answers enable row level security;

create policy "Eigene Antworten lesen" on public.quiz_answers
  for select using (auth.uid() = user_id);

create policy "Eigene Antworten speichern" on public.quiz_answers
  for insert with check (auth.uid() = user_id);
