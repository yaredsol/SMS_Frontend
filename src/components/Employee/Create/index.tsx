import React, { useState, useEffect, useReducer } from 'react'
import { Grid, Button, TextField, Autocomplete } from '@mui/material'
import { Form } from '../../../uicontrols/commonFormControls/Form'
import * as actionCreators from '../../../state/actionCreators/employeeAction'
import * as actionAllDepartment from '../../../state/actionCreators/departmentAction'
import * as actionRole from '../../../state/actionCreators/roleActions'
import { makeStyles } from 'tss-react/mui'
import { connect } from 'react-redux'
import Controls from '../../../uicontrols/commonFormControls/Controls'
import Notification from '../../../uicontrols/Notification'
import {
  Card,
  Upload,
  Button as ButtonAnt,
  Checkbox,
  SelectProps,
  Col,
  Row,
  DatePicker,
} from 'antd'
import { CloseCircleOutlined, UploadOutlined } from '@ant-design/icons'
import { useFormik } from 'formik'
import * as Yup from 'yup'
import { FormControl, MenuItem } from '@mui/material'
import 'antd/dist/reset.css'
import { CollectionQuery } from '../../../shared/collection-query/collection.model'
import dayjs from 'dayjs'

interface CONTROL_STATE {
  title: string
  firstName: string
  middleName: string
  lastName: string
  nationality: any
  dateOfBirth: string
  sex: string
  maritalStatus: string
  departmentId: any
  address: string
  city: string
  email: string
  mobilePhone: string
  employeeNationalIdentification: any
}

const initialFieldValues: CONTROL_STATE = {
  title: '',
  firstName: '',
  middleName: '',
  lastName: '',
  dateOfBirth: '',
  nationality: '',
  departmentId: '',
  email: '',
  mobilePhone: '',
  sex: '',
  maritalStatus: '',
  address: '',
  city: '',
  employeeNationalIdentification: '',
}

const GenderData = [
  { id: 'male', name: 'Male', title: 'Male' },
  { id: 'female', name: 'Female', title: 'Female' },
]

interface ItemProps {
  label: string
  value: string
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

//    *********** The Main Functionality of this component Started here. ***********

const CreateEmployee = ({ ...props }) => {
  const [viewMode, setViewMode] = useState('new')
  const { classes, cx } = useStyles({})
  const { className } = props
  const [selectedEmployee, setselectedEmployee] = useState<any>(
    props.selectedEmployee
  )
  const [validFileFormatPhoto, setValidFileFormatPhoto] = useState(false)
  const [resetKey, setResetKey] = React.useState(0)
  const [fileListPhoto, setFileListPhoto] = useState<any[]>([])
  const [isLoading, setIsLoading] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [request, setRequest] = useState<CollectionQuery>({
    pageNumber: 1,
    pageSize: 5,
    filters: [],
  })

  const [notify, setNotify] = useState({
    isOpen: false,
    message: '',
    type: '',
  })
  const departmentOptions = props.departmentnamestate.map((item: any) => ({
    id: item.id,
    name: item.name,
  }))

  const getSelectedDepartment = (value: string) =>
    departmentOptions.find((option: { name: string }) => option.name === value)

  const roleOptions = props.rolenamestate.map((item: any) => ({
    id: item.id,
    name: item.name,
  }))

  const getSelectedRole = (value: string) =>
    roleOptions.find((option: { name: string }) => option.name === value)

  const stringRegExp = /^[a-zA-Z-_ /]*$/
  const numberRegExp = /^[0-9]*$/
  const validationSchema = Yup.object().shape({
    firstName: Yup.string()
      .matches(stringRegExp, 'Please Insert The Correct Input ')
      .required('First Name is required'),
    middleName: Yup.string()
      .matches(stringRegExp, 'Please Insert The Correct Input ')
      .required('Middle Name is required'),
    lastName: Yup.string().matches(
      stringRegExp,
      'Please Insert The Correct Input '
    ),
    nationality: Yup.string().required('Nationality is required'),
    dateOfBirth: Yup.date().required('Date of Birth is required'),
    sex: Yup.string().required('Sex is required'),
    maritalStatus: Yup.string().required('Martial Status is required'),
    address: Yup.string().required('Address is required'),
    city: Yup.string().required('City is required'),
    email: Yup.string()
      .email('Please Insert The Correct Email')
      .required('Email is required'),
    mobilePhone: Yup.string()
      .required('Mobile Number is required')
      .min(9)
      .max(9)
      .matches(numberRegExp, 'Please Insert The Correct Input '),
  })

  useEffect(() => {
    setViewMode(props.viewMode)
    setselectedEmployee(props.selectedEmployee)
    if (props.viewMode === 'new') {
      formik.resetForm({
        values: initialFieldValues,
      })
    }
  }, [props.viewMode, props.selectedEmployee])
  useEffect(() => {
    props.fetchAllDepartment()
  }, [])
  useEffect(() => {
    props.fetchAllRole()
  }, [])
  const onCreateSuccess = () => {
    setNotify({
      isOpen: true,
      message: 'Success Alert:- Employee is Created Successfully !',
      type: 'primary',
    })
    setTimeout(() => {
      setIsLoading(false)
      setIsSubmitting(false)
      props.closeedit()
    }, 2000)
  }

  const onCreateError = (action: any) => {
    setNotify({
      isOpen: true,
      message: action,
      type: 'error',
    })
    setTimeout(() => {
      setIsLoading(false)
      setIsSubmitting(false)
    }, 2000)
  }

  const formik = useFormik({
    initialValues: initialFieldValues,
    onSubmit: (values) => {
      if (props.viewMode === 'new') {
        setIsSubmitting(true)
        const formData = new FormData()
        fileListPhoto.forEach((file: any) => {
          formData.append('employeeNationalIdentificationAttachment', file)
        })

        formData.append('title', values.title)
        formData.append('firstName', values.firstName)
        formData.append('middleName', values.middleName)
        formData.append('lastName', values.lastName)
        formData.append('dateOfBirth', values.dateOfBirth)
        formData.append('nationality', values.nationality)
        formData.append('departmentId', values.departmentId)
        formData.append('email', values.email)
        formData.append('mobilePhone', values.mobilePhone)
        formData.append('sex', values.sex)
        formData.append('maritalStatus', values.maritalStatus)
        formData.append('address', values.address)
        formData.append('city', values.city)
        props.createEmployee(formData, onCreateSuccess, onCreateError)
      }
    },
    validationSchema: validationSchema,
  })

  // Image upload
  const beforeUploadPhoto = (file: any): boolean => {
    setFileListPhoto([])
    if (
      file.type === 'image/jpeg' ||
      file.type === 'image/png' ||
      file.type === 'image/svg+xml'
    ) {
      setFileListPhoto((prev) => {
        return [...prev, file]
      })
      setValidFileFormatPhoto(false)
      return false
    } else {
      setValidFileFormatPhoto(true)
      return true
    }
  }

  const onReset = () => {
    formik.resetForm({
      values: initialFieldValues,
    })
    setResetKey((prevKey) => prevKey + 1)
  }

  return (
    <div className="insidefrontcontainer">
      <Card
        title="Employee Registration Form"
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
            <Grid container spacing={3}>
              <Grid item xs={12}>
                <Card>
                  <FormControl variant="outlined" className="selectbox">
                    <Controls.Input
                      id="title"
                      label="Title"
                      select
                      required
                      {...formik.getFieldProps('title')}
                      error={
                        formik.touched.title && formik.errors.title
                          ? formik.errors.title
                          : ''
                      }
                    >
                      <MenuItem value="Mr">Mr</MenuItem>
                      <MenuItem value="Ms">Ms</MenuItem>
                      <MenuItem value="Mrs">Mrs</MenuItem>
                      <MenuItem value="Pro">Professor</MenuItem>
                      <MenuItem value="Dr">Doctor</MenuItem>
                    </Controls.Input>
                  </FormControl>
                  <Controls.Input
                    variant="outlined"
                    label="First Name"
                    required
                    {...formik.getFieldProps('firstName')}
                    error={
                      formik.touched.firstName && formik.errors.firstName
                        ? formik.errors.firstName
                        : ''
                    }
                  ></Controls.Input>

                  <Controls.Input
                    variant="outlined"
                    label="Father Name"
                    required
                    {...formik.getFieldProps('middleName')}
                    error={
                      formik.touched.middleName && formik.errors.middleName
                        ? formik.errors.middleName
                        : ''
                    }
                  ></Controls.Input>

                  <Controls.Input
                    variant="outlined"
                    label="Grand Father Name"
                    {...formik.getFieldProps('lastName')}
                    error={
                      formik.touched.lastName && formik.errors.lastName
                        ? formik.errors.lastName
                        : ''
                    }
                  ></Controls.Input>

                  <Controls.Input
                    variant="outlined"
                    label="Nationality"
                    {...formik.getFieldProps('nationality')}
                    error={
                      formik.touched.nationality && formik.errors.nationality
                        ? formik.errors.nationality
                        : ''
                    }
                  ></Controls.Input>
                  <FormControl variant="outlined" className="selectbox">
                    <Controls.Input
                      id="maritalStatus"
                      label="Martial Status"
                      required
                      select
                      {...formik.getFieldProps('maritalStatus')}
                      error={
                        formik.touched.maritalStatus &&
                        formik.errors.maritalStatus
                          ? formik.errors.maritalStatus
                          : ''
                      }
                    >
                      <MenuItem value="Single">Single</MenuItem>
                      <MenuItem value="Married">Married</MenuItem>
                      <MenuItem value="Divorced">Divorced</MenuItem>
                      <MenuItem value="Widowed">Widowed</MenuItem>
                    </Controls.Input>
                  </FormControl>

                  <Controls.Input
                    required
                    variant="outlined"
                    label="Email Address"
                    helperText="ex: user@example.com"
                    {...formik.getFieldProps('email')}
                    error={
                      formik.touched.email && formik.errors.email
                        ? formik.errors.email
                        : ''
                    }
                  ></Controls.Input>
                  <Controls.Input
                    variant="outlined"
                    label="Phone Number(+251)"
                    required
                    {...formik.getFieldProps('mobilePhone')}
                    error={
                      formik.touched.mobilePhone && formik.errors.mobilePhone
                        ? formik.errors.mobilePhone
                        : ''
                    }
                  ></Controls.Input>
                  <Controls.Input
                    variant="outlined"
                    label="Address"
                    {...formik.getFieldProps('address')}
                    error={
                      formik.touched.address && formik.errors.address
                        ? formik.errors.address
                        : ''
                    }
                  ></Controls.Input>

                  <Row gutter={[16, 16]} justify="start">
                    {/* City Input */}
                    <Controls.Input
                      variant="outlined"
                      label="City"
                      {...formik.getFieldProps('city')}
                      error={
                        formik.touched.city && formik.errors.city
                          ? formik.errors.city
                          : ''
                      }
                    />

                    {/* Date Picker */}
                    <Col xs={24} sm={12} md={8}>
                      <DatePicker
                        format="YYYY-MM-DD"
                        required
                        placeholder="Date of Birth"
                        value={
                          formik.values.dateOfBirth
                            ? dayjs(formik.values.dateOfBirth, 'YYYY-MM-DD')
                            : null
                        }
                        onChange={(date) =>
                          formik.setFieldValue(
                            'dateOfBirth',
                            date ? date.format('YYYY-MM-DD') : ''
                          )
                        }
                        onBlur={formik.handleBlur}
                        style={{
                          width: '100%', // Full width for responsiveness
                          height: '52px',
                          margin: ' 7px 0px',
                          maxWidth: '100%', // Ensures it doesn't overflow
                        }}
                      />
                      {formik.touched.dateOfBirth &&
                        formik.errors.dateOfBirth && (
                          <div style={{ color: 'red' }}>
                            {typeof formik.errors.dateOfBirth === 'string'
                              ? formik.errors.dateOfBirth
                              : 'Invalid input'}
                          </div>
                        )}
                    </Col>
                    <Col xs={24} sm={12} md={12} lg={8}>
                      <Controls.AutocompleteComponent
                        key={resetKey}
                        name="departmentId"
                        label="Department"
                        value={formik.values.departmentId || null}
                        onChange={(value: string) => {
                          const selectedOption = getSelectedDepartment(value)
                          formik.setFieldValue(
                            'departmentId',
                            selectedOption?.id || ''
                          )
                          formik.setFieldValue(
                            'name',
                            selectedOption?.name || ''
                          )
                        }}
                        error={
                          formik.touched.departmentId &&
                          formik.errors.departmentId
                            ? formik.errors.departmentId
                            : null
                        }
                        options={departmentOptions}
                      />
                    </Col>
                  </Row>
                  <Row gutter={[16, 16]}>
                    {/* Gender Radio Group */}
                    <Controls.RadioGroup
                      aria-labelledby="demo-controlled-radio-buttons-group"
                      label="Sex"
                      color="primary"
                      focused
                      required
                      {...formik.getFieldProps('sex')}
                      items={GenderData}
                      error={
                        formik.touched.sex && formik.errors.sex
                          ? formik.errors.sex
                          : ''
                      }
                    />
                  </Row>
                </Card>
              </Grid>

              <Grid item xs={12}>
                <Card>
                  <Upload
                    listType="picture"
                    defaultFileList={[...fileListPhoto]}
                    beforeUpload={beforeUploadPhoto}
                    className="upload-list-inline"
                    maxCount={1}
                  >
                    <ButtonAnt icon={<UploadOutlined translate={undefined} />}>
                      Employee National Identification
                    </ButtonAnt>
                    <br />
                    {validFileFormatPhoto ? (
                      <span className="text-danger">
                        Invalid file format, Please upload a valid image in JPG
                        or PNG format only!
                      </span>
                    ) : null}
                  </Upload>
                </Card>
              </Grid>
            </Grid>
            <Grid item xs={6} className="buttonholderform">
              <div className="button">
                <Button
                  variant="contained"
                  color="primary"
                  type="submit"
                  className={classes.smMargin}
                  disabled={isSubmitting}
                >
                  {isSubmitting ? 'Submitting...' : 'Submit'}
                </Button>
                <Button
                  variant="contained"
                  color="error"
                  className={classes.smMargin}
                  onClick={() => onReset()}
                >
                  Reset
                </Button>
              </div>
            </Grid>
          </Form>
        </Grid>
      </Card>
      <Notification notify={notify} setNotify={setNotify} />
    </div>
  )
}

const mapStateToProps = (state: any) => ({
  employeestate: state.EMPLOYEE_REDUCER.employeestate,
  employeenamestate: state.EMPLOYEE_REDUCER.employeenamestate,
  departmentnamestate: state.DEPARTMENT_REDUCER.departmentnamestate,
  rolenamestate: state.ROLE_REDUCER.rolenamestate,
})

const mapActionsToProps = {
  createEmployee: actionCreators.create,
  updateEmployee: actionCreators.update,
  fetchAllEmployeees: actionCreators.fetchAll,
  fetchAllDepartment: actionAllDepartment.fetchDepartment,
  fetchAllRole: actionRole.fetchRole,
}
//    *********** Code Ended For: The state and actions declaration. ***********

export default connect(
  mapStateToProps,
  mapActionsToProps
)(CreateEmployee as any)
