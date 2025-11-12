import React from "react";
import { Dialog, DialogTitle, DialogContent, Typography } from "@mui/material";
import Controls from "./commonFormControls/Controls";
import CloseIcon from "@mui/icons-material/Close";
import { makeStyles } from "tss-react/mui";
const useStyles = makeStyles<any>()((theme) => ({
  dialogWrapper: {
    padding: theme.spacing(2),
    position: "absolute",
    top: theme.spacing(5),
  },
  dialogTitle: {
    paddingRight: "0px",
  },
}));

export default function Popup({ ...props }) {
  const { title, children, openPopup, setOpenPopup } = props;
  const { classes } = useStyles({});

  return (
    <Dialog
      title={title}
      open={openPopup}
      maxWidth="lg"
      classes={{ paper: classes.dialogWrapper }}
    >
      <DialogTitle className={classes.dialogTitle}>
        <div style={{ display: "flex" }}>
          <Typography variant="h6" component="div" style={{ flexGrow: 1 }}>
            {title}
          </Typography>
          <Controls.ActionButton
            color="Error"
            onClick={() => {
              setOpenPopup(false);
            }}
          >
            <CloseIcon />
          </Controls.ActionButton>
        </div>
      </DialogTitle>
      <DialogContent dividers>{children}</DialogContent>
    </Dialog>
  );
}
