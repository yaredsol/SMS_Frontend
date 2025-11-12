import * as React from 'react'
import { useReducer, useState } from 'react'
import { Paper, Grid, Box, Link, Button } from '@mui/material'
import { Form } from '../../../uicontrols/commonFormControls/Form'
import { useFormik } from 'formik'
import * as Yup from 'yup'
import LoginIcon from '@mui/icons-material/Login'
import { Typographyh5 } from '../../../uicontrols/Typography/Typography'
import { connect } from 'react-redux'
import { userActions } from '../../../state/actionCreators/userActions'
import Controls from '../../../uicontrols/commonFormControls/Controls'
import { MyUserService } from '../../../_services/userService'
import Avatar from '@mui/material/Avatar'
import userPhoto from '../../../shared/UserPhotos/KDHLogo.jpg'
import Notification from '../../../uicontrols/Notification'
import { Dropdown, Menu } from 'antd'
import { DownOutlined } from '@ant-design/icons'
import { useNavigate, useLocation } from 'react-router-dom'

// For Typography Props data
const typographydata = {
  data: 'Login',
}

const typographydata3 = {
  data: 'KDH Engineering PLC',
}

//*************Control Data****************************************** */
//*********************Login Component Reducer*********************** */
const initialState: LOGINSTATE = {
  username: '',
  password: '',
  isLoading: false,
  error: '',
  isLoggedIn: false,
  variant: 'LOGIN',
}

interface LOGINSTATE {
  username: string
  password: string
  isLoading: boolean
  error: string
  isLoggedIn: boolean
  variant: 'LOGIN' | 'FORGOTPASSWORD' | 'REGISTER'
}

const loginReducer = (
  state: LOGINSTATE = initialState,
  action: LOGINACTION
) => {
  switch (action.type) {
    case 'LOGIN': {
      return {
        ...state,
        error: '',
        isLoading: true,
      }
    }

    case 'FIELDS': {
      return {
        ...state,
        [action.fieldName]: action.payload,
      }
    }

    case 'primary': {
      return {
        ...state,
        isLoggedIn: true,
        isLoading: false,
      }
    }

    default:
      return state
  }
}
type LOGINACTION =
  | {
      type: 'LOGIN' | 'primary'
    }
  | { type: 'FIELDS'; fieldName: string; payload: string }
//*********************Login Component Reducer*********************** */

//***************Login Class***************************************** */
const Login = ({ ...props }) => {
  /*********************************Hooks***************************** */
  const [loading, setLoading] = React.useState(false)
  const [state, disptach] = useReducer(loginReducer, initialState)
  const { error, isLoggedIn } = state
  const navigate = useNavigate()
  const location = useLocation()
  const [route, setRoute] = useState()
  const stringRegExp = /^[A-Za-z0-9@.]+$/
  const [userEmail, setUserEmail] = useState<any>()
  const validationSchema = Yup.object().shape({
    username: Yup.string().required('Username is required'),
    password: Yup.string()
      .min(8, "A Password can't insert less than 8 Characters")
      .matches(
        /^(?=.*[a-z])(?=.*[A-Z])(?=.*[0-9])(?=.*[!@#\$%\^&\*])/,
        'Must Contain at least 8 Characters, One Uppercase,One Lowercase, One Number and One Special Case Character (!@#$%^&*)'
      )
      .required('Password is Required'),
  })

  const formik = useFormik({
    initialValues: initialState,
    onSubmit: (values) => {
      setLoading(true)
      setUserEmail(values.username)
      props.login(values.username, values.password, onSuccess, onLoginError)
    },
    validationSchema: validationSchema,
  })

  function onSuccess(data: any) {
    const user = MyUserService.currentLoginUser()
    if (user) {
      if (user.requiresOtp) {
        onOtpSuccess()
      } else {
        localStorage.setItem('token', data.accessToken)
        localStorage.setItem('refreshToken', data.refreshToken)
        props.userInfo(data.accessToken, onLoginSuccess, onLoginError)
      }
    }
  }

  const handleKeyPress = (event: any) => {
    if (event.key === 'Enter') {
      formik.handleSubmit()
    }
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
      setLoading(false)
      //@ts-ignore
      const { from } = location.state || {
        from: { pathname: '/home' },
      }
      navigate(from, { replace: true })
    }, 500)
  }

  const onLoginError = (action: any) => {
    setLoading(false)
    setNotify({
      isOpen: true,
      message: 'Please use the Correct Username and Password!',
      type: 'error',
    })
    setTimeout(() => {
      setLoading(false)
    }, 500)
  }

  const onOtpSuccess = () => {
    const user = MyUserService.currentLoginUser()
    //@ts-ignore
    const { from } = location.state || {
      from: { pathname: '/verifyOtp' },
    }
    //@ts-ignore
    navigate(from, {
      replace: true,
      state: { user: user, username: formik.values.username },
    })
  }

  const onOtpError = (action: any) => {
    setLoading(false)
    setNotify({
      isOpen: true,
      message: action,
      type: 'error',
    })
  }

  const onHanleChange = (e: any) => {
    setRoute(e)
    navigate(`/${e}`)
  }

  //******************Methods****************************************/
  return (
    <div className="logincontainer">
      {isLoggedIn ? (
        //@ts-ignore
        <>{onSuccess}</>
      ) : (
        <div className="row">
          <Paper className="papername">
            <Grid className="row">
              <Grid xs={12} md={8} sm={12} className="service">
                <Paper elevation={1} className="paperservice">
                  <Grid>
                    <div id="title" className="typographyh53">
                      <Typographyh5 data={typographydata3.data} />

                      <p>
                        Our commitment to execute projects with highest quality,
                        on schedule and within budget while adhering to
                        excellent standards of health, safety and environment,
                        positioned, KDH to be recognized as an icon in
                        Electro-Mechanical Engineering.
                        {/* Established in 2023 by a team of experienced
                        professionals, KDH is a dedicated provider of reliable
                        products and services, specializing in the Energy, Water
                        Supply & Sewerage sectors. KDH is your trusted partner
                        for innovative solutions. */}
                      </p>
                      <p>
                        Our team’s specialized skills are manifested from design
                        review through project management to the final delivery
                        of turnkey projects. Most of our senior engineers and
                        staff have acted as project managers, both in-house and
                        for various international customers interfacing with
                        other engineering firms and contractors.
                        {/* Manufacturing and Trading Firms consistently aid clients
                        across various industries in enhancing their efficiency
                        and productivity. */}
                      </p>
                      {/* <p>Our team is composed of one Senior Electro-mechanical Engineer who has more than 12 years of experience, one Senior Hydrogeologist who has more than 30 years of experience and one Senior Water Resource & Irrigation Engineer who has more than six years of experience. We have a total of 20 permanent staffs.</p> */}
                    </div>
                  </Grid>
                </Paper>
              </Grid>

              <Grid item xs={6} md={8} sm={12} className="signup">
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

                <div className="txtlogin">
                  <Typographyh5 data={typographydata.data} />
                </div>

                <Grid className="below">
                  <Form
                    autoComplete="off"
                    noValidate
                    onSubmit={formik.handleSubmit}
                  >
                    {error && (
                      <p style={{ color: 'RED', font: 'Bold' }}>
                        <strong>{error}</strong>
                      </p>
                    )}

                    <div className="textfieldoutlined">
                      <Box
                        autoComplete="off"
                        component="form"
                        sx={{
                          '& .MuiTextField-root': { m: 1, width: '25ch' },
                        }}
                      >
                        <div>
                          <Controls.Input
                            required
                            variant="outlined"
                            label="Email"
                            {...formik.getFieldProps('username')}
                            helperText="You can use Email to login !"
                            error={
                              formik.touched.username && formik.errors.username
                                ? formik.errors.username
                                : ''
                            }
                            onKeyPress={(event: any) => handleKeyPress(event)}
                          ></Controls.Input>

                          <Controls.Password
                            variant="outlined"
                            label="Password"
                            required
                            {...formik.getFieldProps('password')}
                            error={
                              formik.touched.password && formik.errors.password
                                ? formik.errors.password
                                : ''
                            }
                            onKeyPress={(event: any) => handleKeyPress(event)}
                          ></Controls.Password>
                        </div>
                      </Box>
                      <br />
                      <div className="buttonholder">
                        <Button
                          id="login"
                          startIcon={<LoginIcon />}
                          className="loginbut"
                          type="submit"
                          variant="contained"
                          color="primary"
                          fullWidth
                          disabled={loading}
                        >
                          {loading ? 'Login...' : 'Login'}
                        </Button>
                      </div>

                      <Link
                        className="forgetpassword"
                        id="forgetpasswordlink"
                        component="button"
                        variant="body2"
                        onClick={() => {
                          navigate('/forgotPassword')
                        }}
                        color="error"
                      >
                        Forgot Password?
                      </Link>
                    </div>
                  </Form>
                </Grid>
              </Grid>
            </Grid>
          </Paper>
          <Notification notify={notify} setNotify={setNotify} />
        </div>
      )}
    </div>
  )
}

const mapStateToProps = (state: any) => {
  const userAccountState = state.AUTHENTICATION_REDUCER.userAccountState
  return { userAccountState }
}

const actionCreatorss = {
  login: userActions.login,
  userInfo: userActions.userInfoS,
}

const connectedLoginPage = connect(mapStateToProps, actionCreatorss)(Login)
export { connectedLoginPage as Login }
