import React, { useRef } from "react";
import Avatar from "@mui/material/Avatar";
import Box from "@mui/material/Box";
import Container from "@mui/material/Container";
import LockOutlinedIcon from "@mui/icons-material/LockOutlined";
import Typography from "@mui/material/Typography";
import { Button } from "@mui/material";
import ReactCodeInput from "react-code-input";
import CopyRight from "../common/copyRight";
import { verifyOtp } from "../../APIRequest/userApi";
import { getUserEmail } from "../../utils/sessionHelper/sessionHelper";
import { useNavigate } from "react-router-dom";

const OtpVerify = () => {
  const navigate = useNavigate();
  let email = getUserEmail();
  let otpRef = useRef();
  const handleSubmit = async (e) => {
    e.preventDefault();
    let result = await verifyOtp(email, otpRef.state.value);
    if (result) {
      navigate("/create-password");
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
          OTP verification
        </Typography>
        <Box component="form" onSubmit={handleSubmit} noValidate sx={{ mt: 2 }}>
          <Box sx={{ display: "flex", flexDirection: "column" }}>
            <ReactCodeInput
              type="number"
              fields={6}
              ref={(input) => (otpRef = input)}
            />

            <Box sx={{ pt: 2 }}>
              <Button
                sx={{ maxWidth: "90px" }}
                type="submit"
                fullWidth
                variant="contained"
              >
                Verify
              </Button>
            </Box>
          </Box>
        </Box>
        <CopyRight sx={{ mt: 5 }} />
      </Box>
    </Container>
  );
};

export default OtpVerify;
