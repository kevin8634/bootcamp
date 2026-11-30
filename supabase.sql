-- 深圳台商協會南山聯誼會AI訓練營 · 第一课现场投票（Supabase）
-- 与线上库一致（2026-11-30 王磊已建好）；新环境在 SQL Editor 里整段执行一次即可。

create table if not exists public.votes (
  id          bigserial primary key,
  direction   text not null check (direction in ('A','B','C','D','E')),
  answers     jsonb,                       -- 4 道自测题的选项，如 ["C","C","A","C"]
  session     text,                        -- 场次：正式场 lesson1；自测用 selftest-xxx
  created_at  timestamptz not null default now()
);
create index if not exists votes_session_direction_idx on public.votes (session, direction);

-- 行级安全：匿名用户只能投票（insert）和读（select），不能改、不能删
alter table public.votes enable row level security;

drop policy if exists "anon can vote" on public.votes;
create policy "anon can vote" on public.votes
  for insert to anon
  with check (direction in ('A','B','C','D','E'));

drop policy if exists "anyone can read votes" on public.votes;
create policy "anyone can read votes" on public.votes
  for select to anon, authenticated
  using (true);

-- 打开 Realtime 推送（大屏订阅 INSERT 事件，按 session 过滤）
alter publication supabase_realtime add table public.votes;

-- 课前清空测试数据（控制台 / service role 执行；anon 无权删除）
-- delete from public.votes where session like 'selftest-%' or session = 'dev';

-- 防刷说明：前端只做「每台手机每场一票」（localStorage）；
-- 需要更严格时，可加 device_id 列 + unique(session, device_id)，或改用 Edge Function 限流。
