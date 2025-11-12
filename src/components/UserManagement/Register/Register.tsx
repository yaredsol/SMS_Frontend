import React, { useState, useEffect, useReducer, useRef } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Grid, Button, Paper, Avatar, InputLabel } from '@mui/material'
import { CommonOps, Form } from '../../../uicontrols/commonFormControls/Form'
import { connect } from 'react-redux'
import { userActions } from '../../../state/actionCreators/userActions'
import { makeStyles } from 'tss-react/mui'
import Controls from '../../../uicontrols/commonFormControls/Controls'
import { Typographyh5 } from '../../../uicontrols/Typography/Typography'
import { useFormik, Formik } from 'formik'
import * as Yup from 'yup'
import userPhoto from '../../../shared/UserPhotos/KDHLogo.jpg'

const useStyles = makeStyles<any>()((theme) => ({
  root: {
    '& .MuiTextField-root ': {
      margin: theme.spacing(1),
      Width: '80%',
    },
  },
  smMargin: {
    margin: theme.spacing(1),
  },
}))

const typographydata = {
  data: 'User Register',
}

interface REGISTERSTATE {
  title: string
  firstName: string
  middleName: string
  lastName: string
  email: string
  sex: string
  phone: string
  password: string
  confirmPassword: string
  acceptTerms: any
  requiresOtp: any
}

const initialValues: REGISTERSTATE = {
  title: '',
  firstName: '',
  middleName: '',
  lastName: '',
  email: '',
  phone: '',
  sex: '',
  password: '',
  confirmPassword: '',
  acceptTerms: '',
  requiresOtp: false,
}

const GenderData = [
  { id: 'male', name: 'Male', title: 'Male' },
  { id: 'female', name: 'Female', title: 'Female' },
]

const Register = ({ ...props }) => {
  const { classes, cx } = useStyles({})
  const navigate = useNavigate()
  const { className } = props

  const stringRegExp = /^[a-zA-Z]+$/
  const validationSchema = Yup.object().shape({
    title: Yup.string()
      .matches(stringRegExp, 'invalid')
      .required('Title is required'),
    firstName: Yup.string()
      .matches(stringRegExp, 'invalid')
      .required('First name is required'),
    middleName: Yup.string()
      .matches(stringRegExp, 'invalid')
      .required('Middle name is required'),
    lastName: Yup.string()
      .matches(stringRegExp, 'invalid')
      .required('Last name is required'),
    email: Yup.string().email('Email is invalid').required('Email is required'),
    phone: Yup.string().required('Phone Number is required'),
    sex: Yup.string().required('Gender is required'),
    password: Yup.string().required('Password is required').min(6),
    confirmPassword: Yup.string()
      .required('confirm password is required')
      .min(6)
      .oneOf([Yup.ref('password')], 'password must match'),
  })

  const formik = useFormik({
    initialValues: initialValues,
    onSubmit: (values) => {
      props.register(values)
    },
    validationSchema: validationSchema,
  })

  return (
    <div className="registercontainer">
      <Paper elevation={13} className="forgpaspaper">
        <Avatar className="achprlogofpas" alt="SMS" src={userPhoto} />
        <div className="typographyfront">
          <Typographyh5 data={typographydata.data} />
        </div>
        <Form
          autoComplete="off"
          noValidate
          className={cx(classes.root, className)}
          onSubmit={formik.handleSubmit}
        >
          <Grid className="holderfront">
            <Grid item xs={12} className="gridleftfront">
              <div className="input">
                <InputLabel className="frontlabeldicorate">
                  Full Name
                </InputLabel>
                <Controls.Input
                  required
                  variant="outlined"
                  label="Mr/Ms"
                  {...formik.getFieldProps('title')}
                  error={
                    formik.touched.title && formik.errors.title
                      ? formik.errors.title
                      : ''
                  }
                ></Controls.Input>

                <Controls.Input
                  required
                  variant="outlined"
                  label="First Name"
                  {...formik.getFieldProps('firstName')}
                  error={
                    formik.touched.firstName && formik.errors.firstName
                      ? formik.errors.firstName
                      : ''
                  }
                ></Controls.Input>
                <Controls.Input
                  required
                  variant="outlined"
                  label="Middle Name"
                  {...formik.getFieldProps('middleName')}
                  error={
                    formik.touched.middleName && formik.errors.middleName
                      ? formik.errors.middleName
                      : ''
                  }
                ></Controls.Input>
                <Controls.Input
                  required
                  variant="outlined"
                  label="Last Name"
                  {...formik.getFieldProps('lastName')}
                  error={
                    formik.touched.lastName && formik.errors.lastName
                      ? formik.errors.lastName
                      : ''
                  }
                ></Controls.Input>
              </div>
            </Grid>

            <Grid item xs={12} className="gridrightfront">
              <div className="input">
                <InputLabel className="frontlabeldicorate">
                  Personal Information
                </InputLabel>

                <Controls.Input
                  required
                  variant="outlined"
                  label="Email"
                  {...formik.getFieldProps('email')}
                  error={
                    formik.touched.email && formik.errors.email
                      ? formik.errors.email
                      : ''
                  }
                ></Controls.Input>

                <Controls.Input
                  variant="outlined"
                  type="password"
                  label="Password"
                  required
                  {...formik.getFieldProps('password')}
                  error={
                    formik.touched.password && formik.errors.password
                      ? formik.errors.password
                      : ''
                  }
                ></Controls.Input>
                <Controls.Input
                  variant="outlined"
                  label="Mobile Phone"
                  type="number"
                  required
                  {...formik.getFieldProps('phone')}
                  error={
                    formik.touched.phone && formik.errors.phone
                      ? formik.errors.phone
                      : ''
                  }
                ></Controls.Input>
                <Controls.Input
                  required
                  variant="outlined"
                  label="Confirm Password"
                  type="password"
                  {...formik.getFieldProps('confirmPassword')}
                  error={
                    formik.touched.confirmPassword &&
                    formik.errors.confirmPassword
                      ? formik.errors.confirmPassword
                      : ''
                  }
                ></Controls.Input>
                <div className="radioholder">
                  <Controls.RadioGroup
                    label="Sex"
                    color="primary"
                    focused
                    {...formik.getFieldProps('sex')}
                    items={GenderData}
                    // @ts-ignore
                    error={
                      formik.touched.sex && formik.errors.sex
                        ? formik.errors.sex
                        : ''
                    }
                  />
                </div>
                <div className="checkboxholder">
                  <Controls.Checkbox
                    variant="outlined"
                    label="Accept Terms"
                    {...formik.getFieldProps('acceptTerms')}
                    error={
                      formik.touched.acceptTerms && formik.errors.acceptTerms
                        ? formik.errors.acceptTerms
                        : ''
                    }
                  ></Controls.Checkbox>
                </div>

                <div className="buttonholderform">
                  <Button
                    variant="contained"
                    color="primary"
                    type="submit"
                    className={classes.smMargin}
                  >
                    Apply
                  </Button>
                  <Button
                    variant="outlined"
                    color="primary"
                    className={classes.smMargin}
                    onClick={() => {
                      formik.resetForm()
                    }}
                  >
                    Reset
                  </Button>
                </div>
              </div>
            </Grid>
          </Grid>
        </Form>
      </Paper>
    </div>
  )
}

function mapStateToProps(state: any) {
  const { registering } = state.REDUCER
  return { registering }
}

const actionCreators = {
  register: userActions.register,
}

const connectedRegisterPage = connect(mapStateToProps, actionCreators)(Register)
export { connectedRegisterPage as Register }
