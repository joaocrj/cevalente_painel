import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'
import type { DailyPoint } from '../../types/analytics'
import { formatDay, formatNumber } from '../../utils/dates'

export default function ChartCanvas({
  data,
  series,
}: {
  data: DailyPoint[]
  series: { views: boolean; visitors: boolean }
}) {
  return (
    <div
      className="chart-canvas"
      role="img"
      aria-label="Gráfico de visualizações e visitantes por dia. Use o botão de tabela para acessar os valores."
    >
      <ResponsiveContainer width="100%" height="100%" minWidth={0}>
        <BarChart
          data={data}
          accessibilityLayer
          margin={{ top: 18, right: 12, left: -22, bottom: 5 }}
          barGap={4}
        >
          <CartesianGrid vertical={false} stroke="#e9edf3" strokeDasharray="3 4" />
          <XAxis
            dataKey="date"
            tickFormatter={formatDay}
            axisLine={false}
            tickLine={false}
            tick={{ fill: '#65758b', fontSize: 11 }}
            minTickGap={24}
            dy={8}
          />
          <YAxis
            allowDecimals={false}
            axisLine={false}
            tickLine={false}
            tick={{ fill: '#65758b', fontSize: 11 }}
            tickFormatter={(value) => formatNumber(Number(value))}
          />
          <Tooltip
            labelFormatter={(value) => formatDay(String(value))}
            cursor={{ fill: '#f3f6fb' }}
            formatter={(value) => formatNumber(Number(value))}
            contentStyle={{ border: '1px solid #dbe3ef', borderRadius: 10, fontSize: 12 }}
          />
          <Bar
            dataKey="views"
            name="Visualizações"
            fill="#4879e7"
            radius={[4, 4, 0, 0]}
            maxBarSize={40}
            hide={!series.views}
            isAnimationActive={false}
          />
          <Bar
            dataKey="visitors"
            name="Visitantes únicos"
            fill="#1b3b70"
            radius={[4, 4, 0, 0]}
            maxBarSize={40}
            hide={!series.visitors}
            isAnimationActive={false}
          />
        </BarChart>
      </ResponsiveContainer>
    </div>
  )
}
