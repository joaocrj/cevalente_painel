import {
  Bar,
  BarChart,
  CartesianGrid,
  Rectangle,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
  type BarShapeProps,
} from 'recharts'
import type { DailyPoint } from '../../types/analytics'
import { formatDay, formatNumber } from '../../utils/dates'

function VisitorColumn({ x = 0, y = 0, width = 0, height = 0, fill }: Partial<BarShapeProps>) {
  const innerWidth = width * 0.62
  return (
    <Rectangle
      x={x + (width - innerWidth) / 2}
      y={y}
      width={innerWidth}
      height={height}
      fill={fill}
      radius={0}
    />
  )
}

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
          barCategoryGap="20%"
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
          {/* Eixos coincidentes mantêm as séries sobrepostas, com a mesma escala vertical. */}
          <XAxis xAxisId="visitors" dataKey="date" hide />
          <Tooltip
            labelFormatter={(value) => formatDay(String(value))}
            cursor={{ fill: '#f3f6fb' }}
            formatter={(value) => formatNumber(Number(value))}
            contentStyle={{ border: '1px solid #dbe3ef', borderRadius: 10, fontSize: 12 }}
          />
          <Bar
            dataKey="views"
            className="views-series"
            zIndex={300}
            name="Visualizações"
            fill="#557feb"
            radius={0}
            maxBarSize={56}
            hide={!series.views}
            isAnimationActive={false}
          />
          <Bar
            dataKey="visitors"
            className="visitors-series"
            zIndex={301}
            xAxisId="visitors"
            name="Visitantes únicos"
            fill="#163681"
            shape={<VisitorColumn />}
            maxBarSize={56}
            hide={!series.visitors}
            isAnimationActive={false}
          />
        </BarChart>
      </ResponsiveContainer>
    </div>
  )
}
