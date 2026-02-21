import { AlertTriangle, CheckCircle2, Clock, XCircle } from "lucide-react";

interface Incident {
  id: string;
  title: string;
  severity: string;
  status: string;
  started_at: string;
  recovery_time_minutes: number | null;
}

interface IncidentListProps {
  incidents: Incident[];
}

const severityIcon: Record<string, React.ReactNode> = {
  critical: <XCircle className="h-4 w-4 text-failure" />,
  high: <AlertTriangle className="h-4 w-4 text-warning" />,
  medium: <Clock className="h-4 w-4 text-primary" />,
  low: <CheckCircle2 className="h-4 w-4 text-success" />,
};

const statusBadge: Record<string, string> = {
  open: "bg-failure/15 text-failure",
  resolved: "bg-success/15 text-success",
};

const IncidentList = ({ incidents }: IncidentListProps) => {
  return (
    <div className="gradient-card rounded-lg border border-border p-5 animate-slide-up">
      <h3 className="text-sm font-medium text-muted-foreground uppercase tracking-wider mb-4">
        Recent Incidents
      </h3>
      <div className="space-y-3 max-h-72 overflow-y-auto pr-1">
        {incidents.map((incident) => (
          <div
            key={incident.id}
            className="flex items-center gap-3 p-3 rounded-md bg-background/50 border border-border/50 hover:border-border transition-colors"
          >
            {severityIcon[incident.severity] || severityIcon.medium}
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium truncate">{incident.title}</p>
              <p className="text-xs text-muted-foreground font-mono">
                {new Date(incident.started_at).toLocaleDateString("en-US", { month: "short", day: "numeric" })}
                {incident.recovery_time_minutes && ` · ${incident.recovery_time_minutes.toFixed(0)}min recovery`}
              </p>
            </div>
            <span className={`text-xs font-mono px-2 py-0.5 rounded-full shrink-0 ${statusBadge[incident.status] || ""}`}>
              {incident.status}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default IncidentList;
