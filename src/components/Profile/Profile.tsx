import React, { useState, useEffect } from 'react'
import { Grid, Button } from '@mui/material'
import { Form } from '../../uicontrols/commonFormControls/Form'
import { userActions } from '../../state/actionCreators/userActions'
import * as actionCreators from '../../state/actionCreators/roleManagementActions'
import { makeStyles } from 'tss-react/mui'
import { connect } from 'react-redux'
import Notification from '../../uicontrols/Notification'
import { Card, Button as ButtonAnt, Upload, Col, Row, DatePicker } from 'antd'
import { useFormik } from 'formik'
import { CollectionQuery } from '../../shared/collection-query/collection.model'
import { appUrl } from '../../AppURI'
import { userServiceOther } from '../../_services/userService'
import { useNavigate, useLocation } from 'react-router-dom'
import { userService } from '../../shared/auth/user-services'
import Avatar from '@mui/material/Avatar'
import { CloseCircleOutlined } from '@ant-design/icons'

interface CONTROL_STATE {
  employeeNationalIdentification: any
}

const initialFieldValues: CONTROL_STATE = {
  employeeNationalIdentification: '',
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
  const [viewMode, setViewMode] = useState('edit')
  const { classes, cx } = useStyles({})
  const navigate = useNavigate()
  const { className } = props
  const [isLoading, setIsLoading] = useState(false)
  const [resetKey, setResetKey] = React.useState(0)
  const [validFileFormatPhoto, setValidFileFormatPhoto] = useState(false)
  const [fileListPhoto, setFileListPhoto] = useState<any[]>([])
  const [grideSize, setGridSize] = useState<any>(8)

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
  useEffect(() => {
    props.fetchByUserAccoutId(user.id)
  }, [])
  const userData: any = props.userState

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
    }),
      navigate('/home')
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
      formData.append('id', user.id)
      fileListPhoto.forEach((file: any) => {
        formData.append('file', file)
      }),
        props.uploadPhoto(formData, onUpdateSuccess, onUpdateError)
    },
  })

  return (
    <div className="insidefrontcontainer">
      <Grid alignItems="center">
        <Card
          title="Profile"
          extra={
            <a onClick={props.closeedit}>
              <CloseCircleOutlined translate={undefined} />
            </a>
          }
        >
          <Form
            autoComplete="off"
            noValidate
            className={cx(classes.root, className)}
            onSubmit={formik.handleSubmit}
          >
            <Grid item xs={grideSize}>
              <Grid container>
                <>
                  <Grid item xs={12}>
                    <Grid container>
                      <Grid item xs={12}>
                        <div className="profileContainer">
                          <Upload
                            listType="picture"
                            defaultFileList={[...fileListPhoto]}
                            beforeUpload={beforeUploadPhoto}
                            className="upload-list-inline"
                            maxCount={1}
                          >
                            {userData.userPhoto == undefined ? (
                              <Avatar className="profilepagephoto"></Avatar>
                            ) : (
                              <Avatar
                                src={
                                  appUrl +
                                  `UserAccounts/download-profile-photo?filePath=${userData.userPhoto.filePath}`
                                }
                                className="profilepagephoto"
                              ></Avatar>
                            )}

                            <br />
                            {validFileFormatPhoto ? (
                              <span className="text-danger">
                                {' '}
                                Invalid file format, Only jpg,jpeg and png files
                                are allowed!
                              </span>
                            ) : null}
                            <div
                              style={{
                                marginLeft: '19rem',
                              }}
                            >
                              <Button
                                variant="contained"
                                color="primary"
                                className="editprofilebutton"
                              >
                                Upload Profile Picture
                              </Button>
                            </div>
                          </Upload>
                        </div>
                      </Grid>
                    </Grid>

                    <div
                      style={{
                        margin: '0px auto',
                        marginTop: 20,
                        textAlign: 'center',
                        fontSize: 20,
                        paddingRight: '59px',
                      }}
                    >
                      <h1 className="t-name">{userData.fullName}</h1>
                    </div>
                    <div
                      style={{
                        marginTop: 20,
                        marginLeft: 10,
                      }}
                    >
                      <h6>
                        <b>Email Address:</b> {userData.email}
                      </h6>
                    </div>

                    <div
                      style={{
                        marginTop: 15,
                        marginLeft: 10,
                      }}
                    >
                      <h6>
                        <b>Phone Number:</b> {userData.phone}
                      </h6>
                    </div>
                  </Grid>
                </>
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
            </Grid>
          </Form>
        </Card>
      </Grid>

      <Notification notify={notify} setNotify={setNotify} />
    </div>
  )
}

const mapStateToProps = (state: any) => ({
  userState: state.ROLE_MANAGEMENT_REDUCER.userState,
})

const mapActionsToProps = {
  fetchByUserAccoutId: actionCreators.fetchById,
  uploadPhoto: userActions.uploadFile,
}
//    *********** Code Ended For: The state and actions declaration. ***********

export default connect(mapStateToProps, mapActionsToProps)(Profile as any)
