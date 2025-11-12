import React, { useEffect, useState } from 'react'
import { connect } from 'react-redux'
import * as actionCreators from '../../../../state/actionCreators/taskAction_Actions'
import { Grid, IconButton, Tooltip } from '@mui/material'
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
  const onRecoveryDeleteSuccess = () => {
    setSelectedRowKeys([])
    setIsLoading(false)
    setNotify({
      isOpen: true,
      message: 'Success Alert:- Action is successfully Restored !',
      type: 'primary',
    })
  }
  const onRecoveryDeleteError = () => {
    setIsLoading(false)
    setNotify({
      isOpen: true,
      message: ' Failure Alert:- Action is NOT successfully Restored ! ',
      type: 'error',
    })
  }

  const DeleteSuccess = () => {
    setIsLoading(false)
    setSelectedRowKeys([])
    setNotify({
      isOpen: true,
      message: 'Success Alert:- Action is successfully Deleted !',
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
    props.fetchTrashTaskActions(onFetchAllSuccess, onFetchAllError, request)
  }, [request])

  const dataSource: any[] = props.taskactiontrashstate //mockData
  const columnsList: any = [
    {
      title: 'Action',
      key: 'actionName',
      dataIndex: 'actionName',
      sortDirections: ['descend', 'ascend'],
      sorter: (a: any, b: any) => a.actionName.localeCompare(b.actionName),
    },
    {
      title: 'Action',
      key: 'action',
      render: (record: any) => {
        return (
          <Space size="large">
            <Button
              onClick={() => {
                onSingleRecoveryTaskAction(record.id)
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
    props.multiHardDeleteTaskAction(selectedRowKeys, DeleteSuccess, DeleteError)
  }

  const onMultiRecoveryTaskAction = () => {
    setIsLoading(true)
    props.multiRecovoryTaskAction(
      selectedRowKeys,
      onRecoveryDeleteSuccess,
      onRecoveryDeleteError
    )
  }

  const onSingleRecoveryTaskAction = (taskactionid: any) => {
    setIsLoading(true)
    props.singleRecovoryTaskAction(
      taskactionid,
      onRecoveryDeleteSuccess,
      onRecoveryDeleteError
    )
  }

  const onClose = () => {
    props.fetchAllTaskAction(onFetchAllSuccess, onFetchAllError, request)
    props.closeedit()
  }

  return (
    <div className="container">
      <Grid container spacing={0}>
        {/*********** Code Started For:- View Employee component ***********/}
        <Grid item xs={12} sm={12}>
          <Card
            title="Action Trash"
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
                    onClick={onMultiRecoveryTaskAction}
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
        {/*********** Code Ended For:- View Field of study component ***********/}
      </Grid>
    </div>
  )
}

const mapStateToProps = (state: any) => ({
  taskactiontrashstate: state.TASKACTION_REDUCER.taskactiontrashstate,
})

const mapActionsToProps = {
  fetchAllTaskAction: actionCreators.fetchAll,
  fetchTrashTaskActions: actionCreators.fetchTrashTaskActions,
  multiHardDeleteTaskAction: actionCreators.multiHardDelete,
  multiRecovoryTaskAction: actionCreators.multiRecovory,
  singleRecovoryTaskAction: actionCreators.singleRecovory,
}
export default connect(mapStateToProps, mapActionsToProps)(Recevory as any)
