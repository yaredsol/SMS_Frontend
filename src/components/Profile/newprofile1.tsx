import React, { useEffect, useState } from 'react'
import { makeStyles } from 'tss-react/mui'
import { connect } from 'react-redux'
import Controls from '../../uicontrols/commonFormControls/Controls'
import { Form } from '../../uicontrols/commonFormControls/Form'
import { Grid, Button } from '@mui/material'
import { Card, Upload, Button as ButtonAnt, List, Typography } from 'antd'
import Avatar from '@mui/material/Avatar'
import { useFormik, Formik } from 'formik'
import * as Yup from 'yup'
import { userActions } from '../../state/actionCreators/userActions'
import * as actionCreators from '../../state/actionCreators/roleManagementActions'
import { userService } from '../../shared/auth/user-services'
import { appUrl } from '../../AppURI'
import { useNavigate, useLocation } from 'react-router-dom'
import Notification from '../../uicontrols/Notification'
import { userServiceOther } from '../../_services/userService'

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

const Profile = ({ ...props }) => {
  const { classes, cx } = useStyles({})
  const navigate = useNavigate()
  const { className } = props
  const [fileList, setFileList] = useState<any[]>([])
  const user = userService.currentRole
  const token = userService.token
  const [isLoading, setIsLoading] = useState(false)
  const [grideSize, setGridSize] = useState<any>(8)
  const [validFileFormat, setValidFileFormat] = useState(false)
  const [notify, setNotify] = useState({
    isOpen: false,
    message: '',
    type: '',
  })

  useEffect(() => {
    props.fetchByUserAccoutId(user.id)
  }, [])

  const responce: any = props.userState
  const result: any[] = [props.userState]

  const onCreateSuccess = () => {
    setNotify({
      isOpen: true,
      message: 'Success Alert:- Your Profile Photo is Uploaded Successfully !',
      type: 'primary',
    })
    setTimeout(() => {
      if (userServiceOther.userValue) {
        userServiceOther.logout()
        localStorage.removeItem('user')
        localStorage.removeItem('refreshToken')
        localStorage.removeItem('token')
        navigate('/login')
      }
    }, 2000)
  }
  const onCreateError = (action: any) => {
    setNotify({
      isOpen: true,
      message: action,
      type: 'error',
    })
  }

  const onUpdateSuccess = () => {
    setNotify({
      isOpen: true,
      message: 'Success Alert:- Your Profile is Updated Successfully !',
      type: 'primary',
    })
    setTimeout(() => {
      if (userServiceOther.userValue) {
        userServiceOther.logout()
        localStorage.removeItem('user')
        localStorage.removeItem('refreshToken')
        localStorage.removeItem('token')
        navigate('/login')
      }
    }, 2000)
  }
  const onUpdateError = (action: any) => {
    setNotify({
      isOpen: true,
      message: action,
      type: 'error',
    })
  }

  const beforeUpload = (file: any): boolean => {
    setFileList([])
    if (file.type === 'image/jpeg' || file.type === 'image/png') {
      setValidFileFormat(false)
      setFileList((prev) => {
        return [...prev, file]
      })
      return false
    } else {
      setValidFileFormat(true)
      return true
    }
  }

  const formik = useFormik({
    initialValues: user,
    onSubmit: (values) => {
      props.updateAccount(user.id, values, onUpdateSuccess, onUpdateError)
    },
  })

  const onUpload = () => {
    const formData = new FormData()
    fileList.forEach((file: any) => {
      formData.set(`file`, file)
      formData.append('file', file)
      formData.append('id', user.id)
    })
    validFileFormat
      ? null
      : props.uploadPhoto(formData, onCreateSuccess, onCreateError)
  }

  return (
    <div className="profileContainer">
      <Grid
        container
        spacing={2}
        justifyContent="center"
        alignItems="stretch"
        className="pro-image"
        style={{ marginTop: 50 }}
      >
        <Grid item xs={grideSize}>
          <Card title="Profile">
            <Grid container spacing={3}>
              <>
                <Grid item xs={12}>
                  <Grid container spacing={2}>
                    <Grid item xs={12}>
                      <Upload
                        listType="picture"
                        defaultFileList={[...fileList]}
                        beforeUpload={beforeUpload}
                        className="upload-list-inline"
                        onChange={() => {
                          onUpload
                        }}
                        maxCount={1}
                      >
                        {responce.userPhoto == undefined ? (
                          <Avatar className="profilepagephoto"></Avatar>
                        ) : (
                          <Avatar
                            src={
                              appUrl +
                              `UserAccounts/download-profile-photo?filePath=${responce.userPhoto.filePath}`
                            }
                            className="profilepagephoto"
                          ></Avatar>
                        )}
                        {validFileFormat ? (
                          <span className="text-danger">
                            {' '}
                            Invalid file format, Only jpg,jpeg and png files are
                            allowed!
                          </span>
                        ) : null}
                      </Upload>
                    </Grid>
                    <Grid item xs={12}>
                      <Button
                        variant="outlined"
                        color="primary"
                        className="editprofilebutton"
                        onClick={onUpload}
                      >
                        Upload Photo
                      </Button>
                    </Grid>
                  </Grid>
                </Grid>
              </>
            </Grid>
          </Card>
        </Grid>
      </Grid>
      <Notification notify={notify} setNotify={setNotify} />
    </div>
  )
}

function mapStateToProps(state: any) {
  console.log('Redux state:', state) // Log the entire state to inspect the structure
  const userState = state.ROLE_MANAGEMENT_REDUCER.userState
  const { updateing } = state.REDUCER
  return { updateing, userState }
}

const mapActionsToProps = {
  update: actionCreators.updateAccount,
  uploadPhoto: userActions.uploadFile,
  fetchByUserAccoutId: actionCreators.fetchById,
  updateAccount: actionCreators.updateAccount,
}

const connectedRegisterPage = connect(
  mapStateToProps,
  mapActionsToProps
)(Profile)
export { connectedRegisterPage as Profile }

import React, { useState, useEffect } from 'react'
import { userServiceOther } from '../../_services/userService'
import { userService } from '../../shared/auth/user-services'
import { Grid, Button } from '@mui/material'
import { Form } from '../../uicontrols/commonFormControls/Form'
import * as actionCreators from '../../state/actionCreators/roleManagementActions'
import { makeStyles } from 'tss-react/mui'
import { connect } from 'react-redux'
import Controls from '../../uicontrols/commonFormControls/Controls'
import Notification from '../../uicontrols/Notification'
import { Card, Button as ButtonAnt, Upload, Col, Row, DatePicker } from 'antd'
import { CloseCircleOutlined, UploadOutlined } from '@ant-design/icons'
import { useFormik } from 'formik'
import * as Yup from 'yup'
import { FormControl, MenuItem } from '@mui/material'
import { CollectionQuery } from '../../shared/collection-query/collection.model'
import dayjs from 'dayjs'
import { appUrl } from '../../AppURI'
import Avatar from '@mui/material/Avatar'
import { useNavigate, useLocation } from 'react-router-dom'
interface CONTROL_STATE {
  userPhoto: any
}

const initialFieldValues: CONTROL_STATE = {
  userPhoto: '',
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

const Profile = ({ ...props }) => {
  const user = userService.currentRole
  const token = userService.token
  const [viewMode, setViewMode] = useState('edit')
  const { classes, cx } = useStyles({})
  const { className } = props
  const navigate = useNavigate()
  const [isLoading, setIsLoading] = useState(false)
  const [resetKey, setResetKey] = React.useState(0)
  const [validFileFormatPhoto, setValidFileFormatPhoto] = useState(false)
  const [fileListPhoto, setFileListPhoto] = useState<any[]>([])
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
  console.log('newupdate', userId)
  useEffect(() => {
    props.fetchByUserAccoutId(userId)
  }, [request])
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

  const onUpdateSuccess = () => {
    setNotify({
      isOpen: true,
      message: 'Success Alert:- Your Profile Photo is Uploaded Successfully !',
      type: 'primary',
    })
    setTimeout(() => {
      if (userServiceOther.userValue) {
        userServiceOther.logout()
        localStorage.removeItem('user')
        localStorage.removeItem('refreshToken')
        localStorage.removeItem('token')
        navigate('/login')
      }
    }, 2000)
  }

  const onUpdateError = (action: any) => {
    setNotify({
      isOpen: true,
      message: action,
      type: 'error',
    })
  }

  const formik = useFormik({
    initialValues: initialFieldValues,
    onSubmit: (values) => {
      setIsLoading(true)
      const formData = new FormData()
      fileListPhoto.forEach((file: any) => {
        formData.append('employeeNationalIdentificationAttachment', file)
      })

      props.updateAccount(userId, formData, onUpdateSuccess, onUpdateError)
    },
  })
  return (
    <div className="insidefrontcontainer">
      <Card
        title="Update Employee"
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
            <Grid item xs={12}>
              <Card>
                {props.fetchByUserAccoutId.userPhoto == undefined ? (
                  <Avatar className="profilepagephoto"></Avatar>
                ) : (
                  <Avatar
                    src={
                      appUrl +
                      `UserAccounts/download-profile-photo?filePath=${props.fetchByUserAccoutId.userPhoto.filePath}`
                    }
                    className="profilepagephoto"
                  ></Avatar>
                )}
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
                      Invalid file format, Please upload a valid image in JPG or
                      PNG format only!
                    </span>
                  ) : null}
                </Upload>
              </Card>
            </Grid>
            <Grid item xs={6} className="buttonholderform">
              <div className="button">
                <Button
                  variant="contained"
                  color="primary"
                  type="submit"
                  className={classes.smMargin}
                >
                  Update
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
  userState: state.ROLE_MANAGEMENT_REDUCER.userState,
})

const mapActionsToProps = {
  updateAccount: actionCreators.updateAccount,
  fetchByUserAccoutId: actionCreators.fetchById,
}
//    *********** Code Ended For: The state and actions declaration. ***********

export default connect(mapStateToProps, mapActionsToProps)(Profile as any)
