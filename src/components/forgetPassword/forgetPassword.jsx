import React, { useRef } from "react";
import Avatar from "@mui/material/Avatar";
import Box from "@mui/material/Box";
import Container from "@mui/material/Container";
import LockOutlinedIcon from "@mui/icons-material/LockOutlined";
import Typography from "@mui/material/Typography";
import { Button, Grid, TextField } from "@mui/material";
import { IsEmpty, IsEmail } from "../../utils/formValidation/formValidation";
import { errorToast } from "../../utils/notificationAlert/notificationAlert";
import { sendOtpEmailForForgetPassword } from "../../APIRequest/userApi";
import { useNavigate } from "react-router-dom";

const ForgetPassword = () => {
  const navigate = useNavigate();
  let emailRef = useRef();
  const handleSubmit = async (e) => {
    e.preventDefault();
    let email = emailRef.value;
    if (!IsEmpty(email)) {
      errorToast("Email is required");
    } else if (!IsEmail(email)) {
      errorToast("Invalid Email");
    } else {
      let result = await sendOtpEmailForForgetPassword(email);
      if (result) {
        navigate("/verify-otp");
      }
    }
  };
  return (
    <Container component="main" maxWidth="md">
      <Box
        sx={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          marginTop: 8,
        }}
      >
        <Avatar sx={{ m: 1, bgcolor: "secondary.main" }}>
          <LockOutlinedIcon />
        </Avatar>
        <Typography component="h1" variant="h5">
          Forget password
        </Typography>
        <Box component="form" onSubmit={handleSubmit} noValidate sx={{ mt: 2 }}>
          <Grid container spacing={2}>
            <Grid item xs={12}>
              <TextField
                inputRef={(input) => (emailRef = input)}
                name="email"
                required
                fullWidth
                id="email"
                label="Email Address"
              />
            </Grid>
            <Grid item>
              <Button type="submit" fullWidth variant="contained">
                Next
              </Button>
            </Grid>
          </Grid>
        </Box>
      </Box>
    </Container>
  );
};

export default ForgetPassword;
