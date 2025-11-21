import React, { useEffect, useRef, useState } from "react";
import Box from "@mui/material/Box";
import Grid from "@mui/material/Grid";
import { MyTextField } from "../common/myComponents/myTextField";
import Paper from "@mui/material/Paper";
import Typography from "@mui/material/Typography";
import Button from "@mui/material/Button";
import { IsEmpty } from "../../utils/formValidation/formValidation";
import { errorToast } from "../../utils/notificationAlert/notificationAlert";

import { useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import store from "../../redux/store";
import { resetDetails } from "../../redux/features/coupon/couponSlice";
import {
  createCouponRequest,
  detailsCouponRequest,
  updateCouponRequest,
} from "../../APIRequest/couponApi";

const AddCoupon = () => {
  const navigate = useNavigate();
  const [coupon, setCoupon] = useState("");
  let couponDetails = useSelector((state) => state.couponList.details);
  let [id, setId] = useState("0");
  let couponRef,
    expiryRef,
    discoundRef = useRef();

  const handleSubmit = async (e) => {
    e.preventDefault();
    let coupon = couponRef.value;
    let expiry = expiryRef.value;
    let discound = discoundRef.value;

    if (!IsEmpty(coupon)) {
      errorToast("Coupon name is required");
    } else if (expiry === "2023-01-01") {
      errorToast("Expiry Date is required");
    } else if (!IsEmpty(discound)) {
      errorToast("Discound is required");
    } else {
      if (id !== null && id !== "0") {
        let result = await updateCouponRequest(id, coupon, expiry, discound);
        if (result) {
          navigate("/coupon/list-coupon");
          store.dispatch(resetDetails());
        }
      } else {
        let result = await createCouponRequest(coupon, expiry, discound);
        if (result) {
          navigate("/coupon/list-coupon");
        }
      }
    }
  };

  useEffect(() => {
    let params = new URLSearchParams(window.location.search);
    setId(params.get("id"));
    if (id !== null && id !== "0") {
      (async () => {
        await detailsCouponRequest(id);
      })();
    }
    setCoupon(couponDetails?.length > 0 ? couponDetails[0]?.name : "");

    return () => {
      store.dispatch(resetDetails());
    };
  }, [id]);
  return (
    <Box>
      <Paper sx={{ p: 3 }}>
        <Typography variant="h6" sx={{ mb: 2 }}>
          {id !== null && id !== "0" ? "Update Coupon" : "Add Coupon"}
        </Typography>
        <Box component="form" onSubmit={handleSubmit} accept="image/*">
          <Grid container spacing={3} sx={{ mb: 2 }}>
            <Grid item xs={12} md={4}>
              <MyTextField
                inputRef={(input) => (couponRef = input)}
                onChange={(e) => e.target.value.toUpperCase()}
                fullWidth
                id="coupon"
                defaultValue={
                  couponDetails?.length > 0 ? couponDetails[0]?.name : ""
                }
                key={Math.random()}
                label="Coupon Name"
                type="text"
              />
            </Grid>

            <Grid item xs={12} md={4}>
              <MyTextField
                inputRef={(input) => (expiryRef = input)}
                fullWidth
                type="date"
                label="Expired Date"
                name="date"
                defaultValue={couponDetails?.length > 0 ? "" : "2023-01-01"}
                inputProps={{ min: "2023-01-01" }}
              />
            </Grid>
            <Grid item xs={12} md={4}>
              <MyTextField
                inputRef={(input) => (discoundRef = input)}
                fullWidth
                id="discound"
                label="Discound %"
                type="text"
                key={Math.random()}
                defaultValue={
                  couponDetails.length > 0 ? couponDetails[0]?.discound : ""
                }
              />
            </Grid>
          </Grid>
          <Box sx={{ display: "flex", justifyContent: "flex-end" }}>
            <Button type="submit" variant="contained">
              {id !== null && id !== "0" ? "Update" : "Create"}
            </Button>
          </Box>
        </Box>
      </Paper>
    </Box>
  );
};

export default AddCoupon;
