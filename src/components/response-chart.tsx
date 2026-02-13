"use client"

import Bar from "recharts/lib/cartesian/Bar"
import BarChart from "recharts/lib/chart/BarChart"
import CartesianGrid from "recharts/lib/cartesian/CartesianGrid"
import Tooltip from "recharts/lib/component/Tooltip"
import XAxis from "recharts/lib/cartesian/XAxis"
import YAxis from "recharts/lib/cartesian/YAxis"
import {
  ChartContainer,
  ChartTooltipContent,
} from "@/components/ui/chart"

interface ResponseChartProps {
  data: { [key: string]: number } | undefined;
}

export default function ResponseChart({ data }: ResponseChartProps) {
  if (!data) return null;

  const chartData = Object.entries(data).map(([name, value]) => ({ name, value }));

  const chartConfig = {
    value: {
      label: "Respuestas",
      color: "hsl(var(--primary))",
    },
  }

  return (
    <ChartContainer config={chartConfig} className="min-h-[200px] w-full">
      <BarChart accessibilityLayer data={chartData} layout="vertical" margin={{ left: 120 }}>
        <CartesianGrid vertical={false} />
        <YAxis
          dataKey="name"
          type="category"
          tickLine={false}
          axisLine={false}
          tickMargin={10}
          width={220}
        />
        <XAxis dataKey="value" type="number" hide />
        <Tooltip cursor={false} content={<ChartTooltipContent />} />
        <Bar dataKey="value" fill="var(--color-value)" radius={4} />
      </BarChart>
    </ChartContainer>
  )
}
