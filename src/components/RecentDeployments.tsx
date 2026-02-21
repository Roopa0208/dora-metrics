import { Activity, GitBranch } from "lucide-react";

interface Deployment {
  id: string;
  service_name: string;
  status: string;
  commit_sha: string | null;
  deployed_at: string;
  lead_time_minutes: number | null;
}

interface RecentDeploymentsProps {
  deployments: Deployment[];
}

const RecentDeployments = ({ deployments }: RecentDeploymentsProps) => {
  return (
    <div className="gradient-card rounded-lg border border-border p-5 animate-slide-up">
      <h3 className="text-sm font-medium text-muted-foreground uppercase tracking-wider mb-4">
        Recent Deployments
      </h3>
      <div className="space-y-2 max-h-72 overflow-y-auto pr-1">
        {deployments.map((d) => (
          <div
            key={d.id}
            className="flex items-center gap-3 p-3 rounded-md bg-background/50 border border-border/50 hover:border-border transition-colors"
          >
            <Activity className={`h-4 w-4 shrink-0 ${d.status === "success" ? "text-success" : "text-failure"}`} />
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium truncate">{d.service_name}</p>
              <div className="flex items-center gap-2 text-xs text-muted-foreground font-mono">
                {d.commit_sha && (
                  <span className="flex items-center gap-1">
                    <GitBranch className="h-3 w-3" />
                    {d.commit_sha}
                  </span>
                )}
                <span>
                  {new Date(d.deployed_at).toLocaleDateString("en-US", { month: "short", day: "numeric", hour: "2-digit", minute: "2-digit" })}
                </span>
              </div>
            </div>
            {d.lead_time_minutes && (
              <span className="text-xs font-mono text-muted-foreground shrink-0">
                {d.lead_time_minutes.toFixed(0)}m
              </span>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default RecentDeployments;
