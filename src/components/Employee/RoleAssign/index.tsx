import React, { useEffect, useState } from 'react'
import { Card, Space, Table } from 'antd'
import {
  Grid,
  Button,
  InputLabel,
  Divider,
  Tooltip,
  IconButton,
  Link,
} from '@mui/material'
import { connect } from 'react-redux'
import * as actionCreators from '../../../state/actionCreators/userRoleActions'
import * as actionRoleManagement from '../../../state/actionCreators/roleManagementActions'
import AddIcon from '@mui/icons-material/Add'
import { Typographyh6 } from '../../../uicontrols/Typography'
import DepartmentSelector from './addRole'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faArchive } from '@fortawesome/free-solid-svg-icons'
import { CloseCircleOutlined } from '@ant-design/icons'
import Controls from '../../../uicontrols/commonFormControls/Controls'
import { CollectionQuery } from '../../../shared/collection-query/collection.model'
import { userService } from '../../../shared/auth/user-services'
import UserRolePermissionDetail from './userRolePermissionDetail'
import Notification from '../../../uicontrols/Notification'
import axios from 'axios'
import { appUrl } from '../../../AppURI'
const RoleList = ({ ...props }) => {
  const [selectedRoleAssign, setselectedRoleAssign] = useState<any>({})
  const [viewMode, setViewMode] = useState('userRole')
  const [isLoading, setIsLoading] = useState(false)
  const [isRegistrar, setIsRegistrar] = useState(false)
  const [pageSize, setPageSize] = useState(10)
  const [pageNumber, setPageNumber] = useState(5)
  const [selectedAccount, setSelectedAccount] = useState(props.selectedAccount)
  const [registrarDepartmentOptions, setregistrarDepartmentOptions] =
    useState<any>([])
  const [roleName, setRoleName] = useState()
  const [request, setRequest] = useState<CollectionQuery>({
    pageNumber: 1,
    pageSize: 5,
    filters: [],
  })
  const user = userService.currentUser

  const [selectedRowKeys, setSelectedRowKeys] = useState<any[]>([])
  const onSelectChange = (newSelectedRowKeys: any[], selectedRows: any[]) => {
    setSelectedRowKeys(newSelectedRowKeys)
  }
  const rowSelection = {
    selectedRowKeys,
    onChange: onSelectChange,
  }
  const [confirmDialog, setConfirmDialog] = useState({
    isOpen: false,
    title: '',
    subTitle: '',
  })

  const userAccountRoleAssignData = {
    data: 'User Role Assign',
  }

  const [notify, setNotify] = useState({
    isOpen: false,
    message: '',
    type: '',
  })

  const onFetchAllSuccess = () => {
    setIsLoading(false)
  }

  const onFetchAllError = () => {
    setIsLoading(false)
  }
  const DeleteSuccess = () => {
    setNotify({
      isOpen: true,
      message: 'Success Alert:- Role is Canceled Successfully !',
      type: 'primary',
    })
  }
  const DeleteError = (action: any) => {
    setIsLoading(false)
    setNotify({
      isOpen: true,
      message: action,
      type: 'error',
    })
  }

  const onActivate = () => {
    setNotify({
      isOpen: true,
      message: 'Success Alert:- User is Activate Successfully !',
      type: 'primary',
    })
    setTimeout(() => {}, 2000)
  }

  const onDiActivateSuccess = () => {
    setNotify({
      isOpen: true,
      message: 'Success Alert:- User is Deactivate Successfully !',
      type: 'primary',
    })
    setTimeout(() => {}, 2000)
  }

  const onDiActivateError = () => {
    setNotify({
      isOpen: true,
      message: 'Failure Alert:- User not Deactivate Successfully !',
      type: 'error',
    })
  }

  const onActivateError = () => {
    setNotify({
      isOpen: true,
      message: 'Failure Alert:- User not Activate Successfully !',
      type: 'error',
    })
  }

  useEffect(() => {
    props.fetchByIdUsers(
      selectedAccount.userAccountId,
      onFetchAllSuccess,
      onFetchAllError
    )
  }, [])

  const onDelete = (roleId: any) => {
    setConfirmDialog({
      ...confirmDialog,
      isOpen: false,
    })
    props.deleteUser(
      selectedAccount.userAccountId,
      roleId,
      DeleteSuccess,
      DeleteError
    )
  }

  const onSubmit = (id: any) => {
    props.activeUser(id, onActivate, onActivateError)
  }

  const onDiActivate = (id: any) => {
    props.activeUser(id, onDiActivateSuccess, onDiActivateError)
  }

  const onFetchAll = () => {
    props.fetchAllUsers(onFetchAllSuccess, onFetchAllError, request)
    props.closeedit()
  }

  const dataSource = props.userrolestate
  const columns = [
    {
      title: 'Role',
      key: 'action',
      render: (record: any) => {
        return (
          <Link
            onClick={() => {
              setViewMode('rolePermission')
              setselectedRoleAssign(record)
              setRoleName(record.roleName)
            }}
          >
            {record.roleName}
          </Link>
        )
      },
    },
    {
      title: 'Action',
      key: 'action',
      render: (record: any) => {
        return (
          <Space size="large">
            <Tooltip title="Delete">
              <IconButton
                onClick={() => {
                  setConfirmDialog({
                    isOpen: true,
                    title: 'Are you sure to delete',
                    //@ts-expect-error
                    onConfirm: () => {
                      onDelete(record.roleId)
                    },
                  })
                }}
                aria-label="delete"
                color="error"
              >
                <FontAwesomeIcon icon={faArchive} fontSize="small" />
              </IconButton>
            </Tooltip>
          </Space>
        )
      },
    },
  ]
  return (
    <div>
      <Grid container spacing={2} className="pro-image">
        <Grid item xs={12}>
          <Card
            title="User Information with their Roles"
            extra={
              <a onClick={onFetchAll}>
                <CloseCircleOutlined translate={undefined} />
              </a>
            }
          >
            <div className="ProfileDetailholder">
              <Grid container spacing={2}>
                <Grid item xs={6}>
                  <div>
                    <InputLabel>
                      Full Name : {selectedAccount.fullName}{' '}
                    </InputLabel>
                  </div>
                  <div>
                    <InputLabel>
                      Email Address: {selectedAccount.email}
                    </InputLabel>
                  </div>
                  <div>
                    <InputLabel>
                      Phone Number: {selectedAccount.mobilePhone}
                    </InputLabel>
                  </div>
                </Grid>
              </Grid>

              <div>
                {viewMode == 'userRole' && (
                  <>
                    {/* data.isActive  */}
                    {props.userrolestate.length > 0 &&
                      (selectedAccount.isActive == true ? (
                        <Button
                          onClick={() => {
                            onDiActivate(selectedAccount.userAccountId)
                          }}
                          aria-label="active"
                          color="primary"
                          variant="contained"
                        >
                          DEACTIVATE
                        </Button>
                      ) : (
                        <Button
                          onClick={() => {
                            onSubmit(selectedAccount.userAccountId)
                          }}
                          aria-label="active"
                          color="primary"
                          variant="contained"
                        >
                          ACTIVATE
                        </Button>
                      ))}
                    {props.userrolestate.length <= 0 && (
                      <Button
                        disabled
                        aria-label="active"
                        color="primary"
                        variant="contained"
                      >
                        ROLE NOT ASSIGNED
                      </Button>
                    )}
                  </>
                )}
              </div>
            </div>
          </Card>
        </Grid>
        <Grid item xs={12}>
          {viewMode == 'userRole' && (
            <>
              <Card>
                <div className="row">
                  <div className="pull-left viewdesc">
                    <Typographyh6 data={userAccountRoleAssignData.data} />
                  </div>
                  <div className="pull-right viewbut">
                    <Button
                      variant="contained"
                      color="primary"
                      onClick={() => {
                        setViewMode('new')
                      }}
                    >
                      <AddIcon /> Add Role
                    </Button>
                  </div>
                </div>

                <Divider style={{ color: '#b01a2b' }} />
                <div className="ag-theme-alpine flex">
                  <div>
                    <Table
                      rowKey={(obj) => obj.id}
                      size="small"
                      dataSource={dataSource}
                      columns={columns}
                      pagination={{
                        pageSize: pageSize,
                        total: props.total,
                        onChange: (pageNumber: any, pageSize: any) => {
                          setPageNumber(pageNumber)
                          setPageSize(pageSize)
                        },
                        defaultPageSize: 5,
                      }}
                    />
                  </div>
                </div>
              </Card>
            </>
          )}
          {viewMode === 'new' && (
            <DepartmentSelector
              //@ts-ignore
              closeedit={() => setViewMode('userRole')}
              viewMode={viewMode}
              selectedAccount={selectedAccount}
            />
          )}

          {/* This viewMode made to display role with permission that assign to the selected user */}
          {viewMode == 'rolePermission' && (
            <UserRolePermissionDetail
              //@ts-ignore
              closeedit={() => setViewMode('userRole')}
              viewMode={viewMode}
              selectedAccount={selectedAccount}
              selectedRoleAssign={selectedRoleAssign}
              roleName={roleName}
            />
          )}
        </Grid>
      </Grid>

      <Notification notify={notify} setNotify={setNotify} />

      <Controls.ConfirmationDialog
        confirmDialog={confirmDialog}
        setConfirmDialog={setConfirmDialog}
      />
    </div>
  )
}

const mapStateToProps = (state: any) => ({
  userrolestate: state.USERROLE_REDUCER.userrolestate,
})

const mapActionsToProps = {
  fetchByIdUsers: actionCreators.fetchByUserId,
  deleteUser: actionCreators.Delete,
  activeUser: actionRoleManagement.activeUser,
  fetchAllUsers: actionRoleManagement.fetchAll,
}

export default connect(mapStateToProps, mapActionsToProps)(RoleList as any)
