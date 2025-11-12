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
import * as actionCreators from '../../../state/actionCreators/clientAction'
import { appUrl } from '../../../AppURI'
import { Button as ButtonAnt } from 'antd'

interface CONTROL_STATE {
  name: string
  address: string
  email: string
  clientRepresentative: string
  representativeEmail: string
  representativePhone: any
  logo: any
  website: any
}

const initialFieldValues: CONTROL_STATE = {
  name: '',
  address: '',
  email: '',
  clientRepresentative: '',
  representativeEmail: '',
  representativePhone: '',
  logo: '',
  website: '',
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

const CreateClient = ({ ...props }) => {
  const [viewMode, setViewMode] = useState('new')
  const [selectedClient, setselectedClient] = useState<any>(
    props.selectedClient
  )
  const { classes, cx } = useStyles({})
  const { className } = props
  const [isLoading, setIsLoading] = useState(false)
  const [validFileFormat, setValidFileFormat] = useState(false)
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
    setselectedClient(props.selectedClient)
    if (props.viewMode === 'new') {
      formik.resetForm({
        values: initialFieldValues,
      })
    }
  }, [props.viewMode, props.selectedClient])

  const [notify, setNotify] = useState({
    isOpen: false,
    message: '',
    type: '',
  })

  const onUpdateSuccess = () => {
    setNotify({
      isOpen: true,
      message: 'Success Alert:- Client is Updated successfully !',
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
      message: 'Success Alert:- Client is Created Successfully !',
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
  const numberRegExp = /^\d+(\.\d{0,2})?$/
  const validationSchema = Yup.object().shape({
    name: Yup.string().required('Client Name is required !'),
    email: Yup.string().email('Please Insert The Correct Email'),
    representativeEmail: Yup.string().email('Please Insert The Correct Email'),
    representativePhone: Yup.string()
      .min(10)
      .max(10)
      .matches(numberRegExp, 'Please Insert The Correct Input '),
  })

  const formik = useFormik({
    initialValues: selectedClient,
    onSubmit: (values) => {
      if (validFileFormat == false) {
        const formData = new FormData()
        fileList.forEach((file: any) => {
          formData.append('logoAttachement', file)
        })
        formData.append('name', values.name)
        formData.append('address', values.address)
        formData.append('email', values.email)
        formData.append('clientRepresentative', values.clientRepresentative)
        formData.append('representativeEmail', values.representativeEmail)
        formData.append('representativePhone', values.representativePhone)
        formData.append('website', values.website)
        if (props.viewMode === 'new') {
          props.createClient(formData, onCreateSuccess, onCreateError)
        } else {
          props.updateClient(
            selectedClient.id,
            formData,
            onUpdateSuccess,
            onUpdateError
          )
        }
      }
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
        title={viewMode == 'new' ? 'Create Client' : 'Update Client'}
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
                  label="Client Name"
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
                  label="Client Address"
                  required
                  multiline
                  {...formik.getFieldProps('address')}
                  error={
                    formik.touched.address && formik.errors.address
                      ? formik.errors.address
                      : ''
                  }
                ></Controls.Input>
                <Controls.Input
                  variant="outlined"
                  label="Client Email"
                  multiline
                  {...formik.getFieldProps('email')}
                  error={
                    formik.touched.email && formik.errors.email
                      ? formik.errors.email
                      : ''
                  }
                ></Controls.Input>
                <Controls.Input
                  variant="outlined"
                  label="Client Representative Name"
                  multiline
                  required
                  {...formik.getFieldProps('clientRepresentative')}
                  error={
                    formik.touched.clientRepresentative &&
                    formik.errors.clientRepresentative
                      ? formik.errors.clientRepresentative
                      : ''
                  }
                ></Controls.Input>
                <Controls.Input
                  variant="outlined"
                  label="Client Representative Email"
                  multiline
                  {...formik.getFieldProps('representativeEmail')}
                  error={
                    formik.touched.representativeEmail &&
                    formik.errors.representativeEmail
                      ? formik.errors.representativeEmail
                      : ''
                  }
                ></Controls.Input>
                <Controls.Input
                  variant="outlined"
                  label="Client Representative Phone (09..)"
                  multiline
                  required
                  {...formik.getFieldProps('representativePhone')}
                  error={
                    formik.touched.representativePhone &&
                    formik.errors.representativePhone
                      ? formik.errors.representativePhone
                      : ''
                  }
                ></Controls.Input>
                <Controls.Input
                  variant="outlined"
                  label="Client Website"
                  multiline
                  {...formik.getFieldProps('website')}
                  error={
                    formik.touched.website && formik.errors.website
                      ? formik.errors.website
                      : ''
                  }
                ></Controls.Input>
                <Card>
                  <Row gutter={[16, 16]} justify="start">
                    {/* Display the logo if available */}
                    {selectedClient.logo && selectedClient.logo.filePath && (
                      <Col xs={24} sm={12} md={8} lg={6}>
                        {' '}
                        {/* Responsive column */}
                        <img
                          alt="Logo Image"
                          style={{
                            width: '100%',
                            maxWidth: '80px',
                            height: 'auto',
                            objectFit: 'contain',
                          }}
                          src={
                            appUrl +
                            `Clients/download-file?filePath=${selectedClient.logo.filePath}`
                          }
                        />
                      </Col>
                    )}

                    {/* Upload Button */}
                    <Col xs={24} sm={12} md={16} lg={18}>
                      <Upload
                        listType="picture"
                        defaultFileList={[...fileList]}
                        beforeUpload={beforeUploadLogo}
                        className="upload-list-inline"
                        maxCount={1}
                      >
                        <ButtonAnt icon={<UploadOutlined />}>
                          Logo Image
                        </ButtonAnt>
                      </Upload>
                      {/* File Format Validation */}
                      {validFileFormat && (
                        <div className="text-danger">
                          Invalid file format. Please upload a valid image in
                          JPG or PNG format only!
                        </div>
                      )}
                    </Col>
                  </Row>
                </Card>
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
  clientstate: state.CLIENT_REDUCER.clientstate,
})

const mapActionsToProps = {
  createClient: actionCreators.create,
  updateClient: actionCreators.update,
}

export default connect(mapStateToProps, mapActionsToProps)(CreateClient as any)
