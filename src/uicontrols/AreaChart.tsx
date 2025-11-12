import * as React from 'react'
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from 'recharts'

interface AreachartProps {
  detail: { name: string; uv: number; pv: number; amt: number }[]
  kename: string
}

export const Areachart: React.FC<AreachartProps> = ({ detail, kename }) => {
  return (
    <AreaChart
      width={600}
      height={300}
      data={detail}
      margin={{ top: 10, right: 30, left: 0, bottom: 0 }}
    >
      <defs>
        <linearGradient id="colorUv" x1="0" y1="0" x2="0" y2="1">
          <stop offset="5%" stopColor="#0283c7" stopOpacity={0.8} />
          <stop offset="95%" stopColor="#0283c7" stopOpacity={0} />
        </linearGradient>
        <linearGradient id="colorPv" x1="0" y1="0" x2="0" y2="1">
          <stop offset="5%" stopColor="#FF0000" stopOpacity={0.8} />
          <stop offset="95%" stopColor="#FF0000" stopOpacity={0} />
        </linearGradient>
      </defs>
      <XAxis dataKey={kename} />
      <YAxis />
      <CartesianGrid strokeDasharray="3 3" />
      <Tooltip />
      <Area
        type="monotone"
        dataKey="uv"
        stroke="#8884d8"
        fillOpacity={1}
        fill="url(#colorUv)"
      />
      <Area
        type="monotone"
        dataKey="pv"
        stroke="#82ca9d"
        fillOpacity={1}
        fill="url(#colorPv)"
      />
    </AreaChart>
  )
}
