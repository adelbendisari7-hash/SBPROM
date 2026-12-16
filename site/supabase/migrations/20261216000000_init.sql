-- SB Prom : demandes de contact et disponibilités des logements.
-- Accès uniquement côté serveur (clé service_role) : RLS activé, aucune politique publique.

create table if not exists public.leads (
  id bigint generated always as identity primary key,
  created_at timestamptz not null default now(),
  kind text not null check (kind in ('contact', 'booking', 'notify3d')),
  name text not null check (char_length(name) between 2 and 120),
  phone text not null check (char_length(phone) between 6 and 30),
  project text,
  typology text,
  message text check (message is null or char_length(message) <= 2000),
  booking_type text,
  booking_date date,
  booking_slot text,
  lang text,
  page text,
  utm_source text,
  utm_medium text,
  utm_campaign text,
  status text not null default 'new' check (status in ('new', 'contacted', 'visit', 'won', 'lost')),
  notes text
);

create index if not exists leads_created_at_idx on public.leads (created_at desc);

create table if not exists public.units (
  id text primary key,
  project text not null,
  building text not null,
  floor integer not null,
  number text not null,
  type text not null check (type in ('F2', 'F3', 'F4', 'F5', 'Local')),
  area numeric(7, 2) not null check (area > 0),
  sea_view boolean not null default false,
  status text not null default 'available' check (status in ('available', 'reserved', 'sold')),
  price bigint check (price is null or price > 0),
  mesh_id text,
  updated_at timestamptz not null default now()
);

create index if not exists units_project_idx on public.units (project, building, floor, number);

alter table public.leads enable row level security;
alter table public.units enable row level security;
-- Pas de politique : seule la clé service_role (serveur Next.js) lit et écrit.
