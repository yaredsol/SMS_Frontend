import React from "react";
import { useNavigate } from "react-router-dom";
import { Typography } from "@mui/material";
import unothorizedicon from "../../../shared/UserPhotos/erroriconv.png";
import Avatar from "@mui/material/Avatar";
import LoginIcon from "@mui/icons-material/Login";
import { Grid, Button } from "@mui/material";

const UnauthorizedPrivilage = ({ ...props }) => {
  const navigate = useNavigate();

  const goBack = () => navigate("/home");
  const goLogin = () => navigate("/");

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
            401
          </Typography>
          <Typography variant="h3" color="red" id="titlemessage">
            No Authorization Privilege is Found
          </Typography>
          <Typography variant="h6" id="subtitlemessage">
            You don't have permission for this page
          </Typography>
          <Grid className="buttonholderform">
            <Button
              startIcon={<LoginIcon />}
              variant="outlined"
              color="error"
              className="errorpagebut"
              onClick={goLogin}
            >
              Login
            </Button>
          </Grid>
        </Grid>
      </Grid>
    </div>
  );
};

export default UnauthorizedPrivilage;
