import { Autocomplete } from '@mui/material'
import { Select, Card, SelectProps, Checkbox, Col, Row } from 'antd'
import React, { useEffect, useState } from 'react'
import { connect } from 'react-redux'
import * as actionCreators from '../../../state/actionCreators/userRoleActions'
import * as actionRole from '../../../state/actionCreators/roleActions'
import { makeStyles } from 'tss-react/mui'
import { appUrl } from '../../../AppURI'
import { Grid, Button } from '@mui/material'
import Notification from '../../../uicontrols/Notification'
import ArrowBackIosIcon from '@mui/icons-material/ArrowBackIos'
import axios from 'axios'
import { useFormik } from 'formik'
import { userService } from '../../../shared/auth/user-services'
import Controls from '../../../uicontrols/commonFormControls/Controls'
import { Form } from '../../../uicontrols/commonFormControls/Form'

interface CONTROL_STATE {
  userAccountId: any
  roleId: any
}

const initialFieldValues: CONTROL_STATE = {
  userAccountId: '',
  roleId: '',
}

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

interface ItemProps {
  label: string
  value: string
}

interface ItemPropsTwo {
  label: string
  value: string
}

const AddRole = ({ ...props }) => {
  const [selectedAccount, setSelectedAccount] = useState(props.selectedAccount)
  const role: any[] = props.rolestate
  const { className } = props
  const { Option } = Select
  const data = props.selectedAccount
  const [roleSelected, setRoleSelected] = useState()
  const [roleNameSelected, setRoleNameSelected] = useState()
  const [isRoleSelected, setIsRoleSelected] = useState(true)
  const { classes, cx } = useStyles({})
  const [value, setValue] = useState<any>([])
  const [checkAll, setCheckAll] = useState(false)
  const [selectedDepartmentIds, setSelectedDepartmentId] = useState<any>([])
  const CheckboxGroup = Checkbox.Group
  const [isDepartment, setIsDepartment] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [valueStream, setStreamValue] = useState<any>([])

  const [notify, setNotify] = useState({
    isOpen: false,
    message: '',
    type: '',
  })
  interface ItemProps2 {
    label: string
    value: string
  }
  const onCreateSuccess = () => {
    setNotify({
      isOpen: true,
      message: 'Success Alert:- Role is Assign Successfully !',
      type: 'primary',
    })
    setTimeout(() => {
      setIsLoading(false)
      onClose()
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
    }, 2000)
  }

  const [roleOptions, setRoleOptions] = useState([])
  useEffect(() => {
    const getBatch = (url: string = appUrl + 'Roles') => {
      axios
        .create({
          headers: {
            Authorization: `Bearer ${userService.token}`,
          },
        })
        .get(url + `/get-name-by-user-id?userId=${data.userAccountId}`)
        .then((rowdata) => setRoleOptions(rowdata.data))
        .catch((err) => console.log(err))
      return
    }
    getBatch()
  }, [])

  const onClose = () => {
    props.fetchByIdUsers(data.userAccountId, onFetchAllSuccess, onFetchAllError)
    props.closeedit()
  }

  const onFetchAllSuccess = () => {}
  const onFetchAllError = () => {}

  const onCancel = () => {
    props.fetchByIdUsers(
      selectedAccount.userAccountId,
      onFetchAllSuccess,
      onFetchAllError
    )
    props.closeedit()
  }

  let sendData
  const validateControlSelection = () => {
    if (roleSelected === null || roleSelected === undefined) {
      setIsRoleSelected(false)
    } else {
      setIsRoleSelected(true)
    }
  }

  const formik = useFormik({
    initialValues: initialFieldValues,
    onSubmit: (values) => {
      if (roleSelected === null || roleSelected === undefined) {
        setIsRoleSelected(false)
      } else {
        setIsRoleSelected(true)
        setIsSubmitting(true)
        sendData = {
          userAccountId: props.selectedAccount.userAccountId,
          roleId: roleSelected,
          departmentIds: selectedDepartmentIds,
          collageIds: value,
          streamIds: valueStream,
        }
        props.createUserRole(sendData, onCreateSuccess, onCreateError)
      }
    },
  })
  return (
    <Card
      title="User Role Assign"
      extra={
        <a onClick={onCancel}>
          <ArrowBackIosIcon />
        </a>
      }
    >
      <div>
        <Grid container spacing={0}>
          <Grid item xs={12}>
            <Form
              autoComplete="off"
              noValidate
              className={cx(classes.root, className)}
              onSubmit={formik.handleSubmit}
            >
              <Grid container spacing={1}>
                <Grid item xs={12}>
                  <Card>
                    <Autocomplete
                      options={roleOptions}
                      id="roleId"
                      disableClearable
                      //@ts-ignore
                      getOptionLabel={(item) => item.name}
                      onChange={(event: any, newValue: any | null) => {
                        if (
                          roleSelected === null ||
                          roleSelected === undefined
                        ) {
                          setIsRoleSelected(false)
                        } else {
                          setIsRoleSelected(true)
                        }
                        setRoleSelected(newValue.id)
                        setRoleNameSelected(newValue.name)
                        setIsRoleSelected(true)
                      }}
                      onBlur={() => {
                        if (
                          roleSelected === null ||
                          roleSelected === undefined
                        ) {
                          setIsRoleSelected(false)
                        } else {
                          setIsRoleSelected(true)
                        }
                      }}
                      renderInput={(params) => (
                        <Controls.Input
                          {...params}
                          variant="outlined"
                          label="Role"
                          error={!isRoleSelected ? 'Role is Required' : ''}
                        ></Controls.Input>
                      )}
                    />
                  </Card>
                </Grid>

                <Grid item xs={12} className="buttonholderform">
                  <Button
                    variant="contained"
                    color="primary"
                    type="submit"
                    className={classes.smMargin}
                    onClick={validateControlSelection}
                    disabled={isSubmitting}
                  >
                    {isSubmitting ? 'Submitting...' : 'Submit'}
                  </Button>
                </Grid>
              </Grid>
            </Form>
          </Grid>
        </Grid>
        <Notification notify={notify} setNotify={setNotify} />
      </div>
    </Card>
  )
}
const mapStateToProps = (state: any) => ({
  userrolestate: state.USERROLE_REDUCER.userrolestate,
  rolestate: state.ROLE_REDUCER.rolestate,
})

const mapActionsToProps = {
  createUserRole: actionCreators.create,
  fetchRole: actionRole.fetchRole,
  fetchByIdUsers: actionCreators.fetchByUserId,
}
export default connect(mapStateToProps, mapActionsToProps)(AddRole as any)
