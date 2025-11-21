import React, { useEffect, useRef, useState } from "react";
import Box from "@mui/material/Box";
import Grid from "@mui/material/Grid";
import MenuItem from "@mui/material/MenuItem";
import { MyTextField } from "../common/myComponents/myTextField";
import Paper from "@mui/material/Paper";
import Typography from "@mui/material/Typography";
import Button from "@mui/material/Button";
import { IsEmpty } from "../../utils/formValidation/formValidation";
import { errorToast } from "../../utils/notificationAlert/notificationAlert";

import { useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import store from "../../redux/store";
import {
  resetDetails,
  setFormValue,
} from "../../redux/features/subCategory/subCategorySlice";
import {
  createSubCategoryRequest,
  detailsSubCategoryRequest,
  updateSubCategoryRequest,
  dropdownCategoryListRequest,
} from "../../APIRequest/subCategoryApi";
import { MyFormControl } from "../common/myComponents/myFormControl";
import { InputLabel, Select } from "@mui/material";

const AddSubCategory = () => {
  const navigate = useNavigate();
  let formValue = useSelector((state) => state.subCategoryList.formValue);
  let subCategoryDetails = useSelector(
    (state) => state.subCategoryList.details
  );
  let dropdownCategoryList = useSelector(
    (state) => state.subCategoryList.dropdownCategoryList
  );
  let [id, setId] = useState("0");
  let subCategoryRef = useRef();

  const handleSubmit = async (e) => {
    e.preventDefault();
    let subCategory = subCategoryRef.value;
    if (!IsEmpty(formValue.categoryId)) {
      errorToast("Category is required");
    } else if (!IsEmpty(subCategory)) {
      errorToast("Sub-category name is required");
    } else {
      if (id !== null && id !== "0") {
        let result = await updateSubCategoryRequest(
          id,
          subCategory,
          formValue.categoryId
        );
        if (result) {
          navigate("/subCategory/list-subCategory");
          store.dispatch(resetDetails());
        }
      } else {
        let result = await createSubCategoryRequest(
          subCategory,
          formValue.categoryId
        );
        if (result) {
          navigate("/subCategory/list-subCategory");
        }
      }
    }
  };

  useEffect(() => {
    let params = new URLSearchParams(window.location.search);
    setId(params.get("id"));
    if (id !== null && id !== "0") {
      (async () => {
        await detailsSubCategoryRequest(id);
      })();
    }
    // add category field reset when user click update category but not update
    return () => {
      store.dispatch(resetDetails());
      store.dispatch(setFormValue({ Name: "categoryId", Value: "" }));
    };
  }, [id]);

  useEffect(() => {
    dropdownCategoryListRequest();
  }, []);

  return (
    <Box>
      <Paper sx={{ p: 3 }}>
        <Typography variant="h6" sx={{ mb: 2 }}>
          {id !== null && id !== "0"
            ? "Update Sub-category"
            : "Add Sub-category"}
        </Typography>
        <Box component="form" onSubmit={handleSubmit} accept="image/*">
          <Grid container spacing={3} sx={{ mb: 2 }}>
            <Grid item xs={12} md={6}>
              <MyFormControl fullWidth>
                <InputLabel id="category">Category * </InputLabel>
                <Select
                  onChange={(e) =>
                    store.dispatch(
                      setFormValue({
                        Name: "categoryId",
                        Value: e.target.value,
                      })
                    )
                  }
                  labelId="categoryId"
                  id="categoryId"
                  value={formValue.categoryId || ""}
                  label="Category"
                >
                  {dropdownCategoryList.map((item, index) => (
                    <MenuItem key={index} value={item._id}>
                      {item.name}
                    </MenuItem>
                  ))}
                </Select>
              </MyFormControl>
            </Grid>

            <Grid item xs={12} md={6}>
              <MyTextField
                inputRef={(input) => (subCategoryRef = input)}
                fullWidth
                id="subCategory"
                label="Sub-category Name"
                type="text"
                key={Math.random()}
                defaultValue={
                  subCategoryDetails.length > 0
                    ? subCategoryDetails[0].name
                    : ""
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

export default AddSubCategory;
