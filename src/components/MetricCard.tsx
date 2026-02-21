import { TrendingUp, TrendingDown, Minus } from "lucide-react";

type MetricVariant = "primary" | "success" | "warning" | "failure";

interface MetricCardProps {
  title: string;
  value: string;
  unit: string;
  trend: number;
  rating: string;
  variant: MetricVariant;
  description: string;
}

const variantStyles: Record<MetricVariant, string> = {
  primary: "border-primary/20 metric-glow-primary",
  success: "border-success/20 metric-glow-success",
  warning: "border-warning/20 metric-glow-warning",
  failure: "border-failure/20 metric-glow-failure",
};

const accentColors: Record<MetricVariant, string> = {
  primary: "text-primary",
  success: "text-success",
  warning: "text-warning",
  failure: "text-failure",
};

const ratingColors: Record<string, string> = {
  Elite: "bg-success/15 text-success",
  High: "bg-primary/15 text-primary",
  Medium: "bg-warning/15 text-warning",
  Low: "bg-failure/15 text-failure",
};

const MetricCard = ({ title, value, unit, trend, rating, variant, description }: MetricCardProps) => {
  const TrendIcon = trend > 0 ? TrendingUp : trend < 0 ? TrendingDown : Minus;
  const trendColor = variant === "failure" || variant === "warning"
    ? trend < 0 ? "text-success" : trend > 0 ? "text-failure" : "text-muted-foreground"
    : trend > 0 ? "text-success" : trend < 0 ? "text-failure" : "text-muted-foreground";

  return (
    <div className={`gradient-card rounded-lg border p-5 transition-all duration-300 hover:scale-[1.02] animate-slide-up ${variantStyles[variant]}`}>
      <div className="flex items-start justify-between mb-3">
        <p className="text-sm font-medium text-muted-foreground uppercase tracking-wider">{title}</p>
        <span className={`text-xs font-mono px-2 py-0.5 rounded-full ${ratingColors[rating] || "bg-muted text-muted-foreground"}`}>
          {rating}
        </span>
      </div>
      
      <div className="flex items-baseline gap-2 mb-2">
        <span className={`text-3xl font-bold font-mono animate-count-up ${accentColors[variant]}`}>
          {value}
        </span>
        <span className="text-sm text-muted-foreground">{unit}</span>
      </div>

      <div className="flex items-center justify-between">
        <p className="text-xs text-muted-foreground">{description}</p>
        <div className={`flex items-center gap-1 text-xs font-mono ${trendColor}`}>
          <TrendIcon className="h-3 w-3" />
          <span>{Math.abs(trend)}%</span>
        </div>
      </div>
    </div>
  );
};

export default MetricCard;
