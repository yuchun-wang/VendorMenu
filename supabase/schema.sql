-- 在 Supabase 後台 → SQL Editor 貼上並執行一次即可。
create table if not exists public.kv (
  key        text primary key,
  value      text not null,
  updated_at timestamptz not null default now()
);

alter table public.kv enable row level security;

-- 所有人（客人）都可以「讀」
drop policy if exists "anyone can read" on public.kv;
create policy "anyone can read" on public.kv
  for select to anon, authenticated using (true);

-- 只有登入的老闆可以「寫」
drop policy if exists "owner can insert" on public.kv;
create policy "owner can insert" on public.kv
  for insert to authenticated with check (true);

drop policy if exists "owner can update" on public.kv;
create policy "owner can update" on public.kv
  for update to authenticated using (true) with check (true);

drop policy if exists "owner can delete" on public.kv;
create policy "owner can delete" on public.kv
  for delete to authenticated using (true);
