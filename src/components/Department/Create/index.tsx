import React, { useState, useEffect } from 'react'
import { Grid, Button } from '@mui/material'
import { Form } from '../../../uicontrols/commonFormControls/Form'
import { makeStyles } from 'tss-react/mui'
import { connect } from 'react-redux'
import Controls from '../../../uicontrols/commonFormControls/Controls'
import { Card, Col, Row } from 'antd'
import { CloseCircleOutlined } from '@ant-design/icons'
import { useFormik } from 'formik'
import * as Yup from 'yup'
import Notification from '../../../uicontrols/Notification'
import * as actionCreators from '../../../state/actionCreators/departmentAction'
import * as actionEmployee from '../../../state/actionCreators/employeeAction'

interface CONTROL_STATE {
  name: string
  headId: any
  headName: any
  description: string
}

const initialFieldValues: CONTROL_STATE = {
  name: '',
  description: '',
  headId: '',
  headName: '',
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

const CreateDepartment = ({ ...props }) => {
  const [viewMode, setViewMode] = useState('new')
  const [selectedDepartment, setselectedDepartment] = useState<any>(
    props.selectedDepartment
  )
  const { classes, cx } = useStyles({})
  const { className } = props
  const [isLoading, setIsLoading] = useState(false)
  const [resetKey, setResetKey] = React.useState(0)

  useEffect(() => {
    setViewMode(props.viewMode)
    setselectedDepartment(props.selectedDepartment)
    if (props.viewMode === 'new') {
      formik.resetForm({
        values: initialFieldValues,
      })
    }
  }, [props.viewMode, props.selectedDepartment])

  // *********** Code Started For:- Department Manager option.***********
  useEffect(() => {
    props.fetchAllUser()
  }, [])

  const userOptions = props.employeenamestate.map((item: any) => ({
    id: item.id,
    name: item.name,
  }))

  const getSelectedUser = (value: string) =>
    userOptions.find((option: { name: string }) => option.name === value)
  // *********** Code Ended For:- Department Manager option.***********

  const [notify, setNotify] = useState({
    isOpen: false,
    message: '',
    type: '',
  })

  const onUpdateSuccess = () => {
    setNotify({
      isOpen: true,
      message: 'Success Alert:- Department is Updated successfully !',
      type: 'primary',
    })
    setTimeout(() => {
      props.closeedit()
    }, 2000)
  }

  const onUpdateError = (action: any) => {
    setNotify({
      isOpen: true,
      message: action,
      type: 'error',
    })
  }
  const onCreateSuccess = () => {
    setNotify({
      isOpen: true,
      message: 'Success Alert:- Department is Created Successfully !',
      type: 'primary',
    })
    setTimeout(() => {
      setIsLoading(false)
      props.closeedit()
    }, 2000)
  }

  const onCreateError = (action: any) => {
    setNotify({
      isOpen: true,
      message: action,
      type: 'error',
    })
  }
  const stringRegExp = /^[a-z-A-Z-\_\,-\/\&\ ]*$/
  const validationSchema = Yup.object().shape({
    name: Yup.string()
      .required('Department is required !')
      .matches(
        stringRegExp,
        'Please use letter or special character(-_) only !'
      ),
  })

  const formik = useFormik({
    initialValues: selectedDepartment,
    onSubmit: (values) => {
      if (props.viewMode === 'new') {
        props.createDepartment(values, onCreateSuccess, onCreateError)
      } else {
        props.updateDepartment(
          selectedDepartment.id,
          values,
          onUpdateSuccess,
          onUpdateError
        )
      }
    },
    validationSchema: validationSchema,
  })

  const onReset = () => {
    formik.resetForm({
      values: initialFieldValues,
    })
    setResetKey((prevKey) => prevKey + 1)
  }
  return (
    <div className="insidefrontcontainer">
      <Card
        title={viewMode == 'new' ? 'Create Department' : 'Update Department'}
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
                <Row>
                  <Controls.Input
                    variant="outlined"
                    label="Department Name"
                    required
                    {...formik.getFieldProps('name')}
                    error={
                      formik.touched.name && formik.errors.name
                        ? formik.errors.name
                        : ''
                    }
                  ></Controls.Input>

                  <Controls.Input
                    variant="outlined"
                    label="Description"
                    multiline
                    {...formik.getFieldProps('description')}
                    error={
                      formik.touched.description && formik.errors.description
                        ? formik.errors.description
                        : ''
                    }
                  ></Controls.Input>

                  <Controls.AutocompleteComponent
                    key={resetKey}
                    name="headId"
                    label="Manager"
                    value={formik.values.headName || ''}
                    onChange={(value: string) => {
                      const selectedOption = getSelectedUser(value)
                      formik.setFieldValue('headId', selectedOption?.id || '')
                    }}
                    error={
                      formik.touched.headId && formik.errors.headId
                        ? formik.errors.headId
                        : null
                    }
                    options={userOptions}
                    required
                  />
                </Row>
              </Grid>
            </Grid>

            <Grid item xs={6} className="buttonholderform">
              {viewMode === 'new' && (
                <>
                  <Button
                    variant="contained"
                    color="primary"
                    type="submit"
                    className={classes.smMargin}
                  >
                    Submit
                  </Button>

                  <Button
                    variant="contained"
                    color="error"
                    className={classes.smMargin}
                    onClick={() => onReset()}
                  >
                    Reset
                  </Button>
                </>
              )}
              {viewMode === 'edit' && (
                <>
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
                    onClick={() => onReset()}
                  >
                    Reset
                  </Button>
                </>
              )}
            </Grid>
          </Form>
        </Grid>
      </Card>
      <Notification notify={notify} setNotify={setNotify} />
    </div>
  )
}

const mapStateToProps = (state: any) => ({
  departmentstate: state.DEPARTMENT_REDUCER.departmentstate,
  employeenamestate: state.EMPLOYEE_REDUCER.employeenamestate,
})

const mapActionsToProps = {
  createDepartment: actionCreators.create,
  updateDepartment: actionCreators.update,
  fetchAllUser: actionEmployee.fetchEmployeeName,
}

export default connect(
  mapStateToProps,
  mapActionsToProps
)(CreateDepartment as any)
