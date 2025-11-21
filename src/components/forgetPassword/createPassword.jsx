import React, { useRef } from "react";
import Container from "@mui/material/Container";
import Avatar from "@mui/material/Avatar";
import Typography from "@mui/material/Typography";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import TextField from "@mui/material/TextField";
import CssBaseline from "@mui/material/CssBaseline";
import LockOutlinedIcon from "@mui/icons-material/LockOutlined";
import CopyRight from "../common/copyRight";
import { getOtp, getUserEmail } from "../../utils/sessionHelper/sessionHelper";
import { errorToast } from "../../utils/notificationAlert/notificationAlert";
import {
  IsEmpty,
  IsPasswordLength,
} from "../../utils/formValidation/formValidation";
import { createNewPassword } from "../../APIRequest/userApi";
import { useNavigate } from "react-router-dom";

const CreatePassword = () => {
  const navigate = useNavigate();
  let passwordRef,
    confirmPasswordRef = useRef();
  const handleSubmit = async (e) => {
    e.preventDefault();
    let password = passwordRef.value;
    let confirmPassword = confirmPasswordRef.value;
    if (!IsEmpty(password)) {
      errorToast("Password is requred");
    } else if (!IsPasswordLength(password)) {
      errorToast("Password must be at least 6 characters");
    } else if (password !== confirmPassword) {
      errorToast("Confirm password is not match!");
    } else {
      let result = await createNewPassword(getUserEmail(), getOtp(), password);
      if (result) {
        navigate("/login");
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
          Create new password
        </Typography>
        <Box component="form" onSubmit={handleSubmit} noValidate sx={{ mt: 1 }}>
          <TextField
            InputProps={{
              readOnly: true,
            }}
            margin="normal"
            required
            fullWidth
            id="email"
            label="Email Address"
            name="email"
            value={getUserEmail()}
          />
          <TextField
            inputRef={(input) => (passwordRef = input)}
            margin="normal"
            required
            fullWidth
            name="password"
            label="Password"
            type="password"
            id="password"
          />
          <TextField
            inputRef={(input) => (confirmPasswordRef = input)}
            margin="normal"
            required
            fullWidth
            name="confirmPassword"
            label="Confirm Password"
            type="password"
            id="confirmPassword"
          />
          <Button
            type="submit"
            fullWidth
            variant="contained"
            sx={{ mt: 3, mb: 2 }}
          >
            Create
          </Button>
        </Box>
        <CopyRight sx={{ mt: 2 }} />
      </Box>
    </Container>
  );
};

export default CreatePassword;
