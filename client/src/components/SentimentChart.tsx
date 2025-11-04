import { Card } from "@/components/ui/card";
import { PieChart, Pie, Cell, ResponsiveContainer, Legend, Tooltip } from "recharts";

interface SentimentChartProps {
  positive: number;
  neutral: number;
  negative: number;
}

const COLORS = {
  positive: "hsl(142 76% 36%)",
  neutral: "hsl(43 96% 56%)",
  negative: "hsl(0 84% 60%)",
};

export function SentimentChart({ positive, neutral, negative }: SentimentChartProps) {
  const total = positive + neutral + negative;
  
  const data = [
    { name: "Positive", value: positive, percentage: total > 0 ? Math.round((positive / total) * 100) : 0 },
    { name: "Neutral", value: neutral, percentage: total > 0 ? Math.round((neutral / total) * 100) : 0 },
    { name: "Negative", value: negative, percentage: total > 0 ? Math.round((negative / total) * 100) : 0 },
  ].filter(item => item.value > 0);

  if (total === 0) {
    return (
      <Card className="p-6">
        <h3 className="text-base font-semibold mb-4">Sentiment Distribution</h3>
        <div className="h-64 flex items-center justify-center text-muted-foreground">
          No sentiment data available
        </div>
      </Card>
    );
  }

  return (
    <Card className="p-6">
      <h3 className="text-base font-semibold mb-4">Sentiment Distribution</h3>
      <ResponsiveContainer width="100%" height={300}>
        <PieChart>
          <Pie
            data={data}
            cx="50%"
            cy="50%"
            labelLine={false}
            label={({ name, percentage }) => `${name}: ${percentage}%`}
            outerRadius={80}
            fill="#8884d8"
            dataKey="value"
          >
            {data.map((entry, index) => (
              <Cell 
                key={`cell-${index}`} 
                fill={COLORS[entry.name.toLowerCase() as keyof typeof COLORS]} 
              />
            ))}
          </Pie>
          <Tooltip formatter={(value: number) => `${value} comments`} />
          <Legend />
        </PieChart>
      </ResponsiveContainer>
    </Card>
  );
}
