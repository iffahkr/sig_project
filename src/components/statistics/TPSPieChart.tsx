import { useMemo } from "react";
import { PieChart, Pie, Cell, ResponsiveContainer, Legend, Tooltip } from "recharts";

interface TPSPieChartProps {
  adaTPS: number;
  tidakAdaTPS: number;
}

const COLORS = ["hsl(142, 71%, 45%)", "hsl(0, 84%, 60%)"];

export function TPSPieChart({ adaTPS, tidakAdaTPS }: TPSPieChartProps) {
  const data = useMemo(() => [
    { name: "Ada TPS", value: adaTPS },
    { name: "Tidak Ada TPS", value: tidakAdaTPS },
  ], [adaTPS, tidakAdaTPS]);

  const total = adaTPS + tidakAdaTPS;

  return (
    <div className="bg-card rounded-xl border border-border p-4 shadow-card">
      <h3 className="font-semibold text-foreground mb-4">Distribusi Ketersediaan TPS</h3>
      
      <div className="h-[250px]">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={data}
              cx="50%"
              cy="50%"
              innerRadius={60}
              outerRadius={90}
              paddingAngle={5}
              dataKey="value"
              label={({ name, percent }) => `${(percent * 100).toFixed(1)}%`}
              labelLine={false}
            >
              {data.map((_, index) => (
                <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
              ))}
            </Pie>
            <Tooltip
              formatter={(value: number) => [
                `${value.toLocaleString("id-ID")} desa (${((value / total) * 100).toFixed(1)}%)`,
                ""
              ]}
              contentStyle={{
                backgroundColor: "hsl(var(--card))",
                border: "1px solid hsl(var(--border))",
                borderRadius: "8px",
              }}
            />
            <Legend
              verticalAlign="bottom"
              height={36}
              formatter={(value) => (
                <span className="text-sm text-foreground">{value}</span>
              )}
            />
          </PieChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
