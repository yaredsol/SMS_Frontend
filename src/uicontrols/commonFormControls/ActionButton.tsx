import React, { useState } from 'react'
import Button from '@mui/material/Button'
// import { makeStyles } from "@mui/styles";
import { makeStyles } from 'tss-react/mui'

const useStyles = makeStyles<any>()((theme, { color }) => ({
  root: {
    minWidth: 0,
    margin: theme.spacing(0.5),
    color,
    '&:hover': {
      backgroundColor: theme.palette.error.main,
    },
  },
  secondary: {
    backgroundColor: theme.palette.secondary.light,
    '& .MuiButton-label': {
      color: theme.palette.secondary.main,
    },
  },
  success: {
    backgroundColor: theme.palette.success.light,
    '& .MuiButton-label': {
      color: theme.palette.success.main,
    },
  },
}))

const ActionButton = ({ ...props }) => {
  const { className, children, onClick } = props
  // const { className } = props;
  const [color, setColor] = useState<'error' | 'red' | any>('red')

  const { classes, cx } = useStyles({ color })

  // const classes = useStyles();

  return (
    <>
      <Button className={`${classes.root} `} onClick={onClick}>
        {children}
      </Button>
    </>
  )
}

export default ActionButton
