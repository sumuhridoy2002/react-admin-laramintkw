import {
  Box,
  Button,
  Divider,
  FormControl,
  InputLabel,
  MenuItem,
  Paper,
  Select,
  Stack,
  Typography,
  useMediaQuery,
} from "@mui/material";
import jsPDF from "jspdf";
import "jspdf-autotable";
import PictureAsPdfIcon from "@mui/icons-material/PictureAsPdf";
import base64Logo from "../../utils/base64Logo/base64Logo";
import React, { useEffect } from "react";
import { useWindowSize } from "../../utils/windowSize/useWindowSize";
import { changeOrderStatus, getOrderDetails } from "../../APIRequest/orderApi";
import { useDispatch, useSelector } from "react-redux";
import { styled } from "@mui/material/styles";
import moment from "moment";
import CurrencyFormat from "react-currency-format";
import { MyFormControl } from "../common/myComponents/myFormControl";
import store from "../../redux/store";
import { Padding } from "@mui/icons-material";
import {
  setDetails,
  setOrderStatus,
} from "../../redux/features/orders/ordersSlice";
import {
  errorToast,
  warningToast,
} from "../../utils/notificationAlert/notificationAlert";
import {
  warningItem,
  warningItemWithConfirmBtn,
} from "../../utils/notificationAlert/swalAlert";
import { useNavigate } from "react-router-dom";
import PriceConverterByCountry from "../../utils/priceConverterByCountry/priceConverterByCountry";
import PriceConverterByCountryForPdfInvoice from "../../utils/priceConverterByCountry/priceConverterByCountryForPdfInvoice";

const OrderDetailsAndUpdate = () => {
  const navigate = useNavigate();
  const isMdScreen = useMediaQuery("(max-width:600px)");
  let params = new URLSearchParams(window.location.search);
  let id = params.get("id");

  let { details, orderStatus } = useSelector((state) => state.orderList);
  const selectedCurrency = useSelector(
    (state) => state.multipleCurrency.selectedCurrency
  );

  const Item = styled(Paper)(({ theme }) => ({
    backgroundColor: theme.palette.mode === "dark" ? "#1A2027" : "#fff",
    ...theme.typography.body2,
    padding: theme.spacing(1),
    textAlign: "",
    color: theme.palette.text.secondary,
  }));

  const handleOrderStatusChange = async (e) => {
    if (
      details?.orderStatus == "Cancelled" ||
      details?.orderStatus == "Returned"
    ) {
      warningItem(
        "This order already 'Cancelled', 'Returned', So you don't modify!!"
      );
    } else {
      store.dispatch(setOrderStatus(e.target.value));
    }
  };

  const generatePDF = () => {
    const doc = new jsPDF();
    const imgData = base64Logo;
    doc.addImage(imgData, "PNG", 10, 10, 50, 20);

    const pageWidth = doc.internal.pageSize.getWidth();
    const rectWidth = 80; // Width of the "PAID" background
    const rectHeight = 12; // Height of the "PAID" background
    const x = pageWidth - rectWidth;
    const y = 0;

    // Draw the rectangle background
    const paymentStatus = details?.paymentIntent?.paymentStatus;
    if (paymentStatus == "Payment paid") {
      doc.setFillColor(0, 128, 0); // Green background
    } else {
      doc.setFillColor(255, 0, 0); // Red background
    }
    doc.rect(x, y, rectWidth, rectHeight, "F");

    // Now draw the "PAID" text on top of the rectangle
    doc.setFontSize(20);
    doc.setTextColor(255, 255, 255); // White text color
    doc.text(
      `${paymentStatus == "Payment paid" ? "PAID" : "UNPAID"}`,
      x + rectWidth / 2,
      y + rectHeight - 3,
      {
        align: "center",
      }
    );

    // Add the Invoice heading
    doc.setFontSize(18);
    doc.setTextColor(0, 0, 0);
    doc.text("Invoice", 160, 24, { align: "right" });

    // Add Seller's Info
    doc.setFontSize(12);
    doc.text(`Company Name: Laramint`, 10, 40);
    doc.text("Website: www.laramintkw.com", 10, 45);

    // Add Order Info
    doc.text(`Order Id: ${details.orderId}`, 110, 40);
    doc.text(
      `Date: ${moment(details?.createdAt).format("MMMM Do YYYY, h:mm:ss a")}`,
      110,
      45
    );

    // billing info
    doc.text("Bill To:", 10, 70);
    doc.text(
      `Payment Method: ${
        details?.paymentIntent?.paymentMethod == "cashOnDelivery"
          ? "Cash On Delivery"
          : details?.paymentIntent?.paymentMethod
      } `,
      10,
      75
    );
    doc.text(
      `Payment Status: ${
        details?.paymentIntent?.paymentStatus == "cashOnDelivery"
          ? "Cash On Delivery"
          : details?.paymentIntent?.paymentStatus
      } `,
      10,
      80
    );
    doc.text(
      `Payment Id/TrxId: ${
        details?.paymentIntent?.paymentId
          ? details?.paymentIntent?.paymentId
          : "N/A"
      } `,
      10,
      85
    );

    // Add Shipping Info
    doc.text("Shipping Address:", 110, 70);
    doc.text(
      `Customer Name: ${details?.shippingAddress?.firstName} ${details?.shippingAddress?.lastName}`,
      110,
      75
    );
    doc.text(`Phone: ${details?.shippingAddress?.phone}`, 110, 80);
    doc.text(`City: ${details?.shippingAddress?.city}`, 110, 85);
    doc.text(
      `Apartment: ${
        details?.shippingAddress?.apartment
          ? details?.shippingAddress?.apartment
          : "N/A"
      }`,
      110,
      90
    );
    doc.text(`Postal Code: ${details?.shippingAddress?.postalCode}`, 110, 95);
    doc.text(`Address: ${details?.shippingAddress?.address}`, 110, 100);

    // Add table of items
    const items = details?.allProducts
      ?.filter((allProduct) =>
        details?.productsDetails?.some(
          (productDetail) => allProduct?.productId === productDetail?._id
        )
      )
      .map((filterProduct) => {
        const matchingProductDetail = details?.productsDetails?.find(
          (productDetail) => filterProduct?.productId === productDetail?._id
        );

        const productName = matchingProductDetail?.name || "";
        const quantity = filterProduct?.customerChoiceProductQuantity || 0;
        const unitPrice = matchingProductDetail?.finalPrice || 0;
        const total = unitPrice * quantity;

        const formattedUnitPrice = PriceConverterByCountryForPdfInvoice(
          unitPrice,
          selectedCurrency
        );
        const formattedTotal = PriceConverterByCountryForPdfInvoice(
          total,
          selectedCurrency
        );

        return [productName, quantity, formattedUnitPrice, formattedTotal];
      });

    // Define the headers for the table
    const headers = [["Product Name", "Quantity", "Unit Price", "Total"]];

    // Generate the PDF with the table
    doc.autoTable({
      head: headers,
      body: items,
      startY: 110,
      theme: "grid",
      styles: {
        cellPadding: 3,
        fontSize: 10,
        halign: "center",
      },
      headStyles: {
        fillColor: [61, 181, 136],
        textColor: [255, 255, 255],
      },
      columnStyles: {
        // 0: { cellWidth: 90 }, // Product column
        // 1: { cellWidth: 30 }, // Quantity column
        2: { cellWidth: 30 }, // Unit Price column
        3: { cellWidth: 40 }, // Total column
      },
    });

    // Add the summary (Subtotal, Taxes, etc.)

    const subTotal = PriceConverterByCountryForPdfInvoice(
      details?.subTotal,
      selectedCurrency
    );
    const saveAmount = PriceConverterByCountryForPdfInvoice(
      details?.saveAmount,
      selectedCurrency
    );
    const voucherDiscount = PriceConverterByCountryForPdfInvoice(
      details?.voucherDiscount,
      selectedCurrency
    );
    const shippingCost = PriceConverterByCountryForPdfInvoice(
      details?.shippingCost,
      selectedCurrency
    );
    const otherCost = PriceConverterByCountryForPdfInvoice(
      details?.otherCost,
      selectedCurrency
    );
    const grandTotal = PriceConverterByCountryForPdfInvoice(
      details?.grandTotal,
      selectedCurrency
    );

    const finalY = doc.autoTable.previous.finalY;
    doc.text(`Subtotal: ${subTotal}`, 110, finalY + 10);
    doc.text(`Save Amount: ${saveAmount}`, 110, finalY + 15);
    doc.text(`Discount: ${voucherDiscount}`, 110, finalY + 20);

    doc.text(`Shipping Cost: ${shippingCost}`, 110, finalY + 25);
    doc.text(`Other Cost: ${otherCost}`, 110, finalY + 30);
    doc.setFontSize(14);
    doc.text(`Total: ${grandTotal}`, 110, finalY + 40);

    // Add Footer with Terms and Conditions
    doc.setFontSize(10);
    doc.text("Thank you for your business!", 10, finalY + 50);

    // Save the PDF
    doc.save(`invoice-${details?._id}.pdf`);
  };

  const handleClick = async () => {
    if (orderStatus === "Cancelled") {
      let result = await warningItemWithConfirmBtn(
        "Once you Cancel, you cannot change this order later!', "
      );
      if (result.isConfirmed) {
        let changeStatusData = await changeOrderStatus(
          details?._id,
          orderStatus
        );
        if (changeStatusData) {
          navigate("/order/all-order");
        }
      }
    } else if (orderStatus === "Returned") {
      let result = await warningItemWithConfirmBtn(
        "Once you Return, you cannot change this order later!', "
      );
      if (result.isConfirmed) {
        let changeStatusData = await changeOrderStatus(
          details?._id,
          orderStatus
        );
        if (changeStatusData) {
          navigate("/order/all-order");
        }
      }
    } else {
      let changeStatusData = await changeOrderStatus(details?._id, orderStatus);
      if (changeStatusData) {
        navigate("/order/all-order");
      }
    }
  };

  useEffect(() => {
    getOrderDetails(id);
    return () => {
      store.dispatch(setOrderStatus(""));
      store.dispatch(setDetails([]));
    };
  }, [id]);

  return (
    <div>
      <Paper
        sx={{
          width: useWindowSize().width <= 600 ? "87vw" : "100%",
          overflowX: "auto",
          pt: 1,
          pb: 8,
          px: 3,
        }}
      >
        <Box sx={{ display: useWindowSize().width <= 992 ? "" : "none" }}>
          <Typography
            sx={{ pt: 2 }}
            variant={useWindowSize().width < 600 ? "h6" : "h4"}
          >
            Order Details{" "}
            <button
              style={{
                cursor: "pointer",
                border: "none",
                padding: "5px",
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
              }}
              onClick={generatePDF}
            >
              <PictureAsPdfIcon /> Download Invoice
            </button>
          </Typography>
        </Box>

        <Box
          sx={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            pb: 1,
          }}
        >
          <Box sx={{ display: useWindowSize().width <= 992 ? "none" : "" }}>
            <Typography
              sx={{ pt: 2 }}
              variant={useWindowSize().width < 600 ? "h6" : "h4"}
            >
              Order Details{" "}
              <button
                onClick={generatePDF}
                style={{
                  cursor: "pointer",
                  border: "none",
                  padding: "5px",
                  display: "flex",
                  justifyContent: "center",
                  alignItems: "center",
                }}
              >
                <PictureAsPdfIcon /> Download Invoice
              </button>
            </Typography>
          </Box>
        </Box>

        <Box>
          <Stack spacing={2}>
            <Item
              style={{
                display: "flex",
                justifyContent: "space-between",
                flexDirection: `${
                  useWindowSize().width < 768 ? "column" : "row"
                }`,
              }}
            >
              <Box>
                <Typography
                  variant={useWindowSize().width < 600 ? "h6" : "h5"}
                  sx={{ fontWeight: "600" }}
                >
                  Order summary
                </Typography>

                <Box sx={{ display: isMdScreen ? "" : "flex" }}>
                  <Typography
                    sx={{ fontWeight: "600" }}
                    style={{ width: "120px" }}
                    component="p"
                  >
                    OrderID:
                  </Typography>
                  <Typography component="p">{details?.orderId}</Typography>
                </Box>

                <Box sx={{ display: isMdScreen ? "" : "flex" }}>
                  <Typography
                    sx={{ fontWeight: "600" }}
                    style={{ width: "120px" }}
                    component="p"
                  >
                    Date:
                  </Typography>
                  <Typography component="p">
                    {moment(details?.createdAt).format(
                      "MMMM Do YYYY, h:mm:ss a"
                    )}
                  </Typography>
                </Box>
                <Box sx={{ display: isMdScreen ? "" : "flex" }}>
                  <Typography
                    sx={{ fontWeight: "600" }}
                    style={{ width: "120px" }}
                    component="p"
                  >
                    Order Status:
                  </Typography>
                  <Typography component="p">{details?.orderStatus}</Typography>
                </Box>

                <Box sx={{ display: isMdScreen ? "" : "flex" }}>
                  <Typography
                    sx={{ fontWeight: "600" }}
                    style={{ width: "120px" }}
                    component="p"
                  >
                    Sub total:
                  </Typography>
                  <Typography component="p">
                    <PriceConverterByCountry price={details?.subTotal} />
                  </Typography>
                </Box>

                <Box sx={{ display: isMdScreen ? "" : "flex" }}>
                  <Typography
                    sx={{ fontWeight: "600" }}
                    style={{ width: "120px" }}
                    component="p"
                  >
                    Save Amount:
                  </Typography>
                  <Typography component="p">
                    <PriceConverterByCountry price={details?.saveAmount} />
                  </Typography>
                </Box>

                <Box sx={{ display: isMdScreen ? "" : "flex" }}>
                  <Typography
                    sx={{ fontWeight: "600" }}
                    style={{ width: "120px" }}
                    component="p"
                  >
                    Discount:
                  </Typography>
                  <Typography component="p">
                    <PriceConverterByCountry price={details?.voucherDiscount} />
                  </Typography>
                </Box>

                <Box sx={{ display: isMdScreen ? "" : "flex" }}>
                  <Typography
                    sx={{ fontWeight: "600" }}
                    style={{ width: "120px" }}
                    component="p"
                  >
                    Shipping Cost:
                  </Typography>
                  <Typography component="p">
                    <PriceConverterByCountry price={details?.shippingCost} />
                  </Typography>
                </Box>
                <Box sx={{ display: isMdScreen ? "" : "flex" }}>
                  <Typography
                    sx={{ fontWeight: "600" }}
                    style={{ width: "120px" }}
                    component="p"
                  >
                    Other Cost:
                  </Typography>
                  <Typography component="p">
                    <PriceConverterByCountry price={details?.otherCost} />
                  </Typography>
                </Box>
                <Box sx={{ display: isMdScreen ? "" : "flex" }}>
                  <Typography
                    sx={{ fontWeight: "600" }}
                    style={{ width: "120px" }}
                    component="p"
                  >
                    Grand Total:
                  </Typography>
                  <Typography component="p">
                    <PriceConverterByCountry price={details?.grandTotal} />
                  </Typography>
                </Box>
              </Box>

              <Box sx={{ mt: isMdScreen ? 3 : "" }}>
                <Typography
                  variant={useWindowSize().width < 600 ? "h6" : "h5"}
                  sx={{ fontWeight: "600" }}
                >
                  Update Order Status
                </Typography>
                <Box sx={{ width: "100%", py: 3 }}>
                  <MyFormControl fullWidth>
                    <InputLabel id="Order status">Order Status</InputLabel>
                    <Select
                      disabled={
                        details?.orderStatus == "Cancelled" ||
                        details?.orderStatus == "Returned" ||
                        details?.orderStatus == "Failed"
                      }
                      onChange={handleOrderStatusChange}
                      labelId="Order-status"
                      id="Order-status"
                      value={orderStatus}
                      label="Order status"
                    >
                      <MenuItem value={"Not Processed"}>Not Processed</MenuItem>
                      <MenuItem value={"Processing"}>Processing</MenuItem>
                      <MenuItem value={"Shipping"}>Shipping</MenuItem>
                      <MenuItem value={"Delivered"}>Delivered</MenuItem>
                      <MenuItem value={"Cancelled"}>Cancelled</MenuItem>
                      <MenuItem value={"Returned"}>Returned</MenuItem>
                      <MenuItem value={"Failed"} disabled>
                        Failed
                      </MenuItem>
                    </Select>
                  </MyFormControl>
                  <Box
                    sx={{ display: "flex", pt: 1, justifyContent: "flex-end" }}
                  >
                    <Button
                      disabled={
                        details?.orderStatus == "Cancelled" ||
                        details?.orderStatus == "Returned" ||
                        details?.orderStatus == "Failed"
                      }
                      size="small"
                      type="submit"
                      variant="contained"
                      onClick={handleClick}
                    >
                      Save Change
                    </Button>
                  </Box>
                </Box>
              </Box>
            </Item>

            <Item>
              <Typography
                variant={useWindowSize().width < 600 ? "h6" : "h5"}
                sx={{ fontWeight: "600" }}
              >
                Payment information
              </Typography>

              {details?.paymentStatus?.length > 0 ? (
                <Box sx={{ display: isMdScreen ? "" : "flex" }}>
                  <Typography
                    sx={{ fontWeight: "600" }}
                    style={{ width: "150px" }}
                    component="p"
                  >
                    Payment status:
                  </Typography>
                  <Typography sx={{ pl: 2 }} component="p">
                    {details?.paymentStatus}
                  </Typography>
                </Box>
              ) : (
                ""
              )}

              {details?.paymentIntent?.paymentMethod?.length ? (
                <Box>
                  <Box sx={{ display: isMdScreen ? "" : "flex" }}>
                    <Typography
                      sx={{ fontWeight: "600" }}
                      style={{ width: "150px" }}
                      component="p"
                    >
                      Payment method:
                    </Typography>
                    <Typography sx={{ pl: 2 }} component="p">
                      {details?.paymentIntent?.paymentMethod == "cashOnDelivery"
                        ? "Cash On Delivery"
                        : details?.paymentIntent?.paymentMethod}
                    </Typography>
                  </Box>
                  <Box sx={{ display: isMdScreen ? "" : "flex" }}>
                    <Typography
                      sx={{ fontWeight: "600" }}
                      style={{ width: "150px" }}
                      component="p"
                    >
                      Payment ID:
                    </Typography>
                    <Typography sx={{ pl: 2 }} component="p">
                      {details?.paymentIntent?.paymentId}
                    </Typography>
                  </Box>
                  <Box sx={{ display: isMdScreen ? "" : "flex" }}>
                    <Typography
                      sx={{ fontWeight: "600" }}
                      style={{ width: "150px" }}
                      component="p"
                    >
                      Payment Status:
                    </Typography>
                    <Typography
                      sx={{ pl: 2 }}
                      component="p"
                      style={{
                        backgroundColor:
                          details?.paymentIntent?.paymentStatus ==
                          "Payment failed"
                            ? "red"
                            : "green",
                        color:
                          details?.paymentIntent?.paymentStatus ==
                          "Payment failed"
                            ? "white"
                            : "white",
                        padding:
                          details?.paymentIntent?.paymentStatus ==
                          "Payment failed"
                            ? "5px"
                            : "5px",
                      }}
                    >
                      {details?.paymentIntent?.paymentStatus == "cashOnDelivery"
                        ? "Cash On Delivery"
                        : details?.paymentIntent?.paymentStatus}
                    </Typography>
                  </Box>
                  <Box sx={{ display: isMdScreen ? "" : "flex" }}>
                    <Typography
                      sx={{ fontWeight: "600" }}
                      style={{ width: "150px" }}
                      component="p"
                    >
                      Amount:
                    </Typography>
                    <Typography sx={{ pl: 2 }} component="p">
                      <PriceConverterByCountry
                        price={details?.paymentIntent?.amount}
                      />
                    </Typography>
                  </Box>
                </Box>
              ) : (
                ""
              )}
            </Item>

            {/* Shipping information */}

            <Item>
              <Typography
                variant={useWindowSize().width < 600 ? "h6" : "h5"}
                sx={{ fontWeight: "600" }}
              >
                Shipping information
              </Typography>

              <Box sx={{ display: isMdScreen ? "" : "flex" }}>
                <Typography
                  sx={{ fontWeight: "600" }}
                  style={{ width: "150px" }}
                  component="p"
                >
                  Shipping method:
                </Typography>
                <Typography component="p">{details?.shippingMethod}</Typography>
              </Box>
              <Box sx={{ display: isMdScreen ? "" : "flex" }}>
                <Typography
                  sx={{ fontWeight: "600" }}
                  style={{ width: "150px" }}
                  component="p"
                >
                  First name:
                </Typography>
                <Typography component="p">
                  {details?.shippingAddress?.firstName}
                </Typography>
              </Box>
              <Box sx={{ display: isMdScreen ? "" : "flex" }}>
                <Typography
                  sx={{ fontWeight: "600" }}
                  style={{ width: "150px" }}
                  component="p"
                >
                  Last name:
                </Typography>
                <Typography component="p">
                  {details?.shippingAddress?.lastName}
                </Typography>
              </Box>
              <Box sx={{ display: isMdScreen ? "" : "flex" }}>
                <Typography
                  sx={{ fontWeight: "600" }}
                  style={{ width: "150px" }}
                  component="p"
                >
                  Email:
                </Typography>
                <Typography component="p">
                  {details?.shippingAddress?.email}
                </Typography>
              </Box>
              <Box sx={{ display: isMdScreen ? "" : "flex" }}>
                <Typography
                  sx={{ fontWeight: "600" }}
                  style={{ width: "150px" }}
                  component="p"
                >
                  Phone:
                </Typography>
                <Typography component="p">
                  {details?.shippingAddress?.phone}
                </Typography>
              </Box>

              {details?.shippingAddress?.alternativeMobile?.length > 1 ? (
                <Box sx={{ display: isMdScreen ? "" : "flex" }}>
                  <Typography
                    sx={{ fontWeight: "600" }}
                    style={{ width: "150px" }}
                    component="p"
                  >
                    Shipping mobile 2:
                  </Typography>
                  <Typography component="p">
                    {details?.shippingAddress?.alternativeMobile}
                  </Typography>
                </Box>
              ) : (
                ""
              )}

              <Box sx={{ display: isMdScreen ? "" : "flex" }}>
                <Typography
                  sx={{ fontWeight: "600" }}
                  style={{ width: "150px" }}
                  component="p"
                >
                  Country:
                </Typography>
                <Typography component="p">
                  {details?.shippingAddress?.country}
                </Typography>
              </Box>

              <Box sx={{ display: isMdScreen ? "" : "flex" }}>
                <Typography
                  sx={{ fontWeight: "600" }}
                  style={{ width: "150px" }}
                  component="p"
                >
                  City:
                </Typography>
                <Typography component="p">
                  {details?.shippingAddress?.city}
                </Typography>
              </Box>
              <Box sx={{ display: isMdScreen ? "" : "flex" }}>
                <Typography
                  sx={{ fontWeight: "600" }}
                  style={{ width: "150px" }}
                  component="p"
                >
                  Apartment:
                </Typography>
                <Typography component="p">
                  {details?.shippingAddress?.apartment}
                </Typography>
              </Box>
              <Box sx={{ display: isMdScreen ? "" : "flex" }}>
                <Typography
                  sx={{ fontWeight: "600" }}
                  style={{ width: "150px" }}
                  component="p"
                >
                  Postal code:
                </Typography>
                <Typography component="p">
                  {details?.shippingAddress?.postalCode}
                </Typography>
              </Box>

              <Box sx={{ display: isMdScreen ? "" : "flex" }}>
                <Typography
                  sx={{ fontWeight: "600" }}
                  style={{ width: "150px" }}
                  component="p"
                >
                  Address:
                </Typography>
                <Typography component="p">
                  {details?.shippingAddress?.address}
                </Typography>
              </Box>
            </Item>

            {/* billing information */}

            <Item>
              <Typography
                variant={useWindowSize().width < 600 ? "h6" : "h5"}
                sx={{ fontWeight: "600" }}
              >
                Billing information
                {details?.billingAddress?.lastName?.length == undefined &&
                  ": Same as shipping address"}
              </Typography>

              {details?.billingAddress?.lastName?.length > 1 && (
                <>
                  <Box sx={{ display: isMdScreen ? "" : "flex" }}>
                    <Typography
                      sx={{ fontWeight: "600" }}
                      style={{ width: "150px" }}
                      component="p"
                    >
                      First name:
                    </Typography>
                    <Typography component="p">
                      {details?.billingAddress?.firstName}
                    </Typography>
                  </Box>
                  <Box sx={{ display: isMdScreen ? "" : "flex" }}>
                    <Typography
                      sx={{ fontWeight: "600" }}
                      style={{ width: "150px" }}
                      component="p"
                    >
                      Last name:
                    </Typography>
                    <Typography component="p">
                      {details?.billingAddress?.lastName}
                    </Typography>
                  </Box>

                  <Box sx={{ display: isMdScreen ? "" : "flex" }}>
                    <Typography
                      sx={{ fontWeight: "600" }}
                      style={{ width: "150px" }}
                      component="p"
                    >
                      Phone:
                    </Typography>
                    <Typography component="p">
                      {details?.billingAddress?.phone}
                    </Typography>
                  </Box>

                  {details?.billingAddress?.alternativeMobile?.length > 1 ? (
                    <Box sx={{ display: isMdScreen ? "" : "flex" }}>
                      <Typography
                        sx={{ fontWeight: "600" }}
                        style={{ width: "150px" }}
                        component="p"
                      >
                        Shipping mobile 2:
                      </Typography>
                      <Typography component="p">
                        {details?.billingAddress?.alternativeMobile}
                      </Typography>
                    </Box>
                  ) : (
                    ""
                  )}

                  <Box sx={{ display: isMdScreen ? "" : "flex" }}>
                    <Typography
                      sx={{ fontWeight: "600" }}
                      style={{ width: "150px" }}
                      component="p"
                    >
                      Country:
                    </Typography>
                    <Typography component="p">
                      {details?.billingAddress?.country}
                    </Typography>
                  </Box>

                  <Box sx={{ display: isMdScreen ? "" : "flex" }}>
                    <Typography
                      sx={{ fontWeight: "600" }}
                      style={{ width: "150px" }}
                      component="p"
                    >
                      City:
                    </Typography>
                    <Typography component="p">
                      {details?.billingAddress?.city}
                    </Typography>
                  </Box>
                  <Box sx={{ display: isMdScreen ? "" : "flex" }}>
                    <Typography
                      sx={{ fontWeight: "600" }}
                      style={{ width: "150px" }}
                      component="p"
                    >
                      Apartment:
                    </Typography>
                    <Typography component="p">
                      {details?.billingAddress?.apartment}
                    </Typography>
                  </Box>
                  <Box sx={{ display: isMdScreen ? "" : "flex" }}>
                    <Typography
                      sx={{ fontWeight: "600" }}
                      style={{ width: "150px" }}
                      component="p"
                    >
                      Postal code:
                    </Typography>
                    <Typography component="p">
                      {details?.billingAddress?.postalCode}
                    </Typography>
                  </Box>

                  <Box sx={{ display: isMdScreen ? "" : "flex" }}>
                    <Typography
                      sx={{ fontWeight: "600" }}
                      style={{ width: "150px" }}
                      component="p"
                    >
                      Address:
                    </Typography>
                    <Typography component="p">
                      {details?.billingAddress?.address}
                    </Typography>
                  </Box>
                </>
              )}
            </Item>

            {/* products details */}
            <Item>
              <Typography
                variant={useWindowSize().width < 600 ? "h6" : "h5"}
                sx={{ fontWeight: "600" }}
              >
                Products details ({details?.allProducts?.length}{" "}
                {details?.allProducts?.length == 1 ? "item" : "items"})
              </Typography>

              {details?.allProducts
                ?.filter((allProduct, index) =>
                  details?.productsDetails?.some(
                    (productDetail) =>
                      allProduct?.productId === productDetail?._id
                  )
                )
                .map((filterProduct, index) => {
                  const matchingProductDetail = details?.productsDetails?.find(
                    (productDetail) =>
                      filterProduct?.productId === productDetail?._id
                  );

                  return (
                    <div key={index}>
                      <Box sx={{ display: isMdScreen ? "" : "flex" }}>
                        <img
                          width={100}
                          height={100}
                          src={matchingProductDetail?.img[0]?.secure_url}
                        />
                      </Box>

                      <Box sx={{ display: isMdScreen ? "" : "flex" }}>
                        <Typography
                          sx={{ fontWeight: "600" }}
                          style={{ width: "120px" }}
                          component="p"
                        >
                          Name:
                        </Typography>
                        <Typography component="p">
                          {matchingProductDetail?.name}
                        </Typography>
                      </Box>

                      <Box sx={{ display: isMdScreen ? "" : "flex" }}>
                        <Typography
                          sx={{ fontWeight: "600" }}
                          style={{ width: "120px" }}
                          component="p"
                        >
                          Quantity:
                        </Typography>
                        <Typography component="p">
                          {filterProduct?.customerChoiceProductQuantity}
                        </Typography>
                      </Box>

                      {filterProduct?.customerChoiceProductSize?.length > 0 ? (
                        <Box sx={{ display: isMdScreen ? "" : "flex" }}>
                          <Typography
                            sx={{ fontWeight: "600" }}
                            style={{ width: "120px" }}
                            component="p"
                          >
                            Size:
                          </Typography>
                          <Typography component="p">
                            {filterProduct?.customerChoiceProductSize}
                          </Typography>
                        </Box>
                      ) : (
                        ""
                      )}

                      <Box sx={{ display: isMdScreen ? "" : "flex" }}>
                        <Typography
                          sx={{ fontWeight: "600" }}
                          style={{ width: "120px" }}
                          component="p"
                        >
                          Price:
                        </Typography>
                        <Typography component="p">
                          <PriceConverterByCountry
                            price={matchingProductDetail?.finalPrice}
                          />
                        </Typography>
                      </Box>

                      <Box sx={{ display: isMdScreen ? "" : "flex" }}>
                        <Typography
                          sx={{ fontWeight: "600" }}
                          style={{ width: "120px" }}
                          component="p"
                        >
                          Sub total:
                        </Typography>
                        <Typography component="p">
                          <PriceConverterByCountry
                            price={
                              matchingProductDetail?.finalPrice *
                              filterProduct?.customerChoiceProductQuantity
                            }
                          />
                        </Typography>
                      </Box>
                      <Divider light sx={{ boxShadow: 1, my: 2 }} />
                    </div>
                  );
                })}
            </Item>
          </Stack>
        </Box>
      </Paper>
    </div>
  );
};

export default OrderDetailsAndUpdate;
