import React, { useRef } from "react";
import Box from "@mui/material/Box";
import { getUserData } from "../../utils/sessionHelper/sessionHelper";
import Paper from "@mui/material/Paper";
import { Button, Divider, Grid } from "@mui/material";
import { updateUserInfo } from "../../APIRequest/userApi";
import { getBase64 } from "../../utils/formValidation/formValidation";
import { useSelector } from "react-redux";
import { MyTextField } from "../common/myComponents/myTextField";
import { useNavigate } from "react-router-dom";

const Profile = () => {
  const navigate = useNavigate();
  let mode = useSelector((state) => state.settings.mode);

  let emailRef,
    firstNameRef,
    lastNameRef,
    userImgRef,
    mobileRef,
    userImgView = useRef();

  const convertImgToBase64 = () => {
    let userInputImg = userImgRef.files[0];
    getBase64(userInputImg).then((base64Data) => {
      userImgView.src = base64Data;
    });
  };
  const handleSubmit = async (e) => {
    e.preventDefault();
    let email = emailRef.value;
    let firstName = firstNameRef.value;
    let lastName = lastNameRef.value;
    let images = userImgRef.files[0];
    let mobile = mobileRef.value;
    let result = await updateUserInfo(
      getUserData()._id || getUserData().id,
      email,
      firstName,
      lastName,
      mobile,
      images
    );
    if (result) {
      window.location.href = "/";
    }
  };
  return (
    <Paper square elevation={1} sx={{ p: 4 }}>
      <Box>
        <img
          style={{ width: "150px", height: "150px", borderRadius: "50%" }}
          ref={(input) => (userImgView = input)}
          src={
            getUserData()?.photo?.length > 0
              ? getUserData()?.photo[0]?.secure_url
              : null
          }
          alt="user img"
        />
        <Box>
          <MyTextField
            id="file"
            variant="outlined"
            type="file"
            onChange={convertImgToBase64}
            inputRef={(input) => (userImgRef = input)}
          />
        </Box>
        <Divider sx={{ py: 2, borderColor: "#c4c4c4" }} />
      </Box>
      <Box component="form" onSubmit={handleSubmit} noValidate sx={{ mt: 4 }}>
        <Grid container spacing={2}>
          <Grid item xs={12} sm={6}>
            <MyTextField
              inputRef={(input) => (emailRef = input)}
              fullWidth
              id="email"
              label="Email"
              type="email"
              value={getUserData()?.email}
              InputProps={{
                readOnly: true,
                className: "textField-dark-mode",
              }}
              style={
                mode === "light"
                  ? { backgroundColor: "#263238" }
                  : { backgroundColor: "#eee" }
              }
            />
          </Grid>
          <Grid item xs={12} sm={6}>
            <MyTextField
              inputRef={(input) => (firstNameRef = input)}
              fullWidth
              id="firstName"
              label="First Name"
              type="text"
              defaultValue={getUserData()?.firstName}
            />
          </Grid>
          <Grid item xs={12} sm={6}>
            <MyTextField
              inputRef={(input) => (lastNameRef = input)}
              fullWidth
              id="lastName"
              label="Last Name"
              type="text"
              defaultValue={getUserData()?.lastName}
            />
          </Grid>
          <Grid item xs={12} sm={6}>
            <MyTextField
              inputRef={(input) => (mobileRef = input)}
              fullWidth
              id="mobile"
              label="Mobile"
              type="text"
              defaultValue={getUserData()?.mobile || getUserData()?.phone}
            />
          </Grid>
          <Grid item xs={12} sm={6}>
            <Button type="submit" variant="contained">
              Save
            </Button>
          </Grid>
        </Grid>
      </Box>
    </Paper>
  );
};

export default Profile;
