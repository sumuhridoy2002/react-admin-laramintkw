import React, { useRef } from "react";
import Box from "@mui/material/Box";
import Grid from "@mui/material/Grid";
import { MyTextField } from "../common/myComponents/myTextField";
import Paper from "@mui/material/Paper";
import Typography from "@mui/material/Typography";
import Button from "@mui/material/Button";
import { errorToast } from "../../utils/notificationAlert/notificationAlert";
import { useSelector } from "react-redux";
import { runningOrderReportRequest } from "../../APIRequest/reportApi";
import CurrencyFormat from "react-currency-format";
import exportFromJSON from "export-from-json";
import moment from "moment";

const OnExport = (exportType, data) => {
  const fileName = "Cancelled-Report";

  if (data.length > 0) {
    let ReportData = [];
    data.map((item) => {
      let listItem = {
        OrderId: item["orderId"],
        Customer_Name:
          item["userDetails"][0]["firstName"] +
          " " +
          item["userDetails"][0]["lastName"],
        Customer__Email: item["userDetails"][0]["email"],
        Product_Name: item.productsDetails?.map((prod) => prod?.name),
        Category: item["categories"][0].name,
        Sub_category_Name: item["subCategories"][0].name,
        Brand_Name: item["subCategories"][0].name,
        PaymentMethod:
          item.paymentIntent?.paymentMethod == "cashOnDelivery"
            ? "Cash On Delivery"
            : item.paymentIntent?.paymentMethod,
        Payment_Status:
          item.paymentIntent?.paymentStatus == "cashOnDelivery"
            ? "Cash On Delivery"
            : item.paymentIntent?.paymentStatus,
        OrderStatus: item.orderStatus,
        GrandTotal: item.grandTotal,
        Date: moment(item["createdAt"]).format("DD MMMM YYYY"),
      };
      ReportData.push(listItem);
    });
    exportFromJSON({
      data: ReportData,
      fileName: fileName,
      exportType: exportType,
    });
  }
};

const RunningOrderReport = () => {
  let runningOrderReport = useSelector(
    (state) => state.report.runningOrderReport
  );

  let fromDateRef,
    toDateRef = useRef();
  let fromDate;
  let toDate;
  const handleSubmit = async (e) => {
    e.preventDefault();
    fromDate = fromDateRef.value;
    toDate = toDateRef.value;

    runningOrderReportRequest(fromDate, toDate);
  };

  return (
    <Box>
      <Paper sx={{ p: 3 }}>
        <Typography variant="h6" sx={{ mb: 2 }}>
          Running Order Report (Download)
        </Typography>
        <Box component="form" onSubmit={handleSubmit} accept="image/*">
          <Grid container spacing={3} sx={{ mb: 2 }}>
            <Grid item xs={12} md={4}>
              <MyTextField
                inputRef={(input) => (fromDateRef = input)}
                fullWidth
                type="date"
                label="From Date"
                name="date"
                defaultValue={fromDate?.length > 0 ? "" : "2024-01-01"}
                inputProps={{ min: "2024-01-01" }}
              />
            </Grid>
            <Grid item xs={12} md={4}>
              <MyTextField
                inputRef={(input) => (toDateRef = input)}
                fullWidth
                type="date"
                label="To Date"
                name="date"
                defaultValue={toDate?.length > 0 ? "" : "2024-01-01"}
                inputProps={{ min: "2024-01-01" }}
              />
            </Grid>
          </Grid>
          <Box sx={{ display: "flex", justifyContent: "flex-end" }}>
            <Button type="submit" variant="contained">
              View Report
            </Button>
          </Box>
        </Box>
      </Paper>

      {/* download data show when data found */}

      {runningOrderReport?.rows?.length > 0 && (
        <Paper sx={{ marginTop: 5, padding: 3 }}>
          <Box>
            <Typography sx={{ marginBottom: 2 }}>
              Total:{" "}
              <CurrencyFormat
                value={runningOrderReport.total[0]["totalAmount"]}
                displayType={"text"}
                thousandSeparator={true}
                suffix=" KWD"
              />
            </Typography>
            <Button
              onClick={() => OnExport("csv", runningOrderReport.rows)}
              type="submit"
              variant="contained"
              sx={{ marginRight: 2 }}
            >
              Download CSV
            </Button>
            <Button
              onClick={() => OnExport("xls", runningOrderReport.rows)}
              type="submit"
              variant="contained"
            >
              Download XLS
            </Button>
          </Box>
        </Paper>
      )}
    </Box>
  );
};

export default RunningOrderReport;
