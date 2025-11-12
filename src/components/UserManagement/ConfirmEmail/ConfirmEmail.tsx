import * as React from 'react'
import Box from '@mui/material/Box'
import Card from '@mui/material/Card'
import CardActions from '@mui/material/CardActions'
import CardContent from '@mui/material/CardContent'
import Button from '@mui/material/Button'
import Typography from '@mui/material/Typography'
import { connect } from 'react-redux'
import userPhoto from '../../../shared/UserPhotos/KDHLogo.jpg'
import Avatar from '@mui/material/Avatar'
import { Paper, Grid, TextField, Stack } from '@mui/material'
import { useState } from 'react'

const ConfirmEmail = () => {
  return (
    <div className="forgpascontainer">
      <Paper elevation={12} className="confirmpaspaper">
        <div className="logoholdeconfemail">
          <Avatar className="achprlogofpas" alt="SMS " src={userPhoto} />
        </div>
        <div className="cofirmemailbody">
          <Typography
            sx={{ fontSize: 20, textAlign: 'center' }}
            color="text.secondary"
          >
            Your Account has been Successfully Registered. To Complete the
            process you have to verify it, Please Check Your Email.
          </Typography>
        </div>
      </Paper>
    </div>
  )
}
const confirmEmailPage = connect()(ConfirmEmail)
export { confirmEmailPage as ConfirmEmail }
