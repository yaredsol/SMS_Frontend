import React, { useState } from 'react'
import { useNavigate, useLocation } from 'react-router-dom'
import { useFormik } from 'formik'
import { Form } from '../../../uicontrols/commonFormControls/Form'
import * as Yup from 'yup'
import { connect } from 'react-redux'
import * as actionCreator from '../../../state/actionCreators/employeeAction'
import { Grid, Button } from '@mui/material'
import { Card } from 'antd'
import Notification from '../../../uicontrols/Notification'
import Controls from '../../../uicontrols/commonFormControls/Controls'
import { CloseCircleOutlined } from '@ant-design/icons'

interface CONTROL_STATE {
  userAccountId: any
  password: string
  confirmPassword: string
}

const initialFieldValues: CONTROL_STATE = {
  userAccountId: '',
  password: '',
  confirmPassword: '',
}

const EmployeeResetPassword = ({ ...props }) => {
  const [selectedEmployee, setselectedEmployee] = useState<any>(
    props.selectedEmployee
  )
  const [isSubmitting, setisSubmitting] = useState(false)

  const validationSchema = Yup.object().shape({
    password: Yup.string()
      .min(8, "A Password can't insert less than 8 Characters")
      .matches(
        /^(?=.*[a-z])(?=.*[A-Z])(?=.*[0-9])(?=.*[!@#\$%\^&\*])/,
        'Must Contain at least 8 Characters, One Uppercase,One Lowercase, One Number and One Special Case Character (!@#$%^&*)'
      )
      .required('Password is Required'),
    confirmPassword: Yup.string().oneOf(
      [Yup.ref('password')],
      'Passwords must match'
    ),
  })

  const [notify, setNotify] = useState({
    isOpen: false,
    message: '',
    type: '',
  })

  const onCreateSuccess = () => {
    setNotify({
      isOpen: true,
      message: 'Employee Password is Rested Successfully ',
      type: 'primary',
    })
    setTimeout(() => {
      setisSubmitting(false)
      props.closeedit()
    }, 2000)
  }
  const onCreateError = (action: any) => {
    setNotify({
      isOpen: true,
      message: action,
      type: 'error',
    })
    setisSubmitting(false)
  }

  const typographydata = {
    data: 'Reset Password',
  }
  const formik = useFormik({
    initialValues: initialFieldValues,
    onSubmit: (values) => {
      setisSubmitting(true)
      values.userAccountId = selectedEmployee.userAccountId
      props.updateResetPassword(values, onCreateSuccess, onCreateError)
    },
    validationSchema: validationSchema,
  })

  return (
    <div>
      <Card
        title="Reset Password"
        extra={
          <a onClick={props.closeedit}>
            <CloseCircleOutlined translate={undefined} />
          </a>
        }
      >
        <Form onSubmit={formik.handleSubmit}>
          <Grid item xs={12} className="forgpasformcon">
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
            />
            <Controls.Password
              variant="outlined"
              label="Confirm Password"
              required
              {...formik.getFieldProps('confirmPassword')}
              error={
                formik.touched.confirmPassword && formik.errors.confirmPassword
                  ? formik.errors.confirmPassword
                  : ''
              }
            />
          </Grid>
          <Grid item xs={6}>
            <div style={{ width: '100%', marginLeft: '66px' }}>
              <Button
                color="primary"
                type="submit"
                fullWidth
                disabled={isSubmitting}
              >
                {isSubmitting ? 'Resetting...' : 'Reset Password'}
              </Button>
            </div>
          </Grid>
        </Form>
        <Notification notify={notify} setNotify={setNotify} />
      </Card>
    </div>
  )
}

const mapStateToProps = (state: any) => ({
  employeestate: state.EMPLOYEE_REDUCER.employeestate,
})

const mapActionsToProps = {
  updateResetPassword: actionCreator.updateEmployeeResetPassword,
}

export default connect(
  mapStateToProps,
  mapActionsToProps
)(EmployeeResetPassword as any)
