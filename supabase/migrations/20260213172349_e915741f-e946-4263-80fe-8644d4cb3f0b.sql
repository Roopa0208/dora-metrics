
-- Teams table
CREATE TABLE public.teams (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  name TEXT NOT NULL,
  slug TEXT NOT NULL UNIQUE,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

ALTER TABLE public.teams ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Teams are viewable by authenticated users"
  ON public.teams FOR SELECT
  TO authenticated
  USING (true);

-- Deployments table for tracking deployment events
CREATE TABLE public.deployments (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  team_id UUID NOT NULL REFERENCES public.teams(id) ON DELETE CASCADE,
  service_name TEXT NOT NULL,
  environment TEXT NOT NULL DEFAULT 'production',
  status TEXT NOT NULL DEFAULT 'success',
  commit_sha TEXT,
  lead_time_minutes NUMERIC,
  deployed_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

ALTER TABLE public.deployments ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Deployments are viewable by authenticated users"
  ON public.deployments FOR SELECT
  TO authenticated
  USING (true);

CREATE POLICY "Authenticated users can insert deployments"
  ON public.deployments FOR INSERT
  TO authenticated
  WITH CHECK (true);

-- Incidents table for tracking failures and recovery
CREATE TABLE public.incidents (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  team_id UUID NOT NULL REFERENCES public.teams(id) ON DELETE CASCADE,
  deployment_id UUID REFERENCES public.deployments(id),
  severity TEXT NOT NULL DEFAULT 'medium',
  title TEXT NOT NULL,
  status TEXT NOT NULL DEFAULT 'open',
  started_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  resolved_at TIMESTAMP WITH TIME ZONE,
  recovery_time_minutes NUMERIC,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

ALTER TABLE public.incidents ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Incidents are viewable by authenticated users"
  ON public.incidents FOR SELECT
  TO authenticated
  USING (true);

CREATE POLICY "Authenticated users can insert incidents"
  ON public.incidents FOR INSERT
  TO authenticated
  WITH CHECK (true);

CREATE POLICY "Authenticated users can update incidents"
  ON public.incidents FOR UPDATE
  TO authenticated
  USING (true);

-- DORA metrics snapshots (pre-computed daily)
CREATE TABLE public.dora_metrics (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  team_id UUID NOT NULL REFERENCES public.teams(id) ON DELETE CASCADE,
  date DATE NOT NULL,
  deployment_frequency NUMERIC NOT NULL DEFAULT 0,
  lead_time_for_changes NUMERIC NOT NULL DEFAULT 0,
  change_failure_rate NUMERIC NOT NULL DEFAULT 0,
  mean_time_to_recovery NUMERIC NOT NULL DEFAULT 0,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  UNIQUE(team_id, date)
);

ALTER TABLE public.dora_metrics ENABLE ROW LEVEL SECURITY;

CREATE POLICY "DORA metrics are viewable by authenticated users"
  ON public.dora_metrics FOR SELECT
  TO authenticated
  USING (true);

CREATE POLICY "Authenticated users can insert DORA metrics"
  ON public.dora_metrics FOR INSERT
  TO authenticated
  WITH CHECK (true);

-- Seed a demo team
INSERT INTO public.teams (name, slug) VALUES ('Platform Team', 'platform-team');
