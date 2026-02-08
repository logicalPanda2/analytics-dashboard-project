import { Bar, BarChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";

export default function CustomBarChart({ data }: CustomBarChartProps) {
    return (
        <ResponsiveContainer width="90%" height={200}>
            <BarChart data={data}>
                <XAxis 
                    dataKey="date" 
                    axisLine={{stroke: "#000000"}}
                    tickLine={false}
                    tick={{fill: "#000000"}}
                    padding={{left: 0, right: 0}}
                />
                <YAxis 
                    allowDecimals={false} 
                    axisLine={{stroke: "#000000"}}
                    tickLine={false}
                    tick={{fill: "#000000"}}
                    width={20}
                />
                <Bar 
                    dataKey="count" 
                    radius={[4, 4, 0, 0]} 
                    fill="#2d82e3"
                    activeBar={{fill: "#0f5eb8"}}
                />
                <Tooltip 
                    cursor={false}
                    contentStyle={{
                        border: "1px solid gray",
                        borderRadius: "4px",
                    }}
                />
            </BarChart>
        </ResponsiveContainer>
    );
}