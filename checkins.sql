-- 开场签到（2026-12-14 新增）：姓名 + 手机号，用于会后发放自动剪辑工具序列号
-- 在 Supabase 控制台 → SQL Editor 整段运行一次即可
create table if not exists public.checkins (
  id          bigserial primary key,
  name        text not null check (char_length(name) between 1 and 40),
  phone       text not null check (phone ~ '^\+?[0-9]{8,15}$'),
  session     text not null default 'lesson1',
  created_at  timestamptz not null default now(),
  unique (session, phone)
);
alter table public.checkins enable row level security;
-- 不给 anon 任何直接读写权限：只能经下面两个函数

-- 签到：同一场同一手机号重复签到不重复入库，返回签到序号（第几位）
create or replace function public.checkin(p_name text, p_phone text, s text default 'lesson1')
returns bigint language plpgsql security definer set search_path = public as $$
declare n bigint;
begin
  insert into public.checkins(name, phone, session) values (trim(p_name), p_phone, s)
  on conflict (session, phone) do update set name = excluded.name;
  select count(*) into n from public.checkins c
    where c.session = s and c.id <= (select id from public.checkins where session = s and phone = p_phone);
  return n;
end $$;
grant execute on function public.checkin(text, text, text) to anon;

-- 导出：口令正确才返回全部记录（口令只存哈希）；时间输出 ISO 8601 北京时间，便于导入
drop function if exists public.checkins_export(text, text);
create or replace function public.checkins_export(pass text, s text default 'lesson1')
returns table(id bigint, name text, phone text, session text, created_at text)
language plpgsql security definer set search_path = public, extensions as $$
begin
  if encode(extensions.digest(pass, 'sha256'), 'hex') <> 'd1c76a601e1238d57fb6fb7799e56a65694d1c9f2ed73a4a607447b68795d810' then
    raise exception 'bad pass';
  end if;
  return query select c.id, c.name, c.phone, c.session,
    to_char(c.created_at at time zone 'Asia/Shanghai', 'YYYY-MM-DD"T"HH24:MI:SS"+08:00"')
    from public.checkins c where c.session = s order by c.id;
end $$;
grant execute on function public.checkins_export(text, text) to anon;

-- 大屏只读人数
create or replace function public.checkins_count(s text default 'lesson1') returns bigint
language sql security definer set search_path = public as $$ select count(*) from public.checkins where session = s $$;
grant execute on function public.checkins_count(text) to anon;

-- 签到大屏（2026-12-14 新增）：人数 + 最近 8 位（姓名脱敏，不含手机号）+ 每 10 分钟到场数
create or replace function public.checkins_board(s text default 'lesson1') returns json
language sql security definer set search_path = public as $$
  select json_build_object(
    'count', (select count(*) from public.checkins where session = s),
    'recent', coalesce((select json_agg(r) from (
        select left(name, 1) || repeat('*', least(greatest(char_length(name) - 1, 1), 3)) as n, to_char(created_at at time zone 'Asia/Shanghai', 'HH24:MI') as t
        from public.checkins where session = s order by id desc limit 8) r), '[]'::json),
    'buckets', coalesce((select json_agg(b order by b.m) from (
        select to_char(date_trunc('hour', created_at at time zone 'Asia/Shanghai')
                 + floor(extract(minute from created_at at time zone 'Asia/Shanghai') / 10) * interval '10 min', 'HH24:MI') as m,
               count(*) as c
        from public.checkins where session = s group by 1) b), '[]'::json)
  ) $$;
grant execute on function public.checkins_board(text) to anon;
