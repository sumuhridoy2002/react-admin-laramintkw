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
} from "../../redux/features/subSubCategory/subSubCategorySlice";
import { MyFormControl } from "../common/myComponents/myFormControl";
import { InputLabel, Select } from "@mui/material";
import {
  createSubSubCategoryRequest,
  detailsSubSubCategoryRequest,
  dropdownSubCategoryListRequest,
  updateSubSubCategoryRequest,
} from "../../APIRequest/subSubCategoryApi";

const AddSubSubCategory = () => {
  const navigate = useNavigate();
  let formValue = useSelector((state) => state.subSubCategoryList.formValue);
  console.log(formValue);
  let subSubCategoryDetails = useSelector(
    (state) => state.subSubCategoryList.details
  );
  let dropdownSubCategoryList = useSelector(
    (state) => state.subSubCategoryList.dropdownSubCategoryList
  );
  let [id, setId] = useState("0");
  let subSubCategoryRef = useRef();

  const handleSubmit = async (e) => {
    e.preventDefault();
    let subSubCategory = subSubCategoryRef.value;
    if (!IsEmpty(formValue.subCategoryId)) {
      errorToast("Sub category is required");
    } else if (!IsEmpty(subSubCategoryRef)) {
      errorToast("Sub Sub-category name is required");
    } else {
      if (id !== null && id !== "0") {
        let result = await updateSubSubCategoryRequest(
          id,
          subSubCategory,
          formValue.subCategoryId
        );
        if (result) {
          navigate("/sub-sub-categories/list-sub-sub-categories");
          store.dispatch(resetDetails());
        }
      } else {
        let result = await createSubSubCategoryRequest(
          subSubCategory,
          formValue.subCategoryId
        );
        if (result) {
          navigate("/sub-sub-categories/list-sub-sub-categories");
        }
      }
    }
  };

  useEffect(() => {
    let params = new URLSearchParams(window.location.search);
    setId(params.get("id"));
    if (id !== null && id !== "0") {
      (async () => {
        await detailsSubSubCategoryRequest(id);
      })();
    }
    // add category field reset when user click update category but not update
    return () => {
      store.dispatch(resetDetails());
      store.dispatch(setFormValue({ Name: "subCategoryId", Value: "" }));
    };
  }, [id]);

  useEffect(() => {
    dropdownSubCategoryListRequest();
  }, []);

  return (
    <Box>
      <Paper sx={{ p: 3 }}>
        <Typography variant="h6" sx={{ mb: 2 }}>
          {id !== null && id !== "0"
            ? "Update Sub Sub-category"
            : "Add Sub Sub-category"}
        </Typography>
        <Box component="form" onSubmit={handleSubmit} accept="image/*">
          <Grid container spacing={3} sx={{ mb: 2 }}>
            <Grid item xs={12} md={6}>
              <MyFormControl fullWidth>
                <InputLabel id="subCategoryId">Sub category * </InputLabel>
                <Select
                  onChange={(e) =>
                    store.dispatch(
                      setFormValue({
                        Name: "subCategoryId",
                        Value: e.target.value,
                      })
                    )
                  }
                  labelId="subCategoryId"
                  id="subCategoryId"
                  value={formValue.subCategoryId || ""}
                  label="subCategoryId"
                >
                  {dropdownSubCategoryList.map((item, index) => (
                    <MenuItem
                      key={index}
                      value={item._id}
                      style={{ textTransform: "uppercase" }}
                    >
                      {item.name}
                    </MenuItem>
                  ))}
                </Select>
              </MyFormControl>
            </Grid>

            <Grid item xs={12} md={6}>
              <MyTextField
                inputRef={(input) => (subSubCategoryRef = input)}
                fullWidth
                id="subsubCategory"
                label="Sub Sub-category Name"
                type="text"
                key={Math.random()}
                defaultValue={
                  subSubCategoryDetails.length > 0
                    ? subSubCategoryDetails[0].name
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

export default AddSubSubCategory;
