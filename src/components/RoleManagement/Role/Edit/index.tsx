import React, { useState, useEffect } from 'react'
import { Grid, Button } from '@mui/material'
import { Form } from '../../../../uicontrols/commonFormControls/Form'
import { makeStyles } from 'tss-react/mui'
import { connect } from 'react-redux'
import Controls from '../../../../uicontrols/commonFormControls/Controls'
import { Card } from 'antd'
import { CloseCircleOutlined } from '@ant-design/icons'
import { useFormik } from 'formik'
import * as Yup from 'yup'
import Notification from '../../../../uicontrols/Notification'
import * as actionCreators from '../../../../state/actionCreators/roleActions'

interface CONTROL_STATE {
  minimumCreditHour: string
  maximumCreditHourInDepartmentLevel: string
  maximumCreditHourInCollageLevel: string
}

const initialFieldValues: CONTROL_STATE = {
  minimumCreditHour: '',
  maximumCreditHourInDepartmentLevel: '',
  maximumCreditHourInCollageLevel: '',
}

// *********** Code For:- The CSS code using useStyle***********
const useStyles = makeStyles<any>()((theme) => ({
  root: {
    '& .MuiTextField-root ': {
      margin: theme.spacing(1),
      Width: '40%',
    },
  },
  smMargin: {
    margin: theme.spacing(1),
  },
  divcontiner: {},
}))

const UpdateRole = ({ ...props }) => {
  const [viewMode, setViewMode] = useState('new')
  const [selectedRole, setselectedRole] = useState<any>(props.selectedRole)
  const { classes, cx } = useStyles({})
  const { className } = props

  useEffect(() => {
    setViewMode(props.viewMode)
    setselectedRole(props.selectedRole)
    if (props.viewMode === 'new') {
      formik.resetForm({
        values: initialFieldValues,
      })
    }
  }, [props.viewMode, props.selectedRole])

  const [notify, setNotify] = useState({
    isOpen: false,
    message: '',
    type: '',
  })

  const onUpdateSuccess = () => {
    setNotify({
      isOpen: true,
      message:
        'Success Alert:- Total number of Credit Hour for Instructor is Updated Successfully !',
      type: 'primary',
    })
    setTimeout(() => {}, 2000)
  }
  const onUpdateError = (action: any) => {
    setNotify({
      isOpen: true,
      message: action,
      type: 'error',
    })
  }

  const numberRegExp = /^[0-9]*$/
  const validationSchema = Yup.object().shape({
    minimumCreditHour: Yup.string()
      .required('Minimum Credit Hour is required')
      .matches(numberRegExp, 'Please insert the correct input'),
    maximumCreditHourInDepartmentLevel: Yup.string()
      .required('Maximum Credit Hour In Department Level is required')
      .matches(numberRegExp, 'Please insert the correct input'),
    maximumCreditHourInCollageLevel: Yup.string()
      .required('Maximum Credit Hour In Collage Level is required')
      .matches(numberRegExp, 'Please insert the correct input'),
  })

  const formik = useFormik({
    initialValues: selectedRole,
    onSubmit: (values) => {
      props.updateRole(selectedRole.id, values, onUpdateSuccess, onUpdateError)
    },
    validationSchema: validationSchema,
  })

  return (
    <div className="insidefrontcontainer">
      <Card
        title="Update Total number of Credit Hour"
        extra={
          <a onClick={props.closeedit}>
            <CloseCircleOutlined translate={undefined} />
          </a>
        }
      >
        <Grid alignItems="left">
          <Form
            autoComplete="off"
            noValidate
            className={cx(classes.root, className)}
            onSubmit={formik.handleSubmit}
          >
            <Grid container>
              <Grid item xs={12}>
                <Controls.Input
                  variant="outlined"
                  label="Minimum Credit Hour"
                  required
                  {...formik.getFieldProps('minimumCreditHour')}
                  error={
                    formik.touched.minimumCreditHour &&
                    formik.errors.minimumCreditHour
                      ? formik.errors.minimumCreditHour
                      : ''
                  }
                ></Controls.Input>

                <Controls.Input
                  variant="outlined"
                  label="Maximum Credit Hour In Department Level"
                  {...formik.getFieldProps(
                    'maximumCreditHourInDepartmentLevel'
                  )}
                  error={
                    formik.touched.maximumCreditHourInDepartmentLevel &&
                    formik.errors.maximumCreditHourInDepartmentLevel
                      ? formik.errors.maximumCreditHourInDepartmentLevel
                      : ''
                  }
                ></Controls.Input>
                <Controls.Input
                  variant="outlined"
                  label="Maximum Credit Hour In Collage Level"
                  {...formik.getFieldProps('maximumCreditHourInCollageLevel')}
                  error={
                    formik.touched.maximumCreditHourInCollageLevel &&
                    formik.errors.maximumCreditHourInCollageLevel
                      ? formik.errors.maximumCreditHourInCollageLevel
                      : ''
                  }
                ></Controls.Input>
              </Grid>
            </Grid>
            <Grid item xs={6} className="buttonholderform">
              <Button
                variant="contained"
                color="primary"
                type="submit"
                className={classes.smMargin}
              >
                Update
              </Button>

              <Button
                variant="contained"
                color="error"
                className={classes.smMargin}
                onClick={() => {
                  formik.resetForm({
                    values: initialFieldValues,
                  })
                }}
              >
                Reset
              </Button>
            </Grid>
          </Form>
        </Grid>
      </Card>
      <Notification notify={notify} setNotify={setNotify} />
    </div>
  )
}

const mapStateToProps = (state: any) => ({
  rolestate: state.ROLE_REDUCER.rolestate,
})

const mapActionsToProps = {
  updateRole: actionCreators.updateTotalCreditHour,
}

export default connect(mapStateToProps, mapActionsToProps)(UpdateRole as any)
