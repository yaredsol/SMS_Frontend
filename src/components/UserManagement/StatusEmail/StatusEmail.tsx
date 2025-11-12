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

const StatusEmail = () => {
  return (
    <div className="forgpascontainer">
      <Paper elevation={12} className="confirmpaspaper">
        <div className="logoholdeconfemail">
          <Avatar className="achprlogofpas" alt="SMS " src={userPhoto} />
        </div>
        <div className="cofirmemailbody">
          <Typography
            sx={{ fontSize: 30, textAlign: 'center' }}
            color="text.secondary"
            gutterBottom
          >
            Your Application request has been Successfully sended. To Complete
            the process Please Check Your Email to check your application
            status,
          </Typography>
        </div>
      </Paper>
    </div>
  )
}
const statusEmailPage = connect()(StatusEmail)
export { statusEmailPage as StatusEmail }
