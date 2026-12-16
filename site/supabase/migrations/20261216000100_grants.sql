-- Droits explicites : seul le rôle serveur (service_role) accède aux tables.
-- Les nouveaux projets Supabase n'accordent plus ces droits automatiquement.

revoke all on table public.leads, public.units from anon, authenticated;

grant select, insert, update, delete on table public.leads to service_role;
grant select, insert, update, delete on table public.units to service_role;
grant usage, select on sequence public.leads_id_seq to service_role;
