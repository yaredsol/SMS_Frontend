import * as React from 'react'
import Typography from '@mui/material/Typography'
import { connect } from 'react-redux'
import userPhoto from '../../../shared/UserPhotos/KDHLogo.jpg'
import Avatar from '@mui/material/Avatar'
import { Paper } from '@mui/material'

const ResetConfirmEmail = () => {
  return (
    <div className="forgpascontainer">
      <Paper elevation={12} className="confirmpaspaper">
        <div
          style={{
            display: 'flex',
            justifyContent: 'center', // Centers horizontally
            alignItems: 'center',
            paddingTop: '50px',
          }}
        >
          <img
            style={{
              width: '20%',
            }}
            src={userPhoto}
          ></img>
        </div>
        <div className="cofirmemailbody">
          <Typography
            sx={{ fontSize: 20, textAlign: 'center' }}
            color="text.secondary"
            gutterBottom
          >
            To Reset Your Password, Please Check Your Email.
          </Typography>
        </div>
      </Paper>
    </div>
  )
}
const resetConfirmEmailPage = connect()(ResetConfirmEmail)
export { resetConfirmEmailPage as ResetConfirmEmail }
