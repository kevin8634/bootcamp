-- 企业 AI 需求登记（第一期公开课现场；2026-12-06 新增）
create table if not exists public.needs (
  id          bigserial primary key,
  company     text not null check (char_length(company) between 1 and 80),
  contact     text not null check (char_length(contact) between 1 and 40),
  phone       text not null check (char_length(phone) between 5 and 30),
  industry    text check (char_length(industry) <= 40),
  size        text check (char_length(size) <= 20),
  scenes      text[],
  pain        text check (char_length(pain) <= 500),
  diagnose    boolean default false,
  talent      text[],
  session     text,
  created_at  timestamptz not null default now()
);
alter table public.needs enable row level security;
drop policy if exists "anon can submit need" on public.needs;
create policy "anon can submit need" on public.needs for insert to anon with check (true);
-- 不开放 select：联系方式只在控制台 / service role 可见。大屏只显示登记数（走 needs_count 函数）
create or replace function public.needs_count(s text) returns bigint language sql security definer set search_path = public as
$$ select count(*) from public.needs where session = s $$;
grant execute on function public.needs_count(text) to anon;
