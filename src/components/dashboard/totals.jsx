import Card from "@mui/material/Card";
import Grid from "@mui/material/Unstable_Grid2"; // Grid version 2
import CardContent from "@mui/material/CardContent";
import Typography from "@mui/material/Typography";
import { useSelector } from "react-redux";
import PriceConverterByCountry from "../../utils/priceConverterByCountry/priceConverterByCountry";

const Totals = () => {
  const totalSalesCount = useSelector((state) => state.summary.totalSalesCount);
  const totalSalesAmount = useSelector(
    (state) => state.summary.totalSalesAmount
  );

  const totalCancelledCount = useSelector(
    (state) => state.summary.totalCancelledCount
  );
  const totalCancelledAmount = useSelector(
    (state) => state.summary.totalCancelledAmount
  );

  const totalReturnedOrderCount = useSelector(
    (state) => state.summary.totalReturnedCount
  );
  const totalReturnedOrderAmount = useSelector(
    (state) => state.summary.totalReturnedAmount
  );

  const totalRunningOrderCount = useSelector(
    (state) => state.summary.totalRunningOrderCount
  );
  const totalRunningOrderAmount = useSelector(
    (state) => state.summary.totalRunningOrderAmount
  );

  const totalOrderCount = useSelector((state) => state.summary.totalOrderCount);
  const totalOrderAmount = useSelector(
    (state) => state.summary.totalOrderAmount
  );

  const listUser = useSelector((state) => state.summary.listUser);
  const listAdmin = useSelector((state) => state.summary.listAdmin);

  return (
    <Grid container spacing={2}>
      <Grid xs={12} md={6} lg={4}>
        <Card sx={{ minWidth: 275, bgcolor: "primary.main" }}>
          <CardContent>
            <Typography variant="h4" color="#fff" gutterBottom>
              Sales
            </Typography>
            <Typography variant="p" component="div" color="#fff">
              Total Sales {totalSalesCount}
            </Typography>
            <Typography variant="p" component="div" color="#fff">
              Total Sales Amount:{" "}
              {<PriceConverterByCountry price={totalSalesAmount} />}
            </Typography>
          </CardContent>
        </Card>
      </Grid>

      <Grid xs={12} md={6} lg={4}>
        <Card sx={{ minWidth: 275, bgcolor: "warning.main" }}>
          <CardContent>
            <Typography variant="h4" color="#fff" gutterBottom>
              Running Order
            </Typography>
            <Typography variant="p" component="div" color="#fff">
              Total Running Order {totalRunningOrderCount}
            </Typography>
            <Typography variant="p" component="div" color="#fff">
              Total Running Order Amount:{" "}
              {<PriceConverterByCountry price={totalRunningOrderAmount} />}
            </Typography>
          </CardContent>
        </Card>
      </Grid>

      <Grid xs={12} md={6} lg={4}>
        <Card sx={{ minWidth: 275, bgcolor: "error.main" }}>
          <CardContent>
            <Typography variant="h4" color="#fff" gutterBottom>
              Cancelled
            </Typography>
            <Typography variant="p" component="div" color="#fff">
              Total Cancelled {totalCancelledCount}
            </Typography>
            <Typography variant="p" component="div" color="#fff">
              Total Cancelled Amount:{" "}
              {<PriceConverterByCountry price={totalCancelledAmount} />}
            </Typography>
          </CardContent>
        </Card>
      </Grid>

      <Grid xs={12} md={6} lg={4}>
        <Card sx={{ minWidth: 275, bgcolor: "secondary.main" }}>
          <CardContent>
            <Typography variant="h4" color="#fff" gutterBottom>
              Returned Order
            </Typography>
            <Typography variant="p" component="div" color="#fff">
              Total Returned Order {totalReturnedOrderCount}
            </Typography>
            <Typography variant="p" component="div" color="#fff">
              Total Returned Order Amount:{" "}
              {<PriceConverterByCountry price={totalReturnedOrderAmount} />}
            </Typography>
          </CardContent>
        </Card>
      </Grid>

      <Grid xs={12} md={6} lg={4}>
        <Card sx={{ minWidth: 275, bgcolor: "success.main" }}>
          <CardContent>
            <Typography variant="h4" color="#fff" gutterBottom>
              Order
            </Typography>
            <Typography variant="p" component="div" color="#fff">
              Total Order {totalOrderCount}
            </Typography>
            <Typography variant="p" component="div" color="#fff">
              Total Order Amount:{" "}
              {<PriceConverterByCountry price={totalOrderAmount} />}
            </Typography>
          </CardContent>
        </Card>
      </Grid>

      <Grid xs={12} md={6} lg={4}>
        <Card sx={{ minWidth: 275, minHeight: 142, bgcolor: "purple" }}>
          <CardContent>
            <Typography variant="h4" color="#fff" gutterBottom>
              Admin
            </Typography>
            <Typography variant="p" component="div" color="#fff">
              Total Admin {listAdmin}
            </Typography>
          </CardContent>
        </Card>
      </Grid>

      <Grid xs={12} md={6} lg={4}>
        <Card sx={{ minWidth: 275, minHeight: 142, bgcolor: "info.main" }}>
          <CardContent>
            <Typography variant="h4" color="#fff" gutterBottom>
              Customers
            </Typography>
            <Typography variant="p" component="div" color="#fff">
              Total Customers {listUser}
            </Typography>
          </CardContent>
        </Card>
      </Grid>
    </Grid>
  );
};

export default Totals;
