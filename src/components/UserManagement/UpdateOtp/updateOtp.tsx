import React, { useState } from 'react'
import { Link, useNavigate, useLocation } from 'react-router-dom'
import { connect } from 'react-redux'
import * as actionCreators from '../../../state/actionCreators/roleManagementActions'
import Notification from '../../../uicontrols/Notification'
import { Paper, Button } from '@mui/material'
import {
  Typographyh5,
  Typographyh6,
} from '../../../uicontrols/Typography/Typography'
import userPhoto from '../../../shared/UserPhotos/KDHLogo.jpg'
import Avatar from '@mui/material/Avatar'
import { userService } from '../../../shared/auth/user-services'
import { userServiceOther } from '../../../_services'

const UpdateOtp = ({ ...props }) => {
  const typographydata = {
    data: 'Two Ways Factor Authentication',
  }
  const user = userService.currentUser
  const navigate = useNavigate()
  const [isEnableLoading, setIsEnableLoading] = useState(false)
  const [isDisableLoading, setIsDisableLoading] = useState(false)
  const [notify, setNotify] = useState({
    isOpen: false,
    message: '',
    type: '',
  })

  const onSuccess = () => {
    setNotify({
      isOpen: true,
      message: 'Success Alert:- Your Otp Updated Successfully !',
      type: 'primary',
    })
    setTimeout(() => {
      if (userServiceOther.userValue) {
        userServiceOther.logout()
        localStorage.removeItem('user')
        localStorage.removeItem('refreshToken')
        localStorage.removeItem('token')
        navigate('/')
      }
    }, 2000)
  }
  const onUpdateError = (action: any) => {
    setNotify({
      isOpen: true,
      message: action,
      type: 'error',
    })
    setTimeout(() => {
      setIsEnableLoading(false)
      setIsDisableLoading(false)
    }, 2000)
  }

  return (
    <div className="updateotpholder">
      <Paper elevation={8} className="forgpaspaper">
        <Avatar className="achprlogofpas" alt="SMS" src={userPhoto} />
        <div className="typography">
          <Typographyh5 data={typographydata.data} />
        </div>
        <div className="updateotpbuttonholder">
          {user.requiresOtp == false && (
            <Button
              color="primary"
              fullWidth
              type="submit"
              className="btn btn-success"
              onClick={() => {
                setIsEnableLoading(true)
                props.updateRequiredOtp(onSuccess, onUpdateError)
              }}
              disabled={isEnableLoading}
            >
              {isEnableLoading ? 'Enabling...' : 'Click Here to Enable OTP'}
            </Button>
          )}
          {user.requiresOtp == true && (
            <Button
              color="primary"
              fullWidth
              type="submit"
              className="btn btn-success"
              onClick={() => {
                setIsDisableLoading(true)
                props.updateRequiredOtp(onSuccess, onUpdateError)
              }}
              disabled={isDisableLoading}
            >
              {isDisableLoading ? 'Disabling...' : 'Click Here to Disable OTP'}
            </Button>
          )}
        </div>
      </Paper>
      <Notification notify={notify} setNotify={setNotify} />
    </div>
  )
}

const mapStateToProps = (state: any) => ({
  userState: state.ROLE_MANAGEMENT_REDUCER.userState,
  totalUser: state.ROLE_MANAGEMENT_REDUCER.totalUser,
})

const mapActionsToProps = {
  updateRequiredOtp: actionCreators.updateRequiredOtp,
}

const connectedResetPasswordPage = connect(
  mapStateToProps,
  mapActionsToProps
)(UpdateOtp)
export { connectedResetPasswordPage as UpdateOtp }
