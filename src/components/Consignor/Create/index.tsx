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
import * as actionCreators from '../../../state/actionCreators/consignorAction'
import { appUrl } from '../../../AppURI'
import { Button as ButtonAnt } from 'antd'

interface CONTROL_STATE {
  name: string
  address: string
  email: string
  consignorRepresentative: string
  representativeEmail: string
  representativePhone: any
  logo: any
  website: any
}

const initialFieldValues: CONTROL_STATE = {
  name: '',
  address: '',
  email: '',
  consignorRepresentative: '',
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

const CreateConsignor = ({ ...props }) => {
  const [viewMode, setViewMode] = useState('new')
  const [selectedConsignor, setselectedConsignor] = useState<any>(
    props.selectedConsignor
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
    setselectedConsignor(props.selectedConsignor)
    if (props.viewMode === 'new') {
      formik.resetForm({
        values: initialFieldValues,
      })
    }
  }, [props.viewMode, props.selectedConsignor])

  const [notify, setNotify] = useState({
    isOpen: false,
    message: '',
    type: '',
  })

  const onUpdateSuccess = () => {
    setNotify({
      isOpen: true,
      message: 'Success Alert:- Consignor is Updated successfully !',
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
      message: 'Success Alert:- Consignor is Created Successfully !',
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
    name: Yup.string()
      .matches(stringRegExp, 'Please Insert The Correct Input ')
      .required('Consignor Name is required !'),
    email: Yup.string().email('Please Insert The Correct Email'),
    consignorRepresentative: Yup.string().matches(
      stringRegExp,
      'Please Insert The Correct Input '
    ),
    representativeEmail: Yup.string().email('Please Insert The Correct Email'),
    representativePhone: Yup.string()
      .min(10)
      .max(10)
      .matches(numberRegExp, 'Please Insert The Correct Input '),
  })

  const formik = useFormik({
    initialValues: selectedConsignor,
    onSubmit: (values) => {
      const formData = new FormData()
      fileList.forEach((file: any) => {
        formData.append('logoAttachement', file)
      })
      formData.append('name', values.name)
      formData.append('address', values.address)
      formData.append('email', values.email)
      formData.append('consignorRepresentative', values.consignorRepresentative)
      formData.append('representativeEmail', values.representativeEmail)
      formData.append('representativePhone', values.representativePhone)
      formData.append('website', values.website)

      if (props.viewMode === 'new') {
        props.createConsignor(formData, onCreateSuccess, onCreateError)
      } else {
        props.updateConsignor(
          selectedConsignor.id,
          formData,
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
  }
  return (
    <div className="insidefrontcontainer">
      <Card
        title={viewMode == 'new' ? 'Create Consignor' : 'Update Consignor'}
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
                  label="Consignor Name"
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
                  label="Consignor Address"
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
                  label="Consignor Email"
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
                  label="Consignor Representative Name"
                  multiline
                  {...formik.getFieldProps('consignorRepresentative')}
                  error={
                    formik.touched.consignorRepresentative &&
                    formik.errors.consignorRepresentative
                      ? formik.errors.consignorRepresentative
                      : ''
                  }
                ></Controls.Input>
                <Controls.Input
                  variant="outlined"
                  label="Consignor Representative Email"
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
                  label="Consignor Representative Phone (09...)"
                  multiline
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
                  label="Consignor Website"
                  multiline
                  {...formik.getFieldProps('website')}
                  error={
                    formik.touched.website && formik.errors.website
                      ? formik.errors.website
                      : ''
                  }
                ></Controls.Input>
                <Card>
                  <Row gutter={[20, 20]} justify="start">
                    {selectedConsignor.logo != null &&
                      selectedConsignor.logo != undefined &&
                      selectedConsignor.logo.filePath != undefined && (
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
                              `Consignors/download-file?filePath=${selectedConsignor.logo.filePath}`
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
  consignorstate: state.CONSIGNOR_REDUCER.consignorstate,
})

const mapActionsToProps = {
  createConsignor: actionCreators.create,
  updateConsignor: actionCreators.update,
}

export default connect(
  mapStateToProps,
  mapActionsToProps
)(CreateConsignor as any)
