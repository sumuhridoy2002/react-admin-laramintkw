import React, { useEffect, useState } from "react";
import {
  getUserDetailsByAdminRequest,
  userUpdateByAdminRequest,
} from "../../APIRequest/userApi";
import { useSelector } from "react-redux";
import Paper from "@mui/material/Paper";
import Select from "@mui/material/Select";
import Box from "@mui/material/Box";
import Grid from "@mui/material/Grid";
import { MyTextField } from "../common/myComponents/myTextField";
import { MyFormControl } from "../common/myComponents/myFormControl";
import Button from "@mui/material/Button";
import InputLabel from "@mui/material/InputLabel";
import MenuItem from "@mui/material/MenuItem";
import Typography from "@mui/material/Typography";
import {
  resetFormValue,
  setFormValue,
} from "../../redux/features/userAndAdmin/userAndAdminSlice";
import store from "../../redux/store";
import { useNavigate } from "react-router-dom";

const UpdateCustomer = () => {
  let navigate = useNavigate();
  let [id, setId] = useState("0");
  const userDetails = useSelector((state) => state.userAndAdmin.userDetails);
  const { role, isBlock } = useSelector(
    (state) => state.userAndAdmin.formValue
  );

  useEffect(() => {
    let params = new URLSearchParams(window.location.search);
    setId(params.get("id"));

    if (id !== null && id !== "0") {
      (async () => {
        await getUserDetailsByAdminRequest(id);
      })();
    }
    return () => {
      store.dispatch(resetFormValue());
    };
  }, [id]);

  const handleSubmit = async (e) => {
    e.preventDefault();

    let result = await userUpdateByAdminRequest(id, role, isBlock);
    if (result) {
      navigate("/admins/list-admin");
    }
  };
  return (
    <Box component="form" onSubmit={handleSubmit}>
      <Paper sx={{ p: 3 }}>
        <Box>
          <Typography variant="h5" sx={{ mb: 2 }}>
            Update Users
          </Typography>
        </Box>
        <Grid container spacing={3} sx={{ mb: 2 }}>
          <Grid item xs={12} md={4}>
            <MyTextField
              fullWidth
              id="name"
              variant="outlined"
              type="text"
              disabled
              //             value={
              //               userDetails
              //  ? userDetails?.firstName === undefined ? "" : userDetails?.firstName : userDetails?.lastName === undefined ? ""  : userDetails?.lastName
              //             }
              value={
                userDetails?.firstName === undefined ||
                userDetails?.lastName === undefined
                  ? ""
                  : userDetails.firstName + " " + userDetails.lastName
              }
            />
          </Grid>

          <Grid item xs={12} md={4}>
            <MyFormControl fullWidth>
              <InputLabel id="role">Role</InputLabel>
              <Select
                onChange={(e) =>
                  store.dispatch(
                    setFormValue({ Name: "role", Value: e.target.value })
                  )
                }
                labelId="role"
                id="role"
                value={role}
                label="Role"
              >
                <MenuItem value={"user"}>user</MenuItem>
                <MenuItem value={"admin"}>admin</MenuItem>
              </Select>
            </MyFormControl>
          </Grid>

          <Grid item xs={12} md={4}>
            <MyFormControl fullWidth>
              <InputLabel id="block">Block</InputLabel>
              <Select
                disabled
                onChange={(e) =>
                  store.dispatch(
                    setFormValue({ Name: "isBlock", Value: e.target.value })
                  )
                }
                labelId="block"
                id="block"
                value={isBlock}
                label="block"
              >
                <MenuItem value={"Yes"}>{"Yes"}</MenuItem>
                <MenuItem value={"No"}>{"No"}</MenuItem>
              </Select>
            </MyFormControl>
          </Grid>
        </Grid>
        <Box sx={{ display: "flex", justifyContent: "flex-end" }}>
          <Button type="submit" variant="contained">
            {id !== null && id !== "0" ? "Update" : "Create"}
          </Button>
        </Box>
      </Paper>
    </Box>
  );
};

export default UpdateCustomer;
