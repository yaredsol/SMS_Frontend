import React, { PureComponent } from "react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
} from "recharts";

const Barchart = ({ ...props }) => {
  const { detail, xAxisName, x2AxisName, yAxisName, color1, color2 } = props;
  return (
    <BarChart
      width={730}
      height={200}
      data={detail}
      margin={{
        top: 5,
        right: 8,
        left: 8,
        bottom: 5,
      }}
    >
      <CartesianGrid strokeDasharray="3 3" />
      <XAxis dataKey={xAxisName} />
      <YAxis dataKey={yAxisName} />
      <Tooltip />
      <Legend />
      <Bar dataKey={xAxisName} fill={color1} />
      {x2AxisName != null && <Bar dataKey={yAxisName} fill={color1} /> }
      {color2 != null && <Bar dataKey={x2AxisName} fill={color2} />}
    </BarChart>
  );
};

export default Barchart;
