import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import DashboardHeader from "@/components/DashboardHeader";
import MetricCard from "@/components/MetricCard";
import DeploymentChart from "@/components/DeploymentChart";
import FailureRateChart from "@/components/FailureRateChart";
import IncidentList from "@/components/IncidentList";
import RecentDeployments from "@/components/RecentDeployments";

const Index = () => {
  const { data: metrics } = useQuery({
    queryKey: ["dora-metrics"],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("dora_metrics")
        .select("*")
        .order("date", { ascending: true });
      if (error) throw error;
      return data;
    },
  });

  const { data: deployments } = useQuery({
    queryKey: ["deployments"],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("deployments")
        .select("*")
        .order("deployed_at", { ascending: false })
        .limit(15);
      if (error) throw error;
      return data;
    },
  });

  const { data: incidents } = useQuery({
    queryKey: ["incidents"],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("incidents")
        .select("*")
        .order("started_at", { ascending: false })
        .limit(10);
      if (error) throw error;
      return data;
    },
  });

  // Compute summary metrics from latest data
  const latestMetrics = metrics?.slice(-7) || [];
  const avgFrequency = latestMetrics.length
    ? latestMetrics.reduce((s, m) => s + Number(m.deployment_frequency), 0) / latestMetrics.length
    : 0;
  const avgLeadTime = latestMetrics.length
    ? latestMetrics.reduce((s, m) => s + Number(m.lead_time_for_changes), 0) / latestMetrics.length
    : 0;
  const avgFailureRate = latestMetrics.length
    ? latestMetrics.reduce((s, m) => s + Number(m.change_failure_rate), 0) / latestMetrics.length
    : 0;
  const avgMTTR = latestMetrics.length
    ? latestMetrics.reduce((s, m) => s + Number(m.mean_time_to_recovery), 0) / latestMetrics.length
    : 0;

  const getRating = (metric: string, value: number) => {
    if (metric === "frequency") return value > 7 ? "Elite" : value > 4 ? "High" : value > 1 ? "Medium" : "Low";
    if (metric === "leadTime") return value < 60 ? "Elite" : value < 120 ? "High" : value < 180 ? "Medium" : "Low";
    if (metric === "failureRate") return value < 5 ? "Elite" : value < 10 ? "High" : value < 15 ? "Medium" : "Low";
    if (metric === "mttr") return value < 30 ? "Elite" : value < 60 ? "High" : value < 120 ? "Medium" : "Low";
    return "Medium";
  };

  const chartData = (metrics || []).map((m) => ({
    date: new Date(m.date).toLocaleDateString("en-US", { month: "short", day: "numeric" }),
    frequency: Number(m.deployment_frequency),
    leadTime: Number(m.lead_time_for_changes),
  }));

  const failureData = (metrics || []).map((m) => ({
    date: new Date(m.date).toLocaleDateString("en-US", { month: "short", day: "numeric" }),
    failureRate: Number(m.change_failure_rate),
    mttr: Number(m.mean_time_to_recovery),
  }));

  return (
    <div className="min-h-screen bg-background">
      <DashboardHeader />
      <main className="max-w-7xl mx-auto px-6 py-6 space-y-6">
        {/* DORA Metric Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <MetricCard
            title="Deploy Frequency"
            value={avgFrequency.toFixed(1)}
            unit="deploys/day"
            trend={12}
            rating={getRating("frequency", avgFrequency)}
            variant="primary"
            description="7-day average"
          />
          <MetricCard
            title="Lead Time"
            value={avgLeadTime.toFixed(0)}
            unit="minutes"
            trend={-8}
            rating={getRating("leadTime", avgLeadTime)}
            variant="success"
            description="Commit to deploy"
          />
          <MetricCard
            title="Change Failure Rate"
            value={avgFailureRate.toFixed(1)}
            unit="%"
            trend={3}
            rating={getRating("failureRate", avgFailureRate)}
            variant="failure"
            description="Failed deployments"
          />
          <MetricCard
            title="MTTR"
            value={avgMTTR.toFixed(0)}
            unit="minutes"
            trend={-15}
            rating={getRating("mttr", avgMTTR)}
            variant="warning"
            description="Mean time to recovery"
          />
        </div>

        {/* Charts */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          <DeploymentChart data={chartData} />
          <FailureRateChart data={failureData} />
        </div>

        {/* Lists */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          <RecentDeployments deployments={deployments || []} />
          <IncidentList incidents={incidents || []} />
        </div>
      </main>
    </div>
  );
};

export default Index;
