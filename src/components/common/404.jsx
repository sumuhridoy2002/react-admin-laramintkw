import React from "react";
import { Box, Container, Typography } from "@mui/material";
import Grid2 from "@mui/material/Unstable_Grid2"; // Grid version 2
import NotFoundPageImage from "../../assets/img/404.jpg";
import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <Box
      sx={{
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        minHeight: "100vh",
      }}
    >
      <Container maxWidth="md">
        <Grid2 container spacing={2}>
          <Grid2 item sm={6}>
            <Typography variant="h1">404</Typography>
            <Typography variant="h6" sx={{ pb: 2 }}>
              The page you’re looking for doesn’t exist.
            </Typography>
            <Link
              to="/"
              style={{
                backgroundColor: "#ff007f",
                color: "#fff",
                padding: "10px",
                borderRadius: "5px",
                textDecoration: "none",
                overflow: "hidden",
                display: "block",
                paddingTop: "10px",
                textAlign: "center",
              }}
            >
              Back Home
            </Link>
          </Grid2>
          <Grid2 item sm={6}>
            <img
              src={NotFoundPageImage}
              alt="404 Not Found"
              style={{ width: "100%" }}
              height={250}
            />
          </Grid2>
        </Grid2>
      </Container>
    </Box>
  );
}
