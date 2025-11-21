import React from "react";
import Typography from "@mui/material/Typography";
import { Link } from "react-router-dom";
const CopyRight = (props) => {
  return (
    <Typography
      variant="body2"
      color="text.secondary"
      align="center"
      {...props}
    >
      {"Copyright © "}
      <a color="inherit" href="https://laramintkw.com" target="_blank">
        laramintkw
      </a>{" "}
      {new Date().getFullYear()}
      {"."}
    </Typography>
  );
};

export default CopyRight;
