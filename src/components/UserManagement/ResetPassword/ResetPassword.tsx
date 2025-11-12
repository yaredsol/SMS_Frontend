import React, { useState } from 'react'
import { useNavigate, useLocation } from 'react-router-dom'
import { useFormik } from 'formik'
import { Form } from '../../../uicontrols/commonFormControls/Form'
import * as Yup from 'yup'
import { connect } from 'react-redux'
import { userActions } from '../../../state/actionCreators/userActions'
import { Paper, Grid, Button } from '@mui/material'
import { Typographyh5 } from '../../../uicontrols/Typography/Typography'
import queryString from 'query-string'
import userPhoto from '../../../shared/UserPhotos/KDHLogo.jpg'
import Avatar from '@mui/material/Avatar'
import Notification from '../../../uicontrols/Notification'
import Controls from '../../../uicontrols/commonFormControls/Controls'

const ResetPassword = ({ ...props }) => {
  const navigate = useNavigate()
  const location = useLocation()
  const [isSubmitting, setisSubmitting] = useState(false)
  const initialValues = {
    token: '',
    password: '',
    confirmPassword: '',
  }

  const validationSchema = Yup.object().shape({
    password: Yup.string()
      .min(8, "A Password can't insert less than 8 Characters")
      .matches(
        /^(?=.*[a-z])(?=.*[A-Z])(?=.*[0-9])(?=.*[!@#\$%\^&\*])/,
        'Must Contain at least 8 Characters, One Uppercase,One Lowercase, One Number and One Special Case Character (!@#$%^&*)'
      )
      .required('Password is Required'),
    confirmPassword: Yup.string()
      .oneOf([Yup.ref('password')], 'Passwords must match')
      .required('Confirm Password is Required'),
  })

  const [notify, setNotify] = useState({
    isOpen: false,
    message: '',
    type: '',
  })

  const onCreateSuccess = () => {
    setTimeout(() => {
      setisSubmitting(false)
      navigate('/')
    }, 2000)
  }

  const onCreateError = (action: any) => {
    setNotify({
      isOpen: true,
      message: action,
      type: 'error',
    })
    setTimeout(() => {
      setisSubmitting(false)
    }, 2000)
  }

  const typographydata = {
    data: 'Reset Password',
  }

  const formik = useFormik({
    initialValues: initialValues,
    onSubmit: (values) => {
      setisSubmitting(true)
      const { token } = queryString.parse(location.search)
      props.resetPassword(
        token,
        values.password,
        values.confirmPassword,
        onCreateSuccess,
        onCreateError
      )
    },
    validationSchema: validationSchema,
  })

  return (
    <div className="forgpascontainermainforg">
      <Paper elevation={12} className="forgpaspaper">
        <div
          style={{
            display: 'flex',
            justifyContent: 'center', // Centers horizontally
            alignItems: 'center',
            // Centers vertically
          }}
        >
          {/* <Avatar
                    className="achprlogo"
                    alt="SMS"
                    src={userPhoto}
                    /> */}
          <img
            style={{
              width: '25%',
              height: '25%',
              // Centers vertically
            }}
            src={userPhoto}
          ></img>
        </div>
        <div className="typography">
          <Typographyh5 data={typographydata.data} />
        </div>
        <Form
          initialValues={initialValues}
          validationSchema={validationSchema}
          onSubmit={formik.handleSubmit}
        >
          <Grid container spacing={2} className="forgpasformcon">
            <Grid item xs={12}>
              <div className="reset-form-group">
                <Controls.Password
                  variant="outlined"
                  label="Password"
                  className="invalid-feedback"
                  {...formik.getFieldProps('password')}
                  error={
                    formik.touched.password && formik.errors.password
                      ? formik.errors.password
                      : ''
                  }
                ></Controls.Password>
              </div>

              <div className="reset-form-group">
                <Controls.Password
                  variant="outlined"
                  label="Confirm Password"
                  className="invalid-feedback"
                  {...formik.getFieldProps('confirmPassword')}
                  error={
                    formik.touched.confirmPassword &&
                    formik.errors.confirmPassword
                      ? formik.errors.confirmPassword
                      : ''
                  }
                ></Controls.Password>
              </div>
            </Grid>
            <Grid item xs={12}>
              <div className="iconbutton">
                <Button
                  color="primary"
                  fullWidth
                  type="submit"
                  disabled={isSubmitting}
                >
                  {isSubmitting ? 'Resetting...' : 'Reset Password'}
                </Button>
              </div>
            </Grid>
          </Grid>
        </Form>
        <Notification notify={notify} setNotify={setNotify} />
      </Paper>
    </div>
  )
}

function mapState(state: any) {
  const { requesting } = state
  return { requesting }
}

const actionCreators = {
  resetPassword: userActions.resetPassword,
}

const connectedResetPasswordPage = connect(
  mapState,
  actionCreators
)(ResetPassword)
export { connectedResetPasswordPage as ResetPassword }
