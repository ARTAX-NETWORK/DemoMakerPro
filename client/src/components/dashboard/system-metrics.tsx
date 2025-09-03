import { motion } from "framer-motion";
import { DivineCard } from "@/components/ui/divine-card";
import { useSystemMetrics } from "@/hooks/use-system-metrics";
import { Cpu, Zap, MemoryStick, Thermometer } from "lucide-react";

export default function SystemMetrics() {
  const { data: metrics, isLoading } = useSystemMetrics();

  if (isLoading) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        {[...Array(4)].map((_, i) => (
          <DivineCard key={i} className="p-6 animate-pulse">
            <div className="h-20 bg-muted/20 rounded"></div>
          </DivineCard>
        ))}
      </div>
    );
  }

  const metricsData = [
    {
      title: "CPU QUANTIQUE",
      value: metrics?.cpu || 0,
      unit: "%",
      icon: Cpu,
      color: "primary",
      gradient: "from-primary to-accent"
    },
    {
      title: "GPU NEURAL",
      value: metrics?.gpu || 0,
      unit: "%",
      icon: Zap,
      color: "secondary",
      gradient: "from-secondary to-primary"
    },
    {
      title: "MÉMOIRE",
      value: metrics?.memory || 0,
      unit: "%",
      icon: MemoryStick,
      color: "accent",
      gradient: "from-accent to-secondary"
    },
    {
      title: "TEMPÉRATURE",
      value: metrics?.temperature || 0,
      unit: "°C",
      icon: Thermometer,
      color: metrics?.temperature && metrics.temperature > 75 ? "destructive" : "emerald-400",
      gradient: metrics?.temperature && metrics.temperature > 75 
        ? "from-destructive to-red-300" 
        : "from-emerald-400 to-green-300"
    }
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
      {metricsData.map((metric, index) => (
        <motion.div
          key={metric.title}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: index * 0.1, duration: 0.5 }}
        >
          <DivineCard className="p-6 military-status" data-testid={`metric-${metric.title.toLowerCase().replace(' ', '-')}`}>
            <div className="flex items-center justify-between mb-4">
              <h3 className={`text-lg font-semibold text-${metric.color}`}>
                {metric.title}
              </h3>
              <metric.icon className={`text-${metric.color} text-xl w-5 h-5`} />
            </div>
            <div className="text-3xl font-bold text-foreground mb-2" data-testid={`value-${metric.title.toLowerCase().replace(' ', '-')}`}>
              {metric.value.toFixed(1)}{metric.unit}
            </div>
            <div className="w-full bg-muted rounded-full h-2">
              <motion.div 
                className={`bg-gradient-to-r ${metric.gradient} h-2 rounded-full transition-all duration-500`}
                initial={{ width: 0 }}
                animate={{ width: `${metric.value}%` }}
                transition={{ duration: 0.5 }}
              ></motion.div>
            </div>
            <p className="text-sm text-muted-foreground mt-2">
              {metric.title === "CPU QUANTIQUE" && "Optimal Performance"}
              {metric.title === "GPU NEURAL" && "IA Locale Active"}
              {metric.title === "MÉMOIRE" && "Usage Normal"}
              {metric.title === "TEMPÉRATURE" && (metric.value > 75 ? "Attention" : "Normal")}
            </p>
          </DivineCard>
        </motion.div>
      ))}
    </div>
  );
}
