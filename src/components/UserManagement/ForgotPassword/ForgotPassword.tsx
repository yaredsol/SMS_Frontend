import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Formik, Field, Form, ErrorMessage } from 'formik'
import * as Yup from 'yup'
import { connect } from 'react-redux'
import { userActions } from '../../../state/actionCreators/userActions'
import { Paper, Grid, Button, Link } from '@mui/material'
import EmailIcon from '@mui/icons-material/Email'
import { Typographyh5 } from '../../../uicontrols/Typography/Typography'
import userPhoto from '../../../shared/UserPhotos/KDHLogo.jpg'
import Avatar from '@mui/material/Avatar'
import Notification from '../../../uicontrols/Notification'

const ForgotPassword = ({ ...props }) => {
  const navigate = useNavigate()
  const [viewMode, setViewMode] = useState<any>('forgot')
  const initialValues = {
    email: '',
  }

  const validationSchema = Yup.object().shape({
    email: Yup.string().email('Email is invalid').required('Email is required'),
  })

  const typographydata = {
    data: 'Forget Password',
  }

  const textbuttondata1 = {
    id: 'textbutton1',
    label: 'Send code via SMS.',
  }

  const [notify, setNotify] = useState({
    isOpen: false,
    message: '',
    type: '',
  })
  const onCreateSuccess = () => {
    setTimeout(() => {
      setViewMode('forgot')
      navigate('/resetConfirmEmail')
    }, 2000)
  }
  const onCreateError = (action: any) => {
    setNotify({
      isOpen: true,
      message: action,
      type: 'error',
    })
  }

  //@ts-expect-error
  function onSubmit({ email }, { setSubmitting }) {
    props.forgotPassword(email, onCreateSuccess, onCreateError)
  }

  return (
    <div className="forgpascontainerresetcon">
      <Paper elevation={12} className="forgpaspaper">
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

        <Formik
          initialValues={initialValues}
          validationSchema={validationSchema}
          onSubmit={onSubmit}
        >
          {({ errors, touched, isSubmitting }) => (
            <Form>
              <div className="typography">
                <Typographyh5 data={typographydata.data} />
              </div>
              <Grid item xs={12} className="forgpasformcon">
                <label color="info" className="forgetlabel">
                  To Reset Your Password Please user your Email, if don't have
                  the Email or forget Please Contact the System Admin !
                </label>
                <div className="form-group">
                  <label>Email</label>
                  <Field
                    name="email"
                    type="text"
                    className={
                      'form-control' +
                      (errors.email && touched.email ? ' is-invalid' : '')
                    }
                  />
                  <ErrorMessage
                    name="email"
                    component="div"
                    className="invalid-feedback"
                  />
                </div>
                <div className="iconbutton">
                  <Button
                    id="email"
                    color="primary"
                    fullWidth
                    type="submit"
                    disabled={isSubmitting}
                    className="btn btn-success"
                    startIcon={<EmailIcon />}
                  >
                    {isSubmitting && (
                      <span className="spinner-border spinner-border-sm mr-1"></span>
                    )}
                    Submit
                  </Button>

                  <div className="iconbutton">
                    <Link
                      id="loginlink"
                      component="button"
                      variant="body2"
                      onClick={() => {
                        navigate('/')
                      }}
                      color="primary"
                    >
                      Back To Login
                    </Link>
                  </div>
                </div>
              </Grid>
            </Form>
          )}
        </Formik>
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
  forgotPassword: userActions.forgotPassword,
}

const connectedForgotPasswordPage = connect(
  mapState,
  actionCreators
)(ForgotPassword)
export { connectedForgotPasswordPage as ForgotPassword }
