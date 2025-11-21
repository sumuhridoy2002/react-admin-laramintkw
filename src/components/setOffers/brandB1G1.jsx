import React, { useEffect, useRef, useState } from "react";
import Box from "@mui/material/Box";
import Grid from "@mui/material/Grid";
import MenuItem from "@mui/material/MenuItem";
import Paper from "@mui/material/Paper";
import Typography from "@mui/material/Typography";
import Button from "@mui/material/Button";
import { IsEmpty } from "../../utils/formValidation/formValidation";
import { errorToast } from "../../utils/notificationAlert/notificationAlert";

import { useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import store from "../../redux/store";
import {
  resetFormValue,
  setFormValue,
} from "../../redux/features/setOffers/setOffersSlice";

import { MyFormControl } from "../common/myComponents/myFormControl";
import { InputLabel, Select } from "@mui/material";
import { listBrandRequest } from "../../APIRequest/brandApi";
import {
  checkOffersBrandWiseB1G1Request,
  setOffersBrandWiseB1G1OrB2G1Request,
} from "../../APIRequest/setOffersApi";

const AddBrandWiseB1G1Offers = () => {
  const navigate = useNavigate();
  const [selectedValue, setSelectedValue] = useState("false");
  let formValue = useSelector((state) => state.setOffers.formValue);
  let brandList = useSelector((state) => state.brandList.list);
  let [checkOffersRunningOrNot, setCheckOffersRunningOrNot] = useState(false);
  let [loadingCheckOffersRunningOrNot, loadingSetCheckOffersRunningOrNot] =
    useState(false);

  const brandId = formValue.brandId;

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!IsEmpty(formValue.brandId)) {
      errorToast("Brand is required");
    } else {
      const result = await setOffersBrandWiseB1G1OrB2G1Request(
        formValue.brandId,
        formValue.isCategoryBrandB1G1,
        formValue.isCategoryBrandB2G1
      );

      if (result) {
        window.location.reload();
      }
    }
  };

  useEffect(() => {
    if (brandId) {
      (async () => {
        loadingSetCheckOffersRunningOrNot(true);
        const result = await checkOffersBrandWiseB1G1Request(brandId);
        loadingSetCheckOffersRunningOrNot(false);
        setCheckOffersRunningOrNot(result);
      })();
    }
  }, [brandId]);

  useEffect(() => {
    listBrandRequest("1", "1000", "0");
    return () => {
      store.dispatch(resetFormValue());
      setCheckOffersRunningOrNot(false);
    };
  }, []);

  // This useEffect without stop offers or start offers dropdown not working.
  useEffect(() => {
    // Only update if the API has provided a valid boolean
    if (checkOffersRunningOrNot !== undefined) {
      setSelectedValue(checkOffersRunningOrNot ? "true" : "false");
    }
  }, [checkOffersRunningOrNot]);

  return (
    <Box>
      <Paper sx={{ p: 3 }}>
        <Typography variant="h6">Set Brand wise Buy 1 Get 1 Offers</Typography>
        <Typography variant="h6" sx={{ mb: 2, color: "red", fontSize: "13px" }}>
          {loadingCheckOffersRunningOrNot
            ? "Check Offers Running Or Not..."
            : checkOffersRunningOrNot &&
              "This Brand accociated all products Offers are already running. Are you sure you want to change?"}
        </Typography>
        <Box component="form" onSubmit={handleSubmit} accept="image/*">
          <Grid container spacing={3} sx={{ mb: 2 }}>
            <Grid item xs={12} md={6}>
              <MyFormControl fullWidth>
                <InputLabel id="brand">Brand * </InputLabel>
                <Select
                  onChange={(e) =>
                    store.dispatch(
                      setFormValue({
                        Name: "brandId",
                        Value: e.target.value,
                      })
                    )
                  }
                  labelId="brand"
                  id="brand"
                  value={formValue.brandId || ""}
                  label="Brand *"
                >
                  {brandList?.map((item, index) => (
                    <MenuItem key={index} value={item._id}>
                      {item.name}
                    </MenuItem>
                  ))}
                </Select>
              </MyFormControl>
            </Grid>

            <Grid item xs={12} md={6}>
              <MyFormControl fullWidth>
                <InputLabel id="B1G1">BUY 1 GET 1 Offers</InputLabel>
                <Select
                  onChange={(e) => {
                    // Convert the value to a boolean
                    const isChecked = e.target.value === "true";
                    setSelectedValue(isChecked ? "true" : "false");

                    // Dispatch the boolean value
                    store.dispatch(
                      setFormValue({
                        Name: "isCategoryBrandB1G1",
                        Value: isChecked,
                      })
                    );
                  }}
                  labelId="B1G1"
                  id="B1G1"
                  value={selectedValue}
                  label="B1G1"
                >
                  <MenuItem value="true">Start Offers</MenuItem>
                  <MenuItem value="false">Stop Offers</MenuItem>
                </Select>
              </MyFormControl>
            </Grid>
          </Grid>
          <Box sx={{ display: "flex", justifyContent: "flex-end" }}>
            <Button type="submit" variant="contained">
              Set Offers
            </Button>
          </Box>
        </Box>
      </Paper>
    </Box>
  );
};

export default AddBrandWiseB1G1Offers;
