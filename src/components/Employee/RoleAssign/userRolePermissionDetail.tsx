import React, { useEffect, useState } from 'react'
import { Card, Table, Input } from 'antd'
import { Grid, Button } from '@mui/material'
import { connect } from 'react-redux'
import * as actionCreators from '../../../state/actionCreators/userRoleActions'
import * as actionUserRolePermission from '../../../state/actionCreators/userRolePermissionActions'
import * as actionRolePermission from '../../../state/actionCreators/rolePermissionAction'
import Controls from '../../../uicontrols/commonFormControls/Controls'
import { CollectionQuery } from '../../../shared/collection-query/collection.model'
import ArrowBackIosIcon from '@mui/icons-material/ArrowBackIos'
import Notification from '../../../uicontrols/Notification'

const UserRolePermissionDetail = ({ ...props }) => {
  const [selectedRoleAssign, setselectedRoleAssign] = useState<any>(
    props.selectedRoleAssign
  )
  const [viewMode, setViewMode] = useState('rolePermission')
  const [isLoading, setIsLoading] = useState(false)
  const [pageSize, setPageSize] = useState(10)
  const [pageNumber, setPageNumber] = useState(5)
  const [selectedAccount, setSelectedAccount] = useState(props.selectedAccount)
  const [roleName, setRoleName] = useState(props.roleName)
  const [request, setRequest] = useState<CollectionQuery>({
    pageNumber: 1,
    pageSize: 5,
    filters: [],
  })
  const data = props.selectedAccount

  const onSearch = (query: string) => {
    setRequest((prev) => {
      return { ...prev, search: query }
    })
  }

  useEffect(() => {
    props.fetchById(
      selectedRoleAssign.roleId,
      onFetchAllSuccess,
      onFetchAllError,
      request
    )
  }, [request])

  const [confirmDialog, setConfirmDialog] = useState({
    isOpen: false,
    title: '',
    subTitle: '',
  })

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
  const onCancel = () => {
    props.fetchByIdUsers(data.userAccountId, onFetchAllSuccess, onFetchAllError)
    props.closeedit()
  }

  const dataSourse: any = props.rolepermissionstate
  const columns = [
    {
      title: 'Permission',
      key: 'permissionTitle',
      dataIndex: 'permissionTitle',
    },
  ]

  return (
    <div>
      <Grid container spacing={2} className="pro-image">
        <Grid item xs={12}>
          {viewMode === 'rolePermission' && (
            <Card
              title="Permission List"
              extra={
                <a onClick={onCancel}>
                  <ArrowBackIosIcon />
                </a>
              }
            >
              <Grid item xs={12}>
                <Card
                  bordered={false}
                  extra={
                    roleName == 'Registrar' && (
                      <>
                        <Button
                          variant="contained"
                          color="primary"
                          onClick={() => {
                            setViewMode('new')
                          }}
                        >
                          College & Department
                        </Button>
                      </>
                    )
                  }
                >
                  <div className="row">
                    <div className="pull-left actionbut">
                      <div className="search-container">
                        <div className="search">
                          <Input
                            placeholder="input search text"
                            addonAfter="search"
                            onKeyUp={(event: any) =>
                              onSearch(event.target.value)
                            }
                          />
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="ag-theme-alpine flex">
                    <Table
                      size="small"
                      bordered
                      dataSource={dataSourse}
                      columns={columns}
                      pagination={{
                        pageSize: pageSize,
                        total: props.totalUser,
                        onChange: (pageNumber: any, pageSize: any) => {
                          setPageNumber(pageNumber)
                          setPageSize(pageSize)
                        },
                        defaultPageSize: 10,
                      }}
                    />
                  </div>
                </Card>
              </Grid>
            </Card>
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
  userrolepermissionstate:
    state.USERROLEPERMISSION_REDUCER.userrolepermissionstate,
  rolepermissionstate: state.ROLEPERMISSION_REDUCER.rolepermissionstate,
})

const mapActionsToProps = {
  fetchByIdUsers: actionCreators.fetchByUserId,
  deleteUserRolePermission: actionUserRolePermission.Delete,
  fetchByRoleId: actionUserRolePermission.fetchById,
  fetchByRoleIdUserIdId: actionUserRolePermission.fetchByRoleIdUserIdId,
  fetchById: actionRolePermission.fetchById,
}

export default connect(
  mapStateToProps,
  mapActionsToProps
)(UserRolePermissionDetail as any)
