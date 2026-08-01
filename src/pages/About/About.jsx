import React from "react";
import { Button } from "@mui/material";
import { useNavigate } from "react-router";

const About = () => {
  const navigate = useNavigate();

  return (
    <div>
      <h2>About</h2>
      <Button variant="contained" onClick={() => navigate("/")}>
        Back Home
      </Button>
    </div>
  );
};

export default About;
