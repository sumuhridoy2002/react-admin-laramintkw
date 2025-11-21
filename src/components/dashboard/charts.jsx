import React from "react";
import Card from "@mui/material/Card";
import Grid from "@mui/material/Unstable_Grid2"; // Grid version 2
import CardContent from "@mui/material/CardContent";
import Typography from "@mui/material/Typography";
import {
  Area,
  Tooltip,
  YAxis,
  XAxis,
  CartesianGrid,
  AreaChart,
  ResponsiveContainer,
} from "recharts";

import { useSelector } from "react-redux";
import { Box } from "@mui/material";

const ChartsComponents = () => {
  const selectedCurrency = useSelector(
    (state) => state.multipleCurrency.selectedCurrency
  );

  const salesLast30Days = useSelector((state) => state.summary.salesLast30Days);

  const cancelledLast30Days = useSelector(
    (state) => state.summary.cancelledLast30Days
  );

  const returnedLast30Days = useSelector(
    (state) => state.summary.returnedLast30Days
  );

  const runningOrderLast30Days = useSelector(
    (state) => state.summary.runningOrderLast30Days
  );
  const orderLast30Days = useSelector((state) => state.summary.orderLast30Days);

  const convertToMultipleCurrency = (price) => {
    return (price * selectedCurrency?.currency).toFixed(2);
  };

  return (
    <Grid container spacing={2} sx={{ marginTop: 3 }}>
      <Grid md={12} lg={6}>
        <Card>
          <CardContent>
            <Box sx={{ paddingBottom: 2 }}>
              <Typography variant="p">Sales Last 30 Days</Typography>
            </Box>
            <ResponsiveContainer className="mt-4" width="100%" height={200}>
              <AreaChart
                width={500}
                height={200}
                data={salesLast30Days.map((item) => ({
                  ...item,
                  totalAmount: convertToMultipleCurrency(item.totalAmount),
                }))}
                margin={{ top: 10, right: 30, left: 0, bottom: 0 }}
              >
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="_id" />
                <YAxis />
                <Tooltip
                  formatter={(value) =>
                    `${value} ${selectedCurrency?.currencyCode?.toUpperCase()}`
                  }
                />
                <Area
                  type="monotone"
                  dataKey="totalAmount"
                  stroke="#CB0C9F"
                  fill="#CB0C9F"
                />
              </AreaChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </Grid>

      <Grid md={12} lg={6}>
        <Card>
          <CardContent>
            <Box sx={{ paddingBottom: 2 }}>
              <Typography variant="p">Running Order Last 30 Days</Typography>
            </Box>
            <ResponsiveContainer className="mt-4" width="100%" height={200}>
              <AreaChart
                width={500}
                height={200}
                data={runningOrderLast30Days.map((item) => ({
                  ...item,
                  totalAmount: convertToMultipleCurrency(item.totalAmount),
                }))}
                margin={{ top: 10, right: 30, left: 0, bottom: 0 }}
              >
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="_id" />
                <YAxis />
                <Tooltip
                  formatter={(value) =>
                    `${value} ${selectedCurrency?.currencyCode?.toUpperCase()}`
                  }
                />
                <Area
                  type="monotone"
                  dataKey="totalAmount"
                  stroke="#CB0C9F"
                  fill="#CB0C9F"
                />
              </AreaChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </Grid>

      <Grid md={12} lg={6}>
        <Card>
          <CardContent>
            <Box sx={{ paddingBottom: 2 }}>
              <Typography variant="p">Cancelled Last 30 Days</Typography>
            </Box>
            <ResponsiveContainer className="mt-4" width="100%" height={200}>
              <AreaChart
                width={500}
                height={200}
                data={cancelledLast30Days.map((item) => ({
                  ...item,
                  totalAmount: convertToMultipleCurrency(item.totalAmount),
                }))}
                margin={{ top: 10, right: 30, left: 0, bottom: 0 }}
              >
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="_id" />
                <YAxis />
                <Tooltip
                  formatter={(value) =>
                    `${value} ${selectedCurrency?.currencyCode?.toUpperCase()}`
                  }
                />
                <Area
                  type="monotone"
                  dataKey="totalAmount"
                  stroke="#CB0C9F"
                  fill="#CB0C9F"
                />
              </AreaChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </Grid>

      <Grid md={12} lg={6}>
        <Card>
          <CardContent>
            <Box sx={{ paddingBottom: 2 }}>
              <Typography variant="p">Returned Last 30 Days</Typography>
            </Box>
            <ResponsiveContainer className="mt-4" width="100%" height={200}>
              <AreaChart
                width={500}
                height={200}
                data={returnedLast30Days.map((item) => ({
                  ...item,
                  totalAmount: convertToMultipleCurrency(item.totalAmount),
                }))}
                margin={{ top: 10, right: 30, left: 0, bottom: 0 }}
              >
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="_id" />
                <YAxis />
                <Tooltip
                  formatter={(value) =>
                    `${value} ${selectedCurrency?.currencyCode?.toUpperCase()}`
                  }
                />
                <Area
                  type="monotone"
                  dataKey="totalAmount"
                  stroke="#CB0C9F"
                  fill="#CB0C9F"
                />
              </AreaChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </Grid>

      <Grid md={12} lg={6}>
        <Card>
          <CardContent>
            <Box sx={{ paddingBottom: 2 }}>
              <Typography variant="p">Order Last 30 Days</Typography>
            </Box>
            <ResponsiveContainer className="mt-4" width="100%" height={200}>
              <AreaChart
                width={500}
                height={200}
                data={orderLast30Days.map((item) => ({
                  ...item,
                  totalAmount: convertToMultipleCurrency(item.totalAmount),
                }))}
                margin={{ top: 10, right: 30, left: 0, bottom: 0 }}
              >
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="_id" />
                <YAxis />
                <Tooltip
                  formatter={(value) =>
                    `${value} ${selectedCurrency?.currencyCode?.toUpperCase()}`
                  }
                />
                <Area
                  type="monotone"
                  dataKey="totalAmount"
                  stroke="#CB0C9F"
                  fill="#CB0C9F"
                />
              </AreaChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </Grid>
    </Grid>
  );
};

export default ChartsComponents;
