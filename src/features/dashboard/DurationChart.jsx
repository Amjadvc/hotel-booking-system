import styled from 'styled-components';
import Heading from '../../ui/Heading';
import { Sector } from 'recharts';
import {
  Cell,
  Legend,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
} from 'recharts';
import { useDarkMode } from '../../context/DarkModeContext';

const startDataLight = [
  {
    duration: '1 night',
    value: 0,
    color: '#ef4444',
  },
  {
    duration: '2 nights',
    value: 0,
    color: '#f97316',
  },
  {
    duration: '3 nights',
    value: 0,
    color: '#eab308',
  },
  {
    duration: '4-5 nights',
    value: 0,
    color: '#84cc16',
  },
  {
    duration: '6-7 nights',
    value: 0,
    color: '#22c55e',
  },
  {
    duration: '8-14 nights',
    value: 0,
    color: '#14b8a6',
  },
  {
    duration: '15-21 nights',
    value: 0,
    color: '#3b82f6',
  },
  {
    duration: '21+ nights',
    value: 0,
    color: '#a855f7',
  },
];

const startDataDark = [
  {
    duration: '1 night',
    value: 0,
    color: '#b91c1c',
  },
  {
    duration: '2 nights',
    value: 0,
    color: '#c2410c',
  },
  {
    duration: '3 nights',
    value: 0,
    color: '#a16207',
  },
  {
    duration: '4-5 nights',
    value: 0,
    color: '#4d7c0f',
  },
  {
    duration: '6-7 nights',
    value: 0,
    color: '#15803d',
  },
  {
    duration: '8-14 nights',
    value: 0,
    color: '#0f766e',
  },
  {
    duration: '15-21 nights',
    value: 0,
    color: '#1d4ed8',
  },
  {
    duration: '21+ nights',
    value: 0,
    color: '#7e22ce',
  },
];

const ChartBox = styled.div`
  /* Box */
  background-color: var(--color-grey-0);
  border: 1px solid var(--color-grey-100);
  border-radius: var(--border-radius-md);
  width: 50%;
  padding: 2.4rem 3.2rem;
  display: flex;
  flex-direction: column;

  @media (max-width: 768px) {
    align-items: center;
  }

  @media (max-width: 1400px) {
    width: 100%;
  }

  & > *:first-child {
    margin-bottom: 1.6rem;
  }

  & .recharts-pie-label-text {
    font-weight: 600;
  }

  .recharts-legend-wrapper {
    position: absolute;

    right: unset !important;
    left: unset !important;
    bottom: 0px !important;
    width: 100% !important;
  }
`;

const CustomLegendWraber = styled.div`
  display: flex;
  flex-direction: row;
  justify-content: center;
  align-items: center;
  flex-wrap: wrap;
  gap: 12px;

  & > div {
    display: flex;
    align-items: center;
    gap: 6px;
    font-size: 14px;
  }

  @media (max-width: 768px) {
  }
`;

function prepareData(startData, stays) {
  // console.log(stays);
  function incArrayValue(arr, field) {
    return arr.map((obj) =>
      obj.duration === field ? { ...obj, value: obj.value + 1 } : obj,
    );
  }

  const data = stays
    .reduce((arr, cur) => {
      const num = cur.numNights;
      if (num === 1) return incArrayValue(arr, '1 night');
      if (num === 2) return incArrayValue(arr, '2 nights');
      if (num === 3) return incArrayValue(arr, '3 nights');
      if ([4, 5].includes(num)) return incArrayValue(arr, '4-5 nights');
      if ([6, 7].includes(num)) return incArrayValue(arr, '6-7 nights');
      if (num >= 8 && num <= 14) return incArrayValue(arr, '8-14 nights');
      if (num >= 15 && num <= 21) return incArrayValue(arr, '15-21 nights');
      if (num >= 21) return incArrayValue(arr, '21+ nights');
      return arr;
    }, startData)
    .filter((obj) => obj.value > 0);

  return data;
}

function CustomTooltip({ active, payload, isDarkMode }) {
  if (active && payload && payload.length) {
    const { duration, value, color } = payload[0].payload;

    const borderColor = isDarkMode ? '#e5e7eb' : '#4b5563';
    return (
      <div
        style={{
          backgroundColor: color,
          color: '#fff',
          padding: '10px 18px',
          borderRadius: '8px',
          fontWeight: 600,
          fontSize: '15px',
          border: `1px solid ${borderColor}`,
          transition: 'all 0.2s ease',
        }}
      >
        <p style={{ marginBottom: '4px' }}>{duration}</p>
        <p style={{ opacity: 0.9 }}>{value} stays</p>
      </div>
    );
  }
  return null;
}

function DurationChart({ confirmedStays }) {
  const { isDarkMode } = useDarkMode();
  const startDate = isDarkMode ? startDataDark : startDataLight;
  const data = prepareData(startDate, confirmedStays);

  function CustomLegend({ payload, isDarkMode }) {
    return (
      <CustomLegendWraber>
        {payload.map((entry, index) => (
          <div
            key={`item-${index}`}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
              fontSize: '14px',
            }}
          >
            <div
              style={{
                width: '12px',
                height: '12px',
                borderRadius: '50%',
                backgroundColor: entry.color,
                display: 'inline-block',
              }}
            />
            <span>{entry.value}</span>
            <span
              style={{
                fontWeight: '600',
                color: isDarkMode
                  ? 'var(--color-grey-300)'
                  : 'var(--color-grey-600)',
              }}
            >
              {entry.payload.value}
            </span>
          </div>
        ))}
      </CustomLegendWraber>
    );
  }

  function renderActiveShape(props) {
    const { cx, cy, innerRadius, outerRadius, startAngle, endAngle, fill } =
      props;

    return (
      <Sector
        cx={cx}
        cy={cy}
        innerRadius={innerRadius}
        outerRadius={outerRadius + 6}
        startAngle={startAngle}
        endAngle={endAngle}
        fill={fill}
      />
    );
  }

  return (
    <ChartBox>
      <Heading as="h2">Stay duration summary</Heading>
      <ResponsiveContainer width="100%" height={320}>
        <PieChart style={{}} responsive>
          <Pie
            data={data}
            nameKey="duration"
            dataKey="value"
            cx="50%"
            cy="50%"
            innerRadius={70}
            outerRadius={95}
            paddingAngle={3}
            activeShape={renderActiveShape}
          >
            {data.map((entry) => (
              <Cell
                fill={entry.color}
                stroke={entry.color}
                key={entry.duration}
              />
            ))}
          </Pie>
          <Tooltip content={<CustomTooltip isDarkMode={isDarkMode} />} />

          <Legend content={<CustomLegend isDarkMode={isDarkMode} />} />
        </PieChart>
      </ResponsiveContainer>
    </ChartBox>
  );
}

export default DurationChart;
