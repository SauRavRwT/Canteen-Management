import {
  Bar,
  BarChart,
  LabelList,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { useReducedMotion } from "motion/react";
import { formatPrice } from "../../utils/format";

const MAX_BARS = 8;
const ROW_HEIGHT = 42;

const shorten = (name) => (name.length > 16 ? `${name.slice(0, 15)}…` : name);

const ChartTooltip = ({ active, payload }) => {
  if (!active || !payload?.length) return null;
  const { name, sold, sales, profit } = payload[0].payload;
  return (
    <div className="chart-tooltip">
      <strong>{name}</strong>
      <span>Profit {formatPrice(profit)}</span>
      <span>
        {sold} sold for {formatPrice(sales)}
      </span>
    </div>
  );
};

/** Profit per dish, best first. Dishes past the eighth are in the table below. */
const ProfitChart = ({ dishes }) => {
  const reducedMotion = useReducedMotion();
  const shown = dishes.slice(0, MAX_BARS);
  const names = new Map(shown.map((dish) => [dish.id, dish.name]));

  return (
    <>
      <ResponsiveContainer width="100%" height={shown.length * ROW_HEIGHT + 8}>
        <BarChart
          data={shown}
          layout="vertical"
          margin={{ top: 4, right: 76, bottom: 4, left: 0 }}
        >
          <XAxis type="number" hide />
          <YAxis
            type="category"
            dataKey="id"
            width={118}
            axisLine={false}
            tickLine={false}
            interval={0}
            tickFormatter={(id) => shorten(names.get(id) ?? "")}
            tick={{ fill: "var(--text)", fontSize: 14 }}
          />
          <Tooltip
            cursor={{ fill: "var(--fill)" }}
            content={<ChartTooltip />}
          />
          <Bar
            dataKey="profit"
            fill="var(--primary)"
            barSize={18}
            radius={[0, 4, 4, 0]}
            isAnimationActive={!reducedMotion}
            animationDuration={500}
          >
            <LabelList
              dataKey="profit"
              position="right"
              formatter={formatPrice}
              style={{ fill: "var(--text)", fontSize: 14, fontWeight: 600 }}
            />
          </Bar>
        </BarChart>
      </ResponsiveContainer>
      {dishes.length > MAX_BARS && (
        <p className="field-hint">
          Top {MAX_BARS} of {dishes.length} dishes. The table below has them
          all.
        </p>
      )}
    </>
  );
};

export default ProfitChart;
