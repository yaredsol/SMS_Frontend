import React, { useState, useEffect } from 'react'
import { Grid, Button, FormControl, MenuItem } from '@mui/material'
import { Form } from '../../../../uicontrols/commonFormControls/Form'
import { makeStyles } from 'tss-react/mui'
import { connect } from 'react-redux'
import { Select, SelectProps } from 'antd'
import { useFormik } from 'formik'
import { Card } from 'antd'
import * as Yup from 'yup'
import Notification from '../../../../uicontrols/Notification'
import * as actionCreators from '../../../../state/actionCreators/rolePermissionAction'
import * as actionPermission from '../../../../state/actionCreators/permissionActions'
import { CloseCircleOutlined } from '@ant-design/icons'
import { CollectionQuery } from '../../../../shared/collection-query/collection.model'

interface CONTROL_STATE {
  permissionIds: any
  roleId: any
}

const initialFieldValues: CONTROL_STATE = {
  roleId: '',
  permissionIds: '',
}

interface ItemPropsThree {
  label: any
  value: any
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

const AddPermission = ({ ...props }) => {
  const [viewMode, setViewMode] = useState('new')
  const [selectedRole, setselectedRole] = useState<any>(props.selectedRole)
  const [selectedEmployee, setSelectedEmployee] = useState()
  const [selectedPermissionId, setSelectedPermissionId] = useState<any>({})
  const { classes, cx } = useStyles({})
  const { className } = props
  const { Option } = Select
  const [isLoading, setIsLoading] = useState(false)

  const onFetchAllSuccess = () => {
    setIsLoading(false)
  }

  const onFetchAllError = () => {
    setIsLoading(false)
  }
  const [request, setRequest] = useState<CollectionQuery>({
    pageNumber: 1,
    pageSize: 5,
    filters: [],
  })

  useEffect(() => {
    props.fetchPermission(selectedRole.id, onFetchAllSuccess, onFetchAllError)
  }, [])

  const [notify, setNotify] = useState({
    isOpen: false,
    message: '',
    type: '',
  })

  const onCreateSuccess = () => {
    setNotify({
      isOpen: true,
      message: 'Success Alert:- Permission For Role is Added Successfully !',
      type: 'primary',
    })
    setTimeout(() => {
      setIsLoading(false)
      props.closeedit()
      props.fetchAllRolePermission(
        selectedRole.id,
        onFetchAllSuccess,
        onFetchAllError,
        request
      )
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
    }, 2000)
  }
  const [permissionSelected, setPermissionSelected] = useState(true)

  const handleChange = (value: any) => {
    const result: any[] = value
    setSelectedPermissionId(result)
    if (selectedPermissionId.length > 0) {
      setPermissionSelected(true)
    } else {
      setPermissionSelected(false)
    }
  }
  const validateInput = () => {
    if (selectedPermissionId.length > 0) {
      setPermissionSelected(true)
    } else {
      setPermissionSelected(false)
    }
  }

  const permission: SelectProps['options'] = []
  props.permissionnamestate.map((item: any) => {
    return permission.push({
      key: item.id,
      label: item.permissionTitle,
      value: item.id,
    })
  })

  const formik = useFormik({
    initialValues: initialFieldValues,
    onSubmit: (values) => {
      values.roleId = selectedRole.id
      if (selectedPermissionId.length > 0) {
        setIsLoading(true)
        values.permissionIds = selectedPermissionId
        props.AddPermission(values, onCreateSuccess, onCreateError)
      }
    },
  })

  return (
    <div>
      <Card
        title="Add Permission"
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
              <div>
                <Select
                  mode="multiple"
                  placeholder="Select Permissions"
                  onChange={handleChange}
                  className="selectbox"
                  style={{ marginLeft: '6px' }}
                  //@ts-ignore
                  options={permission}
                  optionFilterProp={'label'}
                  maxTagCount={5}
                />
              </div>
              {permissionSelected ? (
                false
              ) : (
                <span className="text-danger">
                  Please select at least one permission
                </span>
              )}
            </Grid>

            <Grid item xs={6} className="buttonholderform">
              <Button
                variant="contained"
                color="primary"
                type="submit"
                className={classes.smMargin}
                disabled={isLoading}
                onClick={validateInput}
              >
                {isLoading ? 'Adding...' : 'Add Permission'}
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
  rolepermissionstate: state.ROLEPERMISSION_REDUCER.rolepermissionstate,
  permissionnamestate: state.PERMISSION_REDUCER.permissionnamestate,
})

const mapActionsToProps = {
  AddPermission: actionCreators.addPermission,
  fetchPermission: actionPermission.fetchRolePermission,
  fetchAllRolePermission: actionCreators.fetchById,
}

export default connect(mapStateToProps, mapActionsToProps)(AddPermission as any)
