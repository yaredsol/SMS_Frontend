import React, { useEffect, useState } from 'react'
import { connect } from 'react-redux'
import * as actionCreators from '../../../../state/actionCreators/permissionCatagoryActions'
import { Grid, IconButton, Tooltip } from '@mui/material'
import { CloseCircleOutlined } from '@ant-design/icons'
import Button from '@mui/material/Button'
import Notification from '../../../../uicontrols/Notification'
import Controls from '../../../../uicontrols/commonFormControls/Controls'
import { Card, Input, Space, Table } from 'antd'
import { CollectionQuery } from '../../../../shared/collection-query/collection.model'

const Recevory = ({ ...props }) => {
  const [pageSize, setPageSize] = useState(5)
  const [pageNumber, setPageNumber] = useState(5)
  const [isLoading, setIsLoading] = useState(false)
  const [viewMode, setViewMode] = useState('recover')

  const [request, setRequest] = useState<CollectionQuery>({
    pageNumber: 1,
    pageSize: 5,
    filters: [],
  })

  const onSearch = (query: string) => {
    setRequest((prev) => {
      return { ...prev, search: query }
    })
  }

  // *********** Code Started For:- Notification and Confirmation Dialog UseState is define here.***********
  const [notify, setNotify] = useState({
    isOpen: false,
    message: '',
    type: '',
  })
  const [confirmDialog, setConfirmDialog] = useState({
    isOpen: false,
    title: '',
    subTitle: '',
  })

  const onRecoveryDeleteSuccess = () => {
    setSelectedRowKeys([])
    setIsLoading(false)
    setNotify({
      isOpen: true,
      message:
        'Success Alert:- Permission Category has been successfully Restored.',
      type: 'primary',
    })
  }
  const onRecoveryDeleteError = () => {
    setIsLoading(false)
    setNotify({
      isOpen: true,
      message:
        ' Failure Alert:- Permission Category is successfully Restored ! ',
      type: 'error',
    })
  }

  const DeleteSuccess = () => {
    setSelectedRowKeys([])
    setIsLoading(false)
    setNotify({
      isOpen: true,
      message: 'Success Alert:- Permission Category is successfully Deleted.',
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
  const onFetchAllSuccess = () => {
    setIsLoading(false)
  }

  const onFetchAllError = () => {
    setIsLoading(false)
  }

  useEffect(() => {
    setIsLoading(true)
    props.fetchTrashPermissionCatagorys(
      onFetchAllSuccess,
      onFetchAllError,
      request
    )
  }, [request])

  const dataSource: any[] = props.permissioncatagorytrashstate //mockData
  const columnsList: any = [
    {
      title: 'Permission Category',
      key: 'categoryTitle',
      dataIndex: 'categoryTitle',
      sortDirections: ['descend', 'ascend'],
      sorter: (a: any, b: any) =>
        a.categoryTitle.localeCompare(b.categoryTitle),
    },

    {
      title: 'Action',
      key: 'action',
      render: (record: any) => {
        return (
          <Space size="large">
            <Button
              onClick={() => {
                onSingleRecoveryPermissionCatagory(record.id)
              }}
              variant="contained"
              color="error"
            >
              Recovery
            </Button>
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
  }

  const onBulkDelete = () => {
    setIsLoading(true)
    props.MultiHardDeletePermissionCatagory(
      selectedRowKeys,
      DeleteSuccess,
      DeleteError
    )
  }

  const onMultiRecoveryPermissionCatagory = () => {
    setIsLoading(true)
    props.multiRecovoryPermissionCatagory(
      selectedRowKeys,
      onRecoveryDeleteSuccess,
      onRecoveryDeleteError
    )
  }

  const onSingleRecoveryPermissionCatagory = (permissioncategoryid: any) => {
    setIsLoading(true)
    props.singleRecovoryPermissionCatagory(
      permissioncategoryid,
      onRecoveryDeleteSuccess,
      onRecoveryDeleteError
    )
  }

  const onClose = () => {
    props.fetchAllPermissionCategory(
      onFetchAllSuccess,
      onFetchAllError,
      request
    )
    props.closeedit()
  }

  return (
    <div className="appcontainer">
      <Grid container spacing={0}>
        <Grid item xs={12} sm={12}>
          <Card
            title="Permission Category Trash"
            className="w-full"
            extra={
              <a onClick={onClose}>
                <CloseCircleOutlined translate={undefined} />
              </a>
            }
          >
            {viewMode === 'recover' && selectedRowKeys.length > 0 && (
              <div className="delete-container">
                <div>
                  <Button
                    onClick={onBulkDelete}
                    variant="contained"
                    color="error"
                  >
                    Hard Delete
                  </Button>
                </div>

                <div>
                  <Button
                    onClick={onMultiRecoveryPermissionCatagory}
                    variant="contained"
                    color="error"
                  >
                    Multi-Recover
                  </Button>
                </div>
              </div>
            )}

            <div className="ag-theme-alpine flex">
              <div>
                <div className="flex">
                  <div className="pull-left actionbut"></div>
                  {/* search and filter  */}
                  <div className="pull-right search">
                    <div className="search-container">
                      <div className="search">
                        <Input
                          placeholder="input search text"
                          addonAfter="search"
                          onKeyUp={(event: any) => onSearch(event.target.value)}
                        />
                      </div>
                    </div>
                  </div>
                </div>

                <Table
                  rowKey={(obj: any) => obj.id}
                  size="small"
                  dataSource={dataSource}
                  columns={columnsList}
                  pagination={{
                    pageSize: pageSize,
                    total: props.total,
                    onChange: (pageNumber: any, pageSize: any) => {
                      setPageNumber(pageNumber)
                      setPageSize(pageSize)
                    },
                    defaultPageSize: 5,
                  }}
                  rowSelection={rowSelection}
                />
              </div>
            </div>
          </Card>
          <Notification notify={notify} setNotify={setNotify} />

          <Controls.ConfirmationDialog
            confirmDialog={confirmDialog}
            setConfirmDialog={setConfirmDialog}
          />
        </Grid>
        {/*********** Code Ended For:- View Permission Category component ***********/}
      </Grid>
    </div>
  )
}

const mapStateToProps = (state: any) => ({
  permissioncatagorytrashstate:
    state.PERMISSIONCATEGORY_REDUCER.permissioncatagorytrashstate,
})

const mapActionsToProps = {
  fetchAllPermissionCategory: actionCreators.fetchAll,
}
export default connect(mapStateToProps, mapActionsToProps)(Recevory as any)
