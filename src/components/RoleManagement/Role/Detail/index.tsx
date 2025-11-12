import React, { useEffect, useState } from 'react'
import { Button, Grid, IconButton } from '@mui/material'
import { Input, List, Space, Table, Tooltip } from 'antd'
import { Form } from '../../../../uicontrols/commonFormControls/Form'
import { connect } from 'react-redux'
import Controls from '../../../../uicontrols/commonFormControls/Controls'
import * as actionRolePermission from '../../../../state/actionCreators/rolePermissionAction'
import * as actionCreators from '../../../../state/actionCreators/roleActions'
import { CollectionQuery } from '../../../../shared/collection-query/collection.model'
import { Card } from 'antd'
import { CloseCircleOutlined } from '@ant-design/icons'
import { faArchive } from '@fortawesome/free-solid-svg-icons'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { userStorageService } from '../../../../shared/service/user-storage-services'
import AddPermission from '../AddPermission'
import Notification from '../../../../uicontrols/Notification'

const DetailRole = ({ ...props }) => {
  const [viewMode, setViewMode] = useState('detail')
  const [selectedRole, setselectedRole] = useState<any>(props.selectedRole)
  const [isLoading, setIsLoading] = useState(false)
  const [isDelete, setIsDelete] = useState(false)
  const [pageSize, setPageSize] = useState(10)
  const [pageNumber, setPageNumber] = useState(10)
  const [request, setRequest] = useState<CollectionQuery>({
    pageNumber: 1,
    pageSize: 5,
    filters: [],
  })

  const [requestSecond, setRequestSecond] = useState<CollectionQuery>({
    pageNumber: 1,
    pageSize: 5,
    filters: [],
  })

  const onSearch = (query: string) => {
    setRequest((prev) => {
      return { ...prev, search: query }
    })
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
      message: 'Success Alert:- Permission is successfully deleted !',
      type: 'primary',
    })
    setIsDelete(false)
    setSelectedRowKeys([])
  }
  const DeleteError = (action: any) => {
    setIsDelete(false)
    setNotify({
      isOpen: true,
      message: action,
      type: 'error',
    })
  }
  const onDelete = (permissionId: any) => {
    setIsDelete(true)
    setConfirmDialog({
      ...confirmDialog,
      isOpen: false,
    })
    props.deleteRolePermission(permissionId, DeleteSuccess, DeleteError)
  }

  const [confirmDialog, setConfirmDialog] = useState({
    isOpen: false,
    title: '',
    subTitle: '',
  })

  const onClose = () => {
    props.fetchAllRolePermissions(
      onFetchAllSuccess,
      onFetchAllError,
      requestSecond
    )
    props.closeedit()
  }

  useEffect(() => {
    props.fetchAllRolePermission(
      selectedRole.id,
      onFetchAllSuccess,
      onFetchAllError,
      request
    )
  }, [request])

  const dataSource: any[] = props.rolepermissionstate
  const columnsList: any = [
    {
      title: 'Permission',
      key: 'permissionTitle',
      dataIndex: 'permissionTitle',
      sorter: (record1: any, record2: any, type: any) => {
        if (type === 'descend')
          return record1.permissionTitle > record2.permissionTitle
        return record1.permissionTitle < record2.permissionTitle
      },
    },

    {
      title: 'Action',
      key: 'action',
      render: (record: any) => {
        return (
          <Space size="large">
            {userStorageService.currentUserPermission('Delete Permission') && (
              <Tooltip title="Delete">
                <IconButton
                  onClick={() => {
                    setConfirmDialog({
                      isOpen: true,
                      title: 'Are you sure to delete',
                      //@ts-ignore
                      onConfirm: () => {
                        onDelete(record.id)
                      },
                    })
                  }}
                  aria-label="delete"
                  color="error"
                >
                  <FontAwesomeIcon icon={faArchive} fontSize="small" />
                </IconButton>
              </Tooltip>
            )}
          </Space>
        )
      },
    },
  ]

  const [selectedRowKeys, setSelectedRowKeys] = useState<any[]>([])
  const onSelectChange = (newSelectedRowKeys: any[], selectedRows: any[]) => {
    setSelectedRowKeys(newSelectedRowKeys)
  }
  const rowSelection = {
    selectedRowKeys,
    onChange: onSelectChange,
    selections: [Table.SELECTION_ALL, Table.SELECTION_NONE],
  }
  const onBulkDelete = () => {
    setIsDelete(true)
    props.MultiHardDeleteRolePermission(
      selectedRowKeys,
      DeleteSuccess,
      DeleteError
    )
  }

  return (
    <div className="insidefrontcontainer">
      <Card
        title="Detail for Role"
        extra={
          <a onClick={onClose}>
            <CloseCircleOutlined translate={undefined} />
          </a>
        }
      >
        <Grid alignItems="left">
          <Form autoComplete="off" noValidate>
            <Grid container spacing={3}>
              <Grid item xs={12}>
                <Controls.Input
                  disabled
                  variant="outlined"
                  label="Role"
                  value={selectedRole.roleName}
                ></Controls.Input>
                <Controls.Input
                  disabled
                  variant="outlined"
                  label="Description"
                  value={selectedRole.roleDescription}
                ></Controls.Input>
              </Grid>

              <Grid item xs={12} className="dcholder">
                {viewMode == 'detail' && (
                  <Card
                    title="List of Permissions"
                    extra={
                      <>
                        {userStorageService.currentUserPermission(
                          'Create Permission'
                        ) && (
                          <Button
                            variant="contained"
                            onClick={() => {
                              setViewMode('new')
                            }}
                          >
                            Add Permission
                          </Button>
                        )}
                      </>
                    }
                  >
                    <div>
                      {viewMode === 'detail' && selectedRowKeys.length > 0 && (
                        <div className="delete-container">
                          {userStorageService.currentUserPermission(
                            'Delete Permission'
                          ) && (
                            <div>
                              <Button
                                onClick={onBulkDelete}
                                variant="contained"
                                color="error"
                                disabled={isDelete}
                              >
                                {isDelete ? 'Deleting...' : 'Hard Delete'}
                              </Button>
                            </div>
                          )}
                        </div>
                      )}

                      <div className="flex">
                        <div className="pull-right search">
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

                      <Grid item xs={12}>
                        <div>
                          <Table
                            rowKey={(obj) => obj.id}
                            size="small"
                            dataSource={dataSource}
                            columns={columnsList}
                            pagination={{
                              pageSize: pageSize,
                              total: props.total,
                              onChange: (pageNumber, pageSize) => {
                                setPageNumber(pageNumber)
                                setPageSize(pageSize)
                              },
                              defaultPageSize: 10,
                            }}
                            rowSelection={rowSelection}
                          />
                        </div>
                      </Grid>
                    </div>
                  </Card>
                )}
              </Grid>
            </Grid>
          </Form>
          {viewMode === 'new' && (
            <div style={{ width: '100%' }}>
              <AddPermission
                //@ts-ignore
                closeedit={() => setViewMode('detail')}
                viewMode={viewMode}
                selectedRole={selectedRole}
              />
            </div>
          )}
        </Grid>
        <Notification notify={notify} setNotify={setNotify} />

        <Controls.ConfirmationDialog
          confirmDialog={confirmDialog}
          setConfirmDialog={setConfirmDialog}
        />
      </Card>
    </div>
  )
}

const mapStateToProps = (state: any) => ({
  rolepermissionstate: state.ROLEPERMISSION_REDUCER.rolepermissionstate,
})

const mapActionsToProps = {
  fetchAllRolePermission: actionRolePermission.fetchById,
  fetchAllRolePermissions: actionCreators.fetchAll,
  deleteRolePermission: actionRolePermission.Delete,
  MultiHardDeleteRolePermission: actionRolePermission.multiHardDelete,
}

export default connect(mapStateToProps, mapActionsToProps)(DetailRole as any)
