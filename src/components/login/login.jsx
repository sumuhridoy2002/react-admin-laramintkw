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
import CopyRight from "../common/copyRight";
import { Link } from "react-router-dom";
import { IsEmpty, IsEmail } from "../../utils/formValidation/formValidation";
import { loginRequest } from "../../APIRequest/userApi";
import { errorToast } from "../../utils/notificationAlert/notificationAlert";

const Login = () => {
  let emailRef,
    passwordRef = useRef();
  const handleSubmit = async (e) => {
    e.preventDefault();
    let email = emailRef.value;
    let password = passwordRef.value;
    if (!IsEmpty(email)) {
      errorToast("Email is required");
    } else if (!IsEmail(email)) {
      errorToast("Invalid email");
    } else if (!IsEmpty(password)) {
      errorToast("Password is required");
    } else {
      let result = await loginRequest(email, password);

      if (result) {
        window.location.href = "/";
      }
    }
  };

  return (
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
          Sign in
        </Typography>
        <Box component="form" onSubmit={handleSubmit} noValidate sx={{ mt: 1 }}>
          <TextField
            inputRef={(input) => (emailRef = input)}
            margin="normal"
            defaultValue={"admin@gmail.com"}
            required
            fullWidth
            id="email"
            label="Email Address"
            name="email"
            autoFocus
          />
          <TextField
            inputRef={(input) => (passwordRef = input)}
            margin="normal"
            required
            fullWidth
            defaultValue={"123456"}
            name="password"
            label="Password"
            type="password"
            id="password"
            autoComplete="current-password"
          />
          <FormControlLabel
            control={<Checkbox value="remember" color="primary" />}
            label="Remember me"
          />
          <Button
            type="submit"
            fullWidth
            variant="contained"
            sx={{ mt: 3, mb: 2 }}
          >
            Sign In
          </Button>

          <center style={{ paddingTop: "10px" }}>
            <Link to="/forget-password" style={{ textDecoration: "none" }}>
              Forgot password?
            </Link>
          </center>

          {/* <Grid item>
              <Box sx={{ pt: 3 }}>
                <Link to="/registration" style={{ textDecoration: "none" }}>
                  {"Don't have an account? Sign Up"}
                </Link>
              </Box>
            </Grid> */}
        </Box>
      </Box>
      <CopyRight sx={{ mt: 4, mb: 4 }} />
    </Container>
  );
};

export default Login;
