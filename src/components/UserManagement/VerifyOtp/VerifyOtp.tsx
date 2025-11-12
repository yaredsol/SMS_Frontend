import React, { useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { Formik, Field, Form, ErrorMessage } from 'formik'
import * as Yup from 'yup'
import { connect } from 'react-redux'
import { userServiceOther } from '../../../_services'
import { userActions } from '../../../state/actionCreators/userActions'
import { Paper, Grid, Button, Link } from '@mui/material'
import { Typographyh5 } from '../../../uicontrols/Typography/Typography'
import userPhoto from '../../../shared/UserPhotos/KDHLogo.jpg'
import Avatar from '@mui/material/Avatar'
import Notification from '../../../uicontrols/Notification'
import { userStorageService } from '../../../shared/service/user-storage-services'

const VerifyOtp = ({ ...props }) => {
  const navigate = useNavigate()
  const { state }: any = useLocation()
  const [isLoading, setIsLoading] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const initialValues = {
    otpCode: '',
  }
  const user = userStorageService.getCurrentUser()
  const validationSchema = Yup.object().shape({
    otpCode: Yup.string().required('OtpCode is required'),
  })
  const typographydata = {
    data: 'Otp Code',
  }
  const [notify, setNotify] = useState({
    isOpen: false,
    message: '',
    type: '',
  })

  const onLoginSuccess = () => {
    setNotify({
      isOpen: true,
      message: 'Login Successfully!',
      type: 'primary',
    })
    setTimeout(() => {
      setIsLoading(false)
      navigate('/home')
    }, 1000)
  }

  const onResentSuccess = (action: any) => {
    setNotify({
      isOpen: true,
      message: action,
      type: 'primary',
    })
    setTimeout(() => {}, 1000)
  }

  const onOtpError = (action: any) => {
    setNotify({
      isOpen: true,
      message: action,
      type: 'error',
    })
    setTimeout(() => {
      setIsLoading(false)
    }, 1000)
  }

  //@ts-expect-error
  function onSubmit({ otpCode }, { setSubmitting }) {
    userServiceOther
      .verifyOtp(otpCode)
      .then((res: any) => {
        const user = state.user
        localStorage.setItem('token', user.accessToken)
        localStorage.setItem('refreshToken', user.refreshToken)
        props.userInfo(user.accessToken, onLoginSuccess, onOtpError)
      })
      .catch(() => {
        setIsLoading(false)
        onOtpError('Invalid Otp Code')
      })
  }

  const onResend = () => {
    const username = state.username
    userServiceOther
      .ResendAgain(username)
      .then(onResentSuccess)
      .catch(() => {
        onOtpError('Please Resend again to get the Otp Code')
      })
  }

  return (
    <div className="forgpascontainermain">
      <Paper elevation={12} className="forgpaspaper">
        <Avatar className="achprlogofpas" alt="SMS" src={userPhoto} />
        <div className="typography">
          <Typographyh5 data={typographydata.data} />
        </div>
        <Formik
          initialValues={initialValues}
          validationSchema={validationSchema}
          onSubmit={onSubmit}
        >
          {({ errors, touched, isSubmitting }) => (
            <Form>
              <Grid item xs={12} className="forgpasformcon">
                <div className="form-group">
                  <label>Otp Code</label>
                  <Field
                    name="otpCode"
                    type="text"
                    className={
                      'form-control' +
                      (errors.otpCode && touched.otpCode ? ' is-invalid' : '')
                    }
                  />
                  <ErrorMessage
                    name="otpCode"
                    component="div"
                    className="invalid-feedback"
                  />
                </div>
                <Grid item xs={12}>
                  <Link
                    component="button"
                    onClick={() => {
                      navigate('/')
                    }}
                    className="backHome"
                  >
                    Back To Login
                  </Link>
                </Grid>

                <Grid container spacing={0}>
                  <Grid item xs={12}>
                    <div className="iconbutton">
                      <Button
                        id="otpCode"
                        color="primary"
                        fullWidth
                        type="submit"
                        className="btn btn-success"
                        disabled={isSubmitting}
                      >
                        {isSubmitting ? 'Submitting...' : 'Submit'}
                      </Button>
                    </div>
                  </Grid>

                  <Grid item xs={12}>
                    <Button
                      color="primary"
                      variant="outlined"
                      fullWidth
                      onClick={onResend}
                      // disabled={isLoading}
                    >
                      Resend Again
                    </Button>
                  </Grid>
                </Grid>
              </Grid>
            </Form>
          )}
        </Formik>
      </Paper>
      <Notification notify={notify} setNotify={setNotify} />
    </div>
  )
}

function mapState(state: any) {
  const { requesting } = state
  return { requesting }
}

const actionCreators = {
  verifyOtp: userActions.verifyOtp,
  userInfo: userActions.userInfoS,
}

const connectedVerifyOtpPage = connect(mapState, actionCreators)(VerifyOtp)
export { connectedVerifyOtpPage as VerifyOtp }
