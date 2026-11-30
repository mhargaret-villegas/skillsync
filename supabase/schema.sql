create table if not exists public.learner_state (
  user_id uuid primary key references auth.users (id) on delete cascade,
  state jsonb not null default '{}'::jsonb check (jsonb_typeof(state) = 'object'),
  updated_at timestamptz not null default now()
);

alter table public.learner_state enable row level security;

revoke all on public.learner_state from anon, authenticated;
grant select, insert, update on public.learner_state to authenticated;

drop policy if exists "Learners can read their own state" on public.learner_state;
create policy "Learners can read their own state"
  on public.learner_state for select
  to authenticated
  using ((select auth.uid()) = user_id);

drop policy if exists "Learners can insert their own state" on public.learner_state;
create policy "Learners can insert their own state"
  on public.learner_state for insert
  to authenticated
  with check ((select auth.uid()) = user_id);

drop policy if exists "Learners can update their own state" on public.learner_state;
create policy "Learners can update their own state"
  on public.learner_state for update
  to authenticated
  using ((select auth.uid()) = user_id)
  with check ((select auth.uid()) = user_id);
