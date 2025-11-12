import React, { useState, useEffect } from 'react'
import { Grid, Button } from '@mui/material'
import { Form } from '../../../uicontrols/commonFormControls/Form'
import { makeStyles } from 'tss-react/mui'
import { connect } from 'react-redux'
import Controls from '../../../uicontrols/commonFormControls/Controls'
import { Card, Col, Row, Upload } from 'antd'
import { CloseCircleOutlined, UploadOutlined } from '@ant-design/icons'
import { useFormik } from 'formik'
import * as Yup from 'yup'
import Notification from '../../../uicontrols/Notification'
import * as actionCreators from '../../../state/actionCreators/companyAction'
import { appUrl } from '../../../AppURI'
import { Button as ButtonAnt } from 'antd'

interface CONTROL_STATE {
  name: string
  description: string
  address: string
  email: string
  phone: any
  tinNumber: any
  referenceNumberPrefix: any
  logo: any
}

const initialFieldValues: CONTROL_STATE = {
  name: '',
  description: '',
  address: '',
  email: '',
  phone: '',
  tinNumber: '',
  referenceNumberPrefix: '',
  logo: '',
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
  divcontinNumberer: {},
}))

const EditCompany = ({ ...props }) => {
  const [viewMode, setViewMode] = useState('new')
  const [selectedCompany, setselectedCompany] = useState<any>(
    props.selectedCompany
  )
  const { classes, cx } = useStyles({})
  const { className } = props
  const [validFileFormat, setValidFileFormat] = useState(false)
  const [fileRequired, setFileRequired] = useState(false)
  const [fileList, setFileList] = useState<any[]>([])

  const beforeUploadLogo = (file: any): boolean => {
    setFileList([])
    if (
      file.type === 'image/jpeg' ||
      file.type === 'image/png' ||
      file.type === 'image/svg+xml'
    ) {
      setFileList((prev) => {
        return [...prev, file]
      })
      setValidFileFormat(false)
      return false
    } else {
      setValidFileFormat(true)
      return true
    }
  }

  useEffect(() => {
    setViewMode(props.viewMode)
    setselectedCompany(props.selectedCompany)
    if (props.viewMode === 'new') {
      formik.resetForm({
        values: initialFieldValues,
      })
    }
  }, [props.viewMode, props.selectedCompany])

  const [notify, setNotify] = useState({
    isOpen: false,
    message: '',
    type: '',
  })

  const onUpdateSuccess = () => {
    setNotify({
      isOpen: true,
      message: 'Success Alert:- Company is Updated successfully !',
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

  const stringRegExp = /^[a-z-A-Z-\_\,-\/\&\ ]*$/
  const numberRegExp = /^[0-9]*$/
  const validationSchema = Yup.object().shape({
    name: Yup.string().required('Company Name is required !'),
    referenceNumberPrefix: Yup.string().required(
      'Reference  Number Prefix is Required'
    ),
    email: Yup.string()
      .email('Please Insert The Correct Email')
      .required('Email is required'),
    phone: Yup.string()
      .required('Mobile Number is required')
      .min(10)
      .max(10)
      .matches(numberRegExp, 'Please Insert The Correct Input '),
    address: Yup.string().required('Company Address is required !'),
    tinNumber: Yup.string().required('Company tinNumber is required !'),
  })

  const formik = useFormik({
    initialValues: selectedCompany,
    onSubmit: (values) => {
      const formData = new FormData()
      fileList.forEach((file: any) => {
        formData.append('logoAttachement', file)
      })
      formData.append('name', values.name)
      formData.append('address', values.address)
      formData.append('email', values.email)
      formData.append('description', values.description)
      formData.append('phone', values.phone)
      formData.append('tinNumber', values.tinNumber)
      formData.append('referenceNumberPrefix', values.referenceNumberPrefix)

      props.updateCompany(
        selectedCompany.id,
        formData,
        onUpdateSuccess,
        onUpdateError
      )
    },
    validationSchema: validationSchema,
  })

  const onReset = () => {
    formik.resetForm({
      values: initialFieldValues,
    })
  }
  return (
    <div className="insidefrontcontainer">
      <Card
        title={'Update Company'}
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
                  label="Company Name"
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
                  label="Phone Number"
                  required
                  {...formik.getFieldProps('phone')}
                  error={
                    formik.touched.phone && formik.errors.phone
                      ? formik.errors.phone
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
                <Controls.Input
                  variant="outlined"
                  label="TIN"
                  {...formik.getFieldProps('tinNumber')}
                  error={
                    formik.touched.tinNumber && formik.errors.tinNumber
                      ? formik.errors.tinNumber
                      : ''
                  }
                ></Controls.Input>
                <Controls.Input
                  variant="outlined"
                  label="Reference Number Prefix"
                  {...formik.getFieldProps('referenceNumberPrefix')}
                  error={
                    formik.touched.referenceNumberPrefix &&
                    formik.errors.referenceNumberPrefix
                      ? formik.errors.referenceNumberPrefix
                      : ''
                  }
                ></Controls.Input>
                <Card>
                  <Row gutter={[20, 20]} justify="start">
                    {selectedCompany.logo != null &&
                      selectedCompany.logo != undefined &&
                      selectedCompany.logo.filePath != undefined && (
                        <Col xs={8}>
                          <img
                            alt="Logo Image"
                            style={{
                              width: '100%',
                              maxWidth: 150,
                              maxHeight: 50,
                              height: 50,
                            }}
                            src={
                              appUrl +
                              `Clients/download-file?filePath=${selectedCompany.logo.filePath}`
                            }
                          />
                        </Col>
                      )}

                    <Col xs={8}>
                      <Upload
                        listType="picture"
                        defaultFileList={[...fileList]}
                        beforeUpload={beforeUploadLogo}
                        className="upload-list-inline"
                        maxCount={1}
                      >
                        <ButtonAnt
                          icon={<UploadOutlined translate={undefined} />}
                        >
                          Logo Image
                        </ButtonAnt>
                        <br />
                        {fileRequired ? (
                          <span className="text-danger">
                            Logo Image is Required
                          </span>
                        ) : null}

                        {validFileFormat ? (
                          <span className="text-danger">
                            Invalid file format, Please upload a valid image in
                            JPG or PNG format only!
                          </span>
                        ) : null}
                      </Upload>
                    </Col>
                  </Row>
                </Card>
              </Grid>
            </Grid>

            <Grid item xs={6} className="buttonholderform">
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
  companystate: state.COMPANY_REDUCER.companystate,
})

const mapActionsToProps = {
  updateCompany: actionCreators.update,
}

export default connect(mapStateToProps, mapActionsToProps)(EditCompany as any)
