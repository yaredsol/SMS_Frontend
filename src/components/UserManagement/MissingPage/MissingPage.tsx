import { Link, useNavigate, useLocation } from "react-router-dom";
import React, { useState } from "react";
import { Typography, Button, IconButton } from "@mui/material";
import { makeStyles } from "tss-react/mui";
import { Grid } from "@mui/material";
import LoginIcon from "@mui/icons-material/Login";
import unothorizedicon from "../../../shared/UserPhotos/erroriconv.png";
import Avatar from "@mui/material/Avatar";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
const useStyles = makeStyles<any>()((theme) => ({
  root: {
    margin: theme.spacing(0.5),
  },
  label: {
    textTransform: "none",
  },
  typographyTitle: {
    fontSize: "2.3rem",
  },
  typographySubTitle: {
    fontSize: "1rem",
  },
  dialogContent: {
    textAlign: "center",
  },
}));

const Missing = ({ ...props }) => {
  const navigate = useNavigate();
  const goBack = () => {
    localStorage.removeItem("user");
    localStorage.removeItem("token");
    localStorage.removeItem("refreshToken");
    navigate("/");
  };
  const goBackHome = () => {
    navigate("/home");
  };

  return (
    <div className="messageref">
      <Grid className="notifyorder">
        <Grid item xs={4} className="unacuthoricon">
          <Grid>
            <Avatar
              className="unauthlogo"
              alt="UnAuthorized Access"
              src={unothorizedicon}
            />
          </Grid>
        </Grid>
        <Grid item xs={8} className="unacuthordesc">
          <Typography
            id="message"
            variant="h1"
            component="div"
            color="red"
            gutterBottom
          >
            404
          </Typography>
          <Typography variant="h3" color="red" id="titlemessage">
            PAGE NOT FOUND
          </Typography>
          <Typography variant="h6" id="subtitlemessage">
            The page you are looking for might have been removed
          </Typography>
          <Typography variant="h6" id="txtmessage">
            had its name changed or is temporarily unavailable.
          </Typography>
          <Grid className="buttonholderform">
            <Button
              id="back"
              color="error"
              startIcon={<ArrowBackIcon />}
              className="errorpagebut"
              onClick={goBack}
              variant="outlined"
            >
              Go To Login
            </Button>
            <Button
              id="goHome"
              onClick={goBackHome}
              color="error"
              startIcon={<LoginIcon />}
              className="errorpagebut"
              variant="outlined"
            >
              Go Home
            </Button>
          </Grid>
        </Grid>
      </Grid>
    </div>
  );
};

export default Missing;
