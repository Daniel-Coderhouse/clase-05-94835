import React from "react";
import { Button } from "@mui/material";
import { useNavigate } from "react-router";

const Contact = () => {
  const navigate = useNavigate();

  return (
    <div>
      <h2>Contact</h2>
      <Button variant="contained" onClick={() => navigate("/")}>
        Back Home
      </Button>
    </div>
  );
};

export default Contact;
