import * as React from 'react'
import IconButton from '@mui/material/IconButton'
import { styled } from '@mui/material/styles'
import Button from '@mui/material/Button'
import PhotoCamera from '@mui/icons-material/PhotoCamera'
import DeleteIcon from '@mui/icons-material/Delete'
import AlarmIcon from '@mui/icons-material/Alarm'
import AddShoppingCartIcon from '@mui/icons-material/AddShoppingCart'
import Stack from '@mui/material/Stack'
import SaveIcon from '@mui/icons-material/Save'
import CancelIcon from '@mui/icons-material/Cancel'

interface ButtonProps {
  id: string
  lable: string
  icon?: React.ReactNode
}

// OutlinedButtons

export const OutlinedsuccessButtons: React.FC<ButtonProps> = ({
  id,
  lable,
}) => {
  return (
    <Stack direction="row" spacing={2}>
      <Button variant="outlined" id={id} sx={{ mt: 3, ml: 1 }}>
        {lable}
      </Button>
    </Stack>
  )
}
export const OutlinedDisabledButtons: React.FC<ButtonProps> = ({
  id,
  lable,
}) => {
  return (
    <Stack direction="row" spacing={2}>
      <Button variant="outlined" disabled id={id}>
        {lable}
      </Button>
    </Stack>
  )
}
export const ContainedsuccessButtons: React.FC<ButtonProps> = ({
  id,
  lable,
}) => {
  return (
    <Stack direction="row" spacing={2}>
      <Button
        variant="contained"
        disabled
        id={id}
        color="primary"
        sx={{ mt: 3, ml: 1 }}
      >
        {lable}
      </Button>
    </Stack>
  )
}
export const ContainedButton: React.FC<ButtonProps> = ({ id, lable }) => {
  return (
    <Stack direction="row" spacing={2}>
      <Button variant="contained">{lable}</Button>
    </Stack>
  )
}
export const OutlinedRefButtons: React.FC<ButtonProps> = ({ id, lable }) => {
  return (
    <Stack direction="row" spacing={2}>
      <Button variant="outlined" id={id} href="#outlined-buttons">
        {lable}
      </Button>
    </Stack>
  )
}

// Button Icons
export const DeleteIconButtons = () => {
  return (
    <Stack direction="row" spacing={1}>
      <IconButton aria-label="delete">
        <DeleteIcon />
      </IconButton>
    </Stack>
  )
}

export const DisableDeleteIconButtons = () => {
  return (
    <Stack direction="row" spacing={1}>
      <IconButton aria-label="delete" disabled color="primary">
        <DeleteIcon />
      </IconButton>
    </Stack>
  )
}
export const AlarmIconButtons = () => {
  return (
    <Stack direction="row" spacing={1}>
      <IconButton color="secondary" aria-label="add an alarm">
        <AlarmIcon />
      </IconButton>
    </Stack>
  )
}

//Upload Icon Button

const Input = styled('input')({
  display: 'none',
})

export const FileUploadButton: React.FC<ButtonProps> = ({
  id,
  lable,
  icon,
}) => {
  return (
    <Stack direction="row" alignItems="center" spacing={2}>
      <label htmlFor="contained-button-file">
        <Input accept="/*" id="contained-button-file" multiple type="file" />
        <Button variant="contained" id={id} color="error" startIcon={icon}>
          {lable}
        </Button>
      </label>
    </Stack>
  )
}

export const PictureUploadButton: React.FC<ButtonProps> = ({
  id,
  lable,
  icon,
}) => {
  return (
    <Stack direction="row" alignItems="center" spacing={2}>
      <label htmlFor="Button">
        <Input accept="image/*" id={id} type="file" />
        <Button variant="contained" id={id} color="error" startIcon={icon}>
          {lable}
        </Button>
      </label>
    </Stack>
  )
}

export const IconContainedbutton: React.FC<ButtonProps> = ({
  id,
  lable,
  icon,
}) => {
  return (
    <Button variant="contained" id={id} color="error" startIcon={icon}>
      {lable}
    </Button>
  )
}
export const IconOutlinedbutton: React.FC<ButtonProps> = ({
  id,
  lable,
  icon,
}) => {
  return (
    <Button variant="outlined" id={id} color="primary" startIcon={icon}>
      {lable}
    </Button>
  )
}

export const TextButton: React.FC<ButtonProps> = ({ id, lable, icon }) => {
  return (
    <Stack direction="row" spacing={1}>
      <Button aria-label="add an alarm">{lable}</Button>
    </Stack>
  )
}
