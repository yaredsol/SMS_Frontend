import React, { useEffect, useState } from 'react'
import { connect } from 'react-redux'
import * as actionCreators from '../../../../state/actionCreators/taskControllerActions'
import { Grid, IconButton, Paper, Tooltip } from '@mui/material'
import { CloseCircleOutlined } from '@ant-design/icons'
import Button from '@mui/material/Button'
import Notification from '../../../../uicontrols/Notification'
import Controls from '../../../../uicontrols/commonFormControls/Controls'
import { Card, Input, Space, Table } from 'antd'
import { CollectionQuery } from '../../../../shared/collection-query/collection.model'

const Recevory = ({ ...props }) => {
  const [pageSize, setPageSize] = useState(10)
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

  // *********** Code Started For:- Notification and Confirmation Dialog UseState is define here.***********
  const onRecoverySuccess = () => {
    setSelectedRowKeys([])
    setIsLoading(false)
    setNotify({
      isOpen: true,
      message: 'Success Alert:- Controller is successfully Restored.',
      type: 'primary',
    })
  }
  const onRecoveryError = () => {
    setIsLoading(false)
    setNotify({
      isOpen: true,
      message: ' Failure Alert:- Controller is Not successfully Restored ! ',
      type: 'error',
    })
  }

  const DeleteSuccess = () => {
    setIsLoading(false)
    setSelectedRowKeys([])
    setNotify({
      isOpen: true,
      message: 'Success Alert:- Controller is successfully Deleted.',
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
    props.fetchTrashTaskControllerActions(
      onFetchAllSuccess,
      onFetchAllError,
      request
    )
  }, [request])

  const onClose = () => {
    props.fetchAllTaskController(onFetchAllSuccess, onFetchAllError, request)
    props.closeedit()
  }

  const dataSource: any[] = props.taskcontrollertrashstate
  const columnsList: any = [
    {
      title: 'Controller',
      key: 'name',
      dataIndex: 'name',
      sortDirections: ['descend', 'ascend'],
      sorter: (a: any, b: any) => a.name.localeCompare(b.name),
    },
    {
      title: 'Action',
      key: 'action',
      render: (record: any) => {
        return (
          <Space size="large">
            <Button
              onClick={() => {
                onSingleRecoveryTaskController(record.id)
              }}
              variant="outlined"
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
    props.multiHardDeleteTaskController(
      selectedRowKeys,
      DeleteSuccess,
      DeleteError
    )
  }

  const onMultiRecoveryTaskController = () => {
    setIsLoading(true)
    props.multiRecovoryTaskController(
      selectedRowKeys,
      onRecoverySuccess,
      onRecoveryError
    )
  }

  const onSingleRecoveryTaskController = (taskcontrollerid: any) => {
    setIsLoading(true)
    props.singleRecovoryTaskController(
      taskcontrollerid,
      onRecoverySuccess,
      onRecoveryError
    )
  }

  return (
    <div className="appcontainer">
      <Grid container spacing={0}>
        <Grid item xs={12} sm={12}>
          <Card
            title="Controller Trash"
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
                    onClick={onMultiRecoveryTaskController}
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
      </Grid>
    </div>
  )
}

const mapStateToProps = (state: any) => ({
  taskcontrollertrashstate:
    state.TASKCONTROLLER_REDUCER.taskcontrollertrashstate,
})

const mapActionsToProps = {
  fetchTrashTaskControllerActions:
    actionCreators.fetchTrashTaskControllerActions,
  multiHardDeleteTaskController: actionCreators.multiHardDelete,
  multiRecovoryTaskController: actionCreators.multiRecovory,
  singleRecovoryTaskController: actionCreators.singleRecovory,
  fetchAllTaskController: actionCreators.fetchAll,
}
export default connect(mapStateToProps, mapActionsToProps)(Recevory as any)
