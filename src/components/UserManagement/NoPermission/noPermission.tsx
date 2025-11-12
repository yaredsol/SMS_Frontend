import React from "react";
import { useNavigate } from "react-router-dom";
import Slide from "@mui/material/Slide";
import { TransitionProps } from "@mui/material/transitions";
import { Typography } from "@mui/material";
import { makeStyles } from "tss-react/mui";
import Link from "@mui/material/Link";
import unothorizedicon from "../../../shared/UserPhotos/erroriconv.png";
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

const Transition = React.forwardRef(function Transition(
  props: TransitionProps & {
    children: React.ReactElement;
  },
  ref: React.Ref<unknown>
) {
  return <Slide direction="up" ref={ref} {...props} />;
});

const NoPermission = ({ ...props }) => {
  const navigate = useNavigate();

  const goBack = () => navigate("/");
  const {
    open,
    setOpen,
    buttonLable,
    message,
    data,
    title,
    subTitle,
    linkMessage,
    textLink1,
    textLink2,
  } = props;
  const { classes, cx } = useStyles(props);

  const handleClose = () => {
    setOpen(false);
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
            101
          </Typography>
          <Typography variant="h3" color="red" id="titlemessage">
            No Permission is Found
          </Typography>
          <Typography variant="h6" id="subtitlemessage">
            You don't have permission for this page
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

export default NoPermission;
