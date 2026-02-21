import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";

interface FailureRateChartProps {
  data: Array<{ date: string; failureRate: number; mttr: number }>;
}

const CustomTooltip = ({ active, payload, label }: any) => {
  if (!active || !payload) return null;
  return (
    <div className="gradient-card border border-border rounded-lg p-3 shadow-xl">
      <p className="text-xs text-muted-foreground font-mono mb-1">{label}</p>
      {payload.map((entry: any, i: number) => (
        <p key={i} className="text-sm font-mono" style={{ color: entry.color }}>
          {entry.name}: {entry.value?.toFixed(1)}{entry.name.includes("Rate") ? "%" : " min"}
        </p>
      ))}
    </div>
  );
};

const FailureRateChart = ({ data }: FailureRateChartProps) => {
  return (
    <div className="gradient-card rounded-lg border border-border p-5 animate-slide-up">
      <h3 className="text-sm font-medium text-muted-foreground uppercase tracking-wider mb-4">
        Change Failure Rate & MTTR
      </h3>
      <div className="h-64">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data} margin={{ top: 5, right: 10, left: -10, bottom: 0 }}>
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
            <Bar dataKey="failureRate" name="Failure Rate" fill="hsl(4, 80%, 62%)" radius={[4, 4, 0, 0]} opacity={0.8} />
            <Bar dataKey="mttr" name="MTTR" fill="hsl(38, 92%, 56%)" radius={[4, 4, 0, 0]} opacity={0.8} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default FailureRateChart;
