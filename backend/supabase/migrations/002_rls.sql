-- Row Level Security: public reads catalogue, clients see only their own rows,
-- super_admin manages everything. Service-role key must NEVER reach the frontend.
create or replace function is_admin() returns boolean language sql stable as
$$ select exists(select 1 from profiles where id=auth.uid() and role='super_admin') $$;
alter table profiles enable row level security;
alter table brands enable row level security;
alter table pages enable row level security;
alter table services enable row level security;
alter table products enable row level security;
alter table pricing_plans enable row level security;
alter table portfolio enable row level security;
alter table orders enable row level security;
alter table projects enable row level security;
alter table payments enable row level security;
alter table tickets enable row level security;
alter table leads enable row level security;
alter table jobs enable row level security;
alter table notifications enable row level security;
alter table settings enable row level security;
alter table activity_logs enable row level security;
-- public catalogue read
create policy pub_read on brands for select using(active or is_admin());
create policy pub_read on pages for select using(true);
create policy pub_read on services for select using(active or is_admin());
create policy pub_read on products for select using(active or is_admin());
create policy pub_read on pricing_plans for select using(true);
create policy pub_read on portfolio for select using(true);
create policy pub_read on jobs for select using(active or is_admin());
-- public form inserts (tickets/leads), no public read-back
create policy pub_insert on tickets for insert with check(true);
create policy pub_insert on leads for insert with check(true);
-- own-row access
create policy own_profile on profiles for select using(id=auth.uid() or is_admin());
create policy own_orders on orders for select using(client_id=auth.uid() or is_admin());
create policy own_projects on projects for select using(client_id=auth.uid() or is_admin());
create policy own_notifications on notifications for select using(profile_id=auth.uid() or is_admin());
-- admin full management
create policy admin_all on brands for all using(is_admin());
create policy admin_all on pages for all using(is_admin());
create policy admin_all on services for all using(is_admin());
create policy admin_all on products for all using(is_admin());
create policy admin_all on pricing_plans for all using(is_admin());
create policy admin_all on portfolio for all using(is_admin());
create policy admin_all on orders for all using(is_admin());
create policy admin_all on projects for all using(is_admin());
create policy admin_all on payments for all using(is_admin());
create policy admin_all on tickets for all using(is_admin());
create policy admin_all on leads for all using(is_admin());
create policy admin_all on jobs for all using(is_admin());
create policy admin_all on settings for all using(is_admin());
create policy admin_all on activity_logs for all using(is_admin());
create policy admin_all on profiles for all using(is_admin());
