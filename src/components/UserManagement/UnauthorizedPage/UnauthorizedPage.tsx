import React from "react";
import { useNavigate } from "react-router-dom";
import { Typography } from "@mui/material";
import { makeStyles } from "tss-react/mui";
import unothorizedicon from "../../..//shared/UserPhotos/erroriconv.png";
import Avatar from "@mui/material/Avatar";
import LoginIcon from "@mui/icons-material/Login";
import { Grid, Button } from "@mui/material";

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
  paper: {
    backgroundColor: "rgba(0, 0, 0, 0)",
  },

  titleIcon: {
    backgroundColor: theme.palette.secondary.light,
    color: theme.palette.secondary.main,
    "&:hover": {
      backgroundColor: theme.palette.secondary.light,
      cursor: "default",
    },
    "& .MuiSvgIcon-root": {
      fontSize: "6rem",
    },
  },
}));

const Unauthorized = ({ ...props }) => {
  const navigate = useNavigate();
  const goBack = () => navigate("/");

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
            No Authorization Found
          </Typography>
          <Typography variant="h6" id="subtitlemessage">
            this page is not publicly available
          </Typography>
          <Typography variant="h6" id="txtmessage">
            to access it please login first
          </Typography>
          <Grid className="buttonholderform">
            <Button
              startIcon={<LoginIcon />}
              variant="contained"
              color="error"
              className="errorpagebut"
              onClick={goBack}
            >
              Login
            </Button>
          </Grid>
        </Grid>
      </Grid>
    </div>
  );
};

export default Unauthorized;
