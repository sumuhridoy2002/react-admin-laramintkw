import React, { useRef } from "react";
import Avatar from "@mui/material/Avatar";
import Button from "@mui/material/Button";
import CssBaseline from "@mui/material/CssBaseline";
import TextField from "@mui/material/TextField";
import FormControlLabel from "@mui/material/FormControlLabel";
import Checkbox from "@mui/material/Checkbox";
import Grid from "@mui/material/Grid";
import Box from "@mui/material/Box";
import LockOutlinedIcon from "@mui/icons-material/LockOutlined";
import Typography from "@mui/material/Typography";
import Container from "@mui/material/Container";
import { Link, useNavigate } from "react-router-dom";
import CopyRight from "../common/copyRight";
import { registrationRequest } from "../../APIRequest/userApi";
import {
  IsEmail,
  IsEmpty,
  IsMobileNumber,
  IsPasswordLength,
} from "../../utils/formValidation/formValidation";
import { errorToast } from "../../utils/notificationAlert/notificationAlert";

const Registration = () => {
  let navigate = useNavigate();
  let firstNameRef,
    lastNameRef,
    emailRef,
    passwordRef,
    confirmPasswordRef,
    mobileRef,
    termAndConditionsRef = useRef();

  const handleSubmit = async (e) => {
    e.preventDefault();
    let firstName = firstNameRef.value;
    let lastName = lastNameRef.value;
    let email = emailRef.value;
    let password = passwordRef.value;
    let confirmPassword = confirmPasswordRef.value;
    let mobile = mobileRef.value;
    let termAndConditions = termAndConditionsRef.checked;

    if (!IsEmpty(firstName)) {
      errorToast("First name is required");
    } else if (!IsEmpty(email)) {
      errorToast("Email is required");
    } else if (!IsEmail(email)) {
      errorToast("Invalid Email !");
    } else if (!IsEmpty(password)) {
      errorToast("Password is required");
    } else if (!IsPasswordLength(password)) {
      errorToast("password at least 6 characters");
    } else if (password !== confirmPassword) {
      errorToast("Confirm Password is not match!");
    } else if (!IsEmpty(mobile)) {
      errorToast("Mobile number is required");
    } else if (!IsMobileNumber(mobile)) {
      errorToast("Invalid Mobile Number!");
    } else if (termAndConditions !== true) {
      errorToast("Please agree term & conditions");
    } else {
      let result = await registrationRequest(
        firstName,
        lastName,
        email,
        password,
        mobile
      );
      if (result) {
        navigate("/login");
      }
    }
  };
  return (
    <>
      <Container component="main" maxWidth="xs">
        <CssBaseline />
        <Box
          sx={{
            marginTop: 8,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
          }}
        >
          <Avatar sx={{ m: 1, bgcolor: "secondary.main" }}>
            <LockOutlinedIcon />
          </Avatar>
          <Typography component="h1" variant="h5">
            Sign up
          </Typography>
          <Box
            component="form"
            noValidate
            onSubmit={handleSubmit}
            sx={{ mt: 3 }}
          >
            <Grid container spacing={2}>
              <Grid item xs={12} sm={6}>
                <TextField
                  inputRef={(input) => (firstNameRef = input)}
                  autoComplete="given-name"
                  name="firstName"
                  required
                  fullWidth
                  id="firstName"
                  label="First Name"
                  autoFocus
                />
              </Grid>
              <Grid item xs={12} sm={6}>
                <TextField
                  inputRef={(input) => (lastNameRef = input)}
                  fullWidth
                  id="lastName"
                  label="Last Name"
                  name="lastName"
                  autoComplete="family-name"
                />
              </Grid>
              <Grid item xs={12}>
                <TextField
                  inputRef={(input) => (emailRef = input)}
                  required
                  fullWidth
                  id="email"
                  label="Email Address"
                  name="email"
                  autoComplete="email"
                />
              </Grid>
              <Grid item xs={12}>
                <TextField
                  inputRef={(input) => (passwordRef = input)}
                  required
                  fullWidth
                  name="password"
                  label="Password"
                  type="password"
                  id="password"
                  autoComplete="new-password"
                />
              </Grid>
              <Grid item xs={12}>
                <TextField
                  inputRef={(input) => (confirmPasswordRef = input)}
                  required
                  fullWidth
                  name="confirmPassword"
                  label="Confirm Password"
                  type="password"
                  id="confirmPassword"
                  autoComplete="false"
                />
              </Grid>
              <Grid item xs={12}>
                <TextField
                  inputRef={(input) => (mobileRef = input)}
                  required
                  fullWidth
                  id="mobile"
                  label="Mobile"
                  name="mobile"
                  autoComplete="mobile"
                />
              </Grid>
              <Grid item xs={12}>
                <FormControlLabel
                  control={
                    <Checkbox
                      inputRef={(input) => (termAndConditionsRef = input)}
                      color="primary"
                    />
                  }
                  label="I agree to the Terms and Conditions."
                />
              </Grid>
            </Grid>
            <Button
              type="submit"
              fullWidth
              variant="contained"
              sx={{ mt: 3, mb: 2 }}
            >
              Sign Up
            </Button>
            <Grid container justifyContent="flex-end">
              <Grid item>
                <Box sx={{ pt: 2 }}>
                  <Link to="/login" style={{ textDecoration: "none" }}>
                    Already have an account? Sign in
                  </Link>
                </Box>
              </Grid>
            </Grid>
          </Box>
        </Box>
        <CopyRight sx={{ mt: 4 }} />
      </Container>
    </>
  );
};

export default Registration;
