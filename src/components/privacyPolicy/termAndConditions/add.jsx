import React, { useEffect, useRef, useState } from "react";
import Box from "@mui/material/Box";
import Grid from "@mui/material/Grid";
import { MyTextField } from "../../common/myComponents/myTextField";
import Paper from "@mui/material/Paper";
import { Button, Typography } from "@mui/material";
import { useSelector } from "react-redux";
import store from "../../../redux/store";
import {
  resetDetails,
  resetFormValue,
  setFormValue,
} from "../../../redux/features/privacyPolicy/privacyPolicySlice";
import { IsEmpty } from "../../../utils/formValidation/formValidation";
import {
  errorToast,
  successToast,
  warningToast,
} from "../../../utils/notificationAlert/notificationAlert";

import { useNavigate } from "react-router-dom";
import ReactQuill from "react-quill";
import {
  addTermAndConditionsPrivacyPolicyRequest,
  detailsTermAndConditionsPrivacyPolicyRequest,
  updateTermAndConditionsPrivacyPolicyRequest,
} from "../../../APIRequest/privacyPolicy/termAndConditionsApi";

let modules = {
  toolbar: [
    [{ header: [1, 2, 3, false] }],
    ["bold", "italic", "underline", "strike", "blockquote"],
    [
      { list: "ordered" },
      { list: "bullet" },
      { indent: "-1" },
      { indent: "+1" },
    ],
    ["link", "image"],
    ["clean"],
    [{ align: [] }],
    [{ color: [] }, { background: [] }],
    [{ size: [] }],
  ],
};

const Add = () => {
  const navigate = useNavigate();
  let [id, setId] = useState("");
  const { list, details, formValue } = useSelector(
    (state) => state.privacyPolicy
  );

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!IsEmpty(formValue) || formValue === "<p><br></p>") {
      warningToast("description is required.");
    } else {
      let result;
      if (id !== null && id !== "0") {
        result = await updateTermAndConditionsPrivacyPolicyRequest(
          id,
          formValue
        );
      } else {
        result = await addTermAndConditionsPrivacyPolicyRequest(formValue);
      }
      if (result) {
        navigate("/privacy-policy/list-term-and-conditions-privacy-policy");
        store.dispatch(resetFormValue());
        store.dispatch(resetDetails());
      }
    }
  };

  useEffect(() => {
    let params = new URLSearchParams(window.location.search);
    setId(params.get("id"));
    if (id) {
      detailsTermAndConditionsPrivacyPolicyRequest(id);
    }
  }, [id]);

  return (
    <Box>
      <Paper sx={{ p: 3 }}>
        <Typography variant="h6" sx={{ mb: 2 }}>
          {id ? "Update Term & Conditions" : "Add Term & Conditions"}
        </Typography>

        <Box component="form" onSubmit={handleSubmit}>
          <Grid container spacing={3} sx={{ mb: 2 }}>
            <Grid item xs={12}>
              <Typography
                variant="overline"
                sx={{ border: "1px solid #ccc", display: "inline" }}
              >
                Description
              </Typography>{" "}
              *
              <ReactQuill
                modules={modules}
                theme="snow"
                value={formValue}
                onChange={(value) => store.dispatch(setFormValue(value))}
              />
            </Grid>
          </Grid>
          <Box sx={{ display: "flex", justifyContent: "flex-end" }}>
            <Button type="submit" variant="contained">
              Save Change
            </Button>
          </Box>
        </Box>
      </Paper>
    </Box>
  );
};

export default Add;
