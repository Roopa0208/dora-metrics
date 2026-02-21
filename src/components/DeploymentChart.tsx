import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";

interface DeploymentChartProps {
  data: Array<{ date: string; frequency: number; leadTime: number }>;
}

const CustomTooltip = ({ active, payload, label }: any) => {
  if (!active || !payload) return null;
  return (
    <div className="gradient-card border border-border rounded-lg p-3 shadow-xl">
      <p className="text-xs text-muted-foreground font-mono mb-1">{label}</p>
      {payload.map((entry: any, i: number) => (
        <p key={i} className="text-sm font-mono" style={{ color: entry.color }}>
          {entry.name}: {entry.value?.toFixed(1)}
        </p>
      ))}
    </div>
  );
};

const DeploymentChart = ({ data }: DeploymentChartProps) => {
  return (
    <div className="gradient-card rounded-lg border border-border p-5 animate-slide-up">
      <h3 className="text-sm font-medium text-muted-foreground uppercase tracking-wider mb-4">
        Deployment Frequency & Lead Time
      </h3>
      <div className="h-64">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={data} margin={{ top: 5, right: 10, left: -10, bottom: 0 }}>
            <defs>
              <linearGradient id="gradientFreq" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="hsl(185, 72%, 48%)" stopOpacity={0.3} />
                <stop offset="95%" stopColor="hsl(185, 72%, 48%)" stopOpacity={0} />
              </linearGradient>
              <linearGradient id="gradientLead" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="hsl(152, 60%, 48%)" stopOpacity={0.3} />
                <stop offset="95%" stopColor="hsl(152, 60%, 48%)" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="hsl(220, 14%, 18%)" />
            <XAxis 
              dataKey="date" 
              tick={{ fontSize: 11, fill: "hsl(215, 12%, 52%)", fontFamily: "JetBrains Mono" }}
              stroke="hsl(220, 14%, 18%)"
            />
            <YAxis 
              tick={{ fontSize: 11, fill: "hsl(215, 12%, 52%)", fontFamily: "JetBrains Mono" }}
              stroke="hsl(220, 14%, 18%)"
            />
            <Tooltip content={<CustomTooltip />} />
            <Area
              type="monotone"
              dataKey="frequency"
              name="Deploys/day"
              stroke="hsl(185, 72%, 48%)"
              strokeWidth={2}
              fill="url(#gradientFreq)"
            />
            <Area
              type="monotone"
              dataKey="leadTime"
              name="Lead Time (min)"
              stroke="hsl(152, 60%, 48%)"
              strokeWidth={2}
              fill="url(#gradientLead)"
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default DeploymentChart;
