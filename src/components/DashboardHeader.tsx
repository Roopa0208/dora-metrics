import { Activity } from "lucide-react";

const DashboardHeader = () => {
  return (
    <header className="border-b border-border px-6 py-4">
      <div className="flex items-center justify-between max-w-7xl mx-auto">
        <div className="flex items-center gap-3">
          <div className="h-8 w-8 rounded-lg gradient-primary flex items-center justify-center">
            <Activity className="h-4 w-4 text-primary-foreground" />
          </div>
          <div>
            <h1 className="text-lg font-semibold tracking-tight">DORA Metrics</h1>
            <p className="text-xs text-muted-foreground font-mono">Platform Team · Last 30 days</p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <div className="h-2 w-2 rounded-full bg-success animate-pulse-glow" />
          <span className="text-xs text-muted-foreground font-mono">Live</span>
        </div>
      </div>
    </header>
  );
};

export default DashboardHeader;
