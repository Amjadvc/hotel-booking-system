import styled from 'styled-components';
import { format, isSameDay, subDays, eachDayOfInterval } from 'date-fns';
import Heading from '../../ui/Heading';
import { useDarkMode } from '../../context/DarkModeContext';
import DashboardBox from './DashboardBox';
import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { useEffect, useState } from 'react';

const StyledSalesChart = styled(DashboardBox)`
  grid-column: 1 / -1;

  /* Hack to change grid line colors */
  & .recharts-cartesian-grid-horizontal line,
  & .recharts-cartesian-grid-vertical line {
    stroke: var(--color-grey-300);
  }
`;

function SalesChart({ bookings, numDays }) {
  const { isDarkMode } = useDarkMode();

  const [isMobile, setIsMobile] = useState(window.innerWidth <= 768);

  // 🔁 Update when screen resizes
  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth <= 768);
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const allDates = eachDayOfInterval({
    start: subDays(new Date(), numDays - 1),
    end: new Date(),
  });

  const data = allDates.map((date) => {
    return {
      label: format(date, 'MMM dd'),

      totalSales: bookings
        .filter((booking) => isSameDay(date, new Date(booking.created_at)))
        .reduce((acc, cur) => (acc += cur.totalPrice), 0),

      extrasSales: bookings
        .filter((booking) => isSameDay(date, new Date(booking.created_at)))
        .reduce((acc, cur) => (acc += cur.extrasPrice), 0),
    };
  });

  const colors = isDarkMode
    ? {
        totalSales: { stroke: '#4f46e5', fill: '#4f46e5' },
        extrasSales: { stroke: '#22c55e', fill: '#22c55e' },
        text: '#e5e7eb',
        background: '#18212f',
      }
    : {
        totalSales: { stroke: '#4f46e5', fill: '#c7d2fe' },
        extrasSales: { stroke: '#16a34a', fill: '#dcfce7' },
        text: '#374151',
        background: '#fff',
      };

  return (
    <StyledSalesChart>
      <Heading as="h2">
        Sales from {format(allDates.at(0), 'MMM dd yyyy')} &mdash;{' '}
        {format(allDates.at(-1), 'MMM dd yyyy')}
      </Heading>

      <ResponsiveContainer height={300} width="100%">
        <AreaChart data={data}>
          <CartesianGrid strokeDasharray="4" />
          <XAxis
            dataKey="label"
            tick={{ fill: colors.text, fontSize: 12 }}
            tickLine={{ stroke: colors.text }}
          />
          {!isMobile && (
            <YAxis
              unit="$"
              tick={{ fill: colors.text, fontSize: 12 }}
              tickLine={{ stroke: colors.text }}
            />
          )}

          <Tooltip
            contentStyle={{
              backgroundColor: colors.background,
              borderRadius: `8px`,
              color: colors.text,
            }}
          />
          <Area
            type="monotone"
            dataKey={'totalSales'}
            stroke={colors.totalSales.stroke}
            fill={colors.totalSales.fill}
            name="Total sales"
            unit="$"
          />
          <Area
            type="monotone"
            dataKey={'extrasSales'}
            stroke={colors.extrasSales.stroke}
            fill={colors.extrasSales.fill}
            name="Extras sales"
            unit="$"
          />
        </AreaChart>
      </ResponsiveContainer>
    </StyledSalesChart>
  );
}

export default SalesChart;
