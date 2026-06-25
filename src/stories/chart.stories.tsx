import type { Meta, StoryObj } from "@storybook/react";
import {
  Bar,
  BarChart,
  CartesianGrid,
  Line,
  LineChart,
  Area,
  AreaChart,
  Pie,
  PieChart,
  RadialBar,
  RadialBarChart,
  XAxis,
  YAxis,
} from "recharts";
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  ChartLegend,
  ChartLegendContent,
  type ChartConfig,
} from "../components/chart";

const meta: Meta = {
  title: "Components/Chart",
  parameters: {
    layout: "centered",
  },
  tags: ["autodocs"],
};

export default meta;

type Story = StoryObj<typeof meta>;

const monthlyData = [
  { month: "January", sales: 186, visits: 80 },
  { month: "February", sales: 305, visits: 200 },
  { month: "March", sales: 237, visits: 120 },
  { month: "April", sales: 73, visits: 190 },
  { month: "May", sales: 209, visits: 130 },
  { month: "June", sales: 214, visits: 140 },
];

const barConfig = {
  sales: { label: "Sales", color: "#2563eb" },
  visits: { label: "Visits", color: "#60a5fa" },
} satisfies ChartConfig;

export const BarChartStory: Story = {
  name: "Bar Chart",
  render: () => (
    <div className="w-[600px] space-y-2">
      <p className="text-sm font-medium">Monthly Sales</p>
      <ChartContainer config={barConfig} className="h-[200px] w-full">
        <BarChart accessibilityLayer data={monthlyData}>
          <CartesianGrid vertical={false} />
          <XAxis
            dataKey="month"
            tickLine={false}
            tickMargin={10}
            axisLine={false}
          />
          <ChartTooltip content={<ChartTooltipContent />} />
          <ChartLegend content={<ChartLegendContent />} />
          <Bar dataKey="sales" fill="var(--color-sales)" radius={4} />
          <Bar dataKey="visits" fill="var(--color-visits)" radius={4} />
        </BarChart>
      </ChartContainer>
    </div>
  ),
};

export const LineChartStory: Story = {
  name: "Line Chart",
  render: () => (
    <div className="w-[600px] space-y-2">
      <p className="text-sm font-medium">Visit Trends</p>
      <ChartContainer config={barConfig} className="h-[200px] w-full">
        <LineChart accessibilityLayer data={monthlyData}>
          <CartesianGrid vertical={false} />
          <XAxis
            dataKey="month"
            tickLine={false}
            tickMargin={10}
            axisLine={false}
          />
          <YAxis tickLine={false} axisLine={false} tickMargin={8} />
          <ChartTooltip content={<ChartTooltipContent />} />
          <ChartLegend content={<ChartLegendContent />} />
          <Line
            type="monotone"
            dataKey="sales"
            stroke="var(--color-sales)"
            strokeWidth={2}
            dot={false}
          />
          <Line
            type="monotone"
            dataKey="visits"
            stroke="var(--color-visits)"
            strokeWidth={2}
            dot={false}
          />
        </LineChart>
      </ChartContainer>
    </div>
  ),
};

const areaConfig = {
  sales: { label: "Sales", color: "#2563eb" },
  visits: { label: "Visits", color: "#60a5fa" },
} satisfies ChartConfig;

export const AreaChartStory: Story = {
  name: "Area Chart",
  render: () => (
    <div className="w-[600px] space-y-2">
      <p className="text-sm font-medium">Sales vs Visits Comparison</p>
      <ChartContainer config={areaConfig} className="h-[200px] w-full">
        <AreaChart accessibilityLayer data={monthlyData}>
          <CartesianGrid vertical={false} />
          <XAxis
            dataKey="month"
            tickLine={false}
            tickMargin={10}
            axisLine={false}
          />
          <ChartTooltip content={<ChartTooltipContent />} />
          <ChartLegend content={<ChartLegendContent />} />
          <Area
            type="monotone"
            dataKey="sales"
            stroke="var(--color-sales)"
            fill="var(--color-sales)"
            fillOpacity={0.2}
            strokeWidth={2}
          />
          <Area
            type="monotone"
            dataKey="visits"
            stroke="var(--color-visits)"
            fill="var(--color-visits)"
            fillOpacity={0.2}
            strokeWidth={2}
          />
        </AreaChart>
      </ChartContainer>
    </div>
  ),
};

const pieData = [
  { name: "Mobile", value: 400, fill: "#2563eb" },
  { name: "Desktop", value: 300, fill: "#60a5fa" },
  { name: "Tablet", value: 200, fill: "#93c5fd" },
  { name: "Other", value: 100, fill: "#bfdbfe" },
];

const pieConfig = {
  mobile: { label: "Mobile", color: "#2563eb" },
  desktop: { label: "Desktop", color: "#60a5fa" },
  tablet: { label: "Tablet", color: "#93c5fd" },
  other: { label: "Other", color: "#bfdbfe" },
} satisfies ChartConfig;

export const PieChartStory: Story = {
  name: "Pie Chart",
  render: () => (
    <div className="w-[400px] space-y-2">
      <p className="text-sm font-medium">User Distribution by Device</p>
      <ChartContainer config={pieConfig} className="h-[250px] w-full">
        <PieChart>
          <ChartTooltip content={<ChartTooltipContent hideLabel />} />
          <Pie
            data={pieData}
            dataKey="value"
            nameKey="name"
            cx="50%"
            cy="50%"
            outerRadius={80}
            label={({ name, percent }) =>
              `${name} ${((percent ?? 0) * 100).toFixed(0)}%`
            }
          />
        </PieChart>
      </ChartContainer>
    </div>
  ),
};

const radialData = [
  { name: "Sales", value: 80, fill: "#2563eb" },
  { name: "Marketing", value: 65, fill: "#60a5fa" },
  { name: "Support", value: 90, fill: "#93c5fd" },
  { name: "Development", value: 75, fill: "#bfdbfe" },
];

const radialConfig = {
  sales: { label: "Sales", color: "#2563eb" },
  marketing: { label: "Marketing", color: "#60a5fa" },
  support: { label: "Support", color: "#93c5fd" },
  development: { label: "Development", color: "#bfdbfe" },
} satisfies ChartConfig;

export const RadialChartStory: Story = {
  name: "Radial Bar Chart",
  render: () => (
    <div className="w-[400px] space-y-2">
      <p className="text-sm font-medium">Team Performance (%)</p>
      <ChartContainer config={radialConfig} className="h-[250px] w-full">
        <RadialBarChart
          cx="50%"
          cy="50%"
          innerRadius="30%"
          outerRadius="90%"
          data={radialData}
        >
          <ChartTooltip content={<ChartTooltipContent hideLabel />} />
          <RadialBar dataKey="value" background />
        </RadialBarChart>
      </ChartContainer>
    </div>
  ),
};
