import React from 'react'
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Typography,
  Button,
  IconButton,
} from '@mui/material'
import { makeStyles } from 'tss-react/mui'
import NotListedLocationIcon from '@material-ui/icons/NotListedLocation'
import Info from '@material-ui/icons/Info'

const useStyles = makeStyles<any>()((theme) => ({
  root: {
    margin: theme.spacing(0.5),
  },
  label: {
    textTransform: 'none',
  },
  dialog: {
    padding: theme.spacing(2),
    position: 'absolute',
    top: theme.spacing(5),
  },
  dialogTitle: {
    textAlign: 'center',
  },
  dialogContent: {
    textAlign: 'center',
  },
  dialogAction: {
    justifyContent: 'center',
  },
  titleIcon: {
    color: theme.palette.error.main,
    '&:hover': {
      cursor: 'default',
    },
    '& .MuiSvgIcon-root': {
      fontSize: '5rem',
    },
  },
}))
const ConfirmationDialogForExamRoomRequest = ({ ...props }) => {
  const { classes, cx } = useStyles(props)

  const { confirmDialog, setConfirmDialog } = props
  return (
    <Dialog open={confirmDialog.isOpen} classes={{ paper: classes.dialog }}>
      {confirmDialog.havePrevRequest == false && (
        <DialogTitle className={classes.dialogTitle}>
          <IconButton disableRipple className={classes.titleIcon}>
            <NotListedLocationIcon />
          </IconButton>
        </DialogTitle>
      )}
      {confirmDialog.havePrevRequest == true && (
        <DialogTitle className={classes.dialogTitle}>
          <IconButton disableRipple className={classes.titleIcon}>
            <Info />
          </IconButton>
        </DialogTitle>
      )}
      <DialogContent className={classes.dialogContent}>
        <Typography variant="h6" style={{ fontSize: 20 }}>
          {confirmDialog.title}
        </Typography>
        <Typography variant="h6" style={{ fontSize: 15, marginTop: 20 }}>
          {confirmDialog.subTitle}
        </Typography>
      </DialogContent>
      {confirmDialog.havePrevRequest == false && (
        <DialogActions className={classes.dialogAction}>
          <Button
            variant="contained"
            color="error"
            classes={{ root: classes.root }}
            onClick={confirmDialog.onConfirm}
          >
            Yes
          </Button>
          <Button
            variant="contained"
            color="primary"
            classes={{ root: classes.root }}
            onClick={() =>
              setConfirmDialog({ ...confirmDialog, isOpen: false })
            }
          >
            No
          </Button>
        </DialogActions>
      )}
      {confirmDialog.havePrevRequest == true && (
        <DialogActions className={classes.dialogAction}>
          <Button
            variant="contained"
            color="primary"
            classes={{ root: classes.root }}
            onClick={() =>
              setConfirmDialog({ ...confirmDialog, isOpen: false })
            }
          >
            Ok
          </Button>
        </DialogActions>
      )}
    </Dialog>
  )
}
export default ConfirmationDialogForExamRoomRequest
