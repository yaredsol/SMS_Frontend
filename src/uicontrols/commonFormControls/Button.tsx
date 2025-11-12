import React from 'react'
import { Button as MuiButton } from '@mui/material'
import { makeStyles } from 'tss-react/mui'

const useStyles = makeStyles<any>()((theme) => ({
  root: {
    margin: theme.spacing(0.5),
  },
  label: {
    textTransform: 'none',
  },
}))

const Button = ({ ...props }) => {
  const { text, size, color, variant, onClick, ...other } = props
  const { classes } = useStyles(props)

  return (
    <MuiButton
      variant={variant || 'contained'}
      size={size || 'large'}
      color={color || 'primary'}
      onClick={onClick}
      {...other}
      classes={{ root: classes.root }}
    >
      {text}
    </MuiButton>
  )
}
export default Button
