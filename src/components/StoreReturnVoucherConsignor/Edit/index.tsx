import React, { useState, useEffect } from 'react'
import {
  Grid,
  Button,
  FormControl,
  MenuItem,
  Tooltip,
  IconButton,
} from '@mui/material'
import { Form } from '../../../uicontrols/commonFormControls/Form'
import { makeStyles } from 'tss-react/mui'
import { connect } from 'react-redux'
import Controls from '../../../uicontrols/commonFormControls/Controls'
import { Card, Col, DatePicker, Row, Space, Table } from 'antd'
import { CloseCircleOutlined } from '@ant-design/icons'
import { useFormik } from 'formik'
import * as Yup from 'yup'
import Notification from '../../../uicontrols/Notification'
import * as actionCreators from '../../../state/actionCreators/storeReturnVoucherAction'
import * as actionUser from '../../../state/actionCreators/roleManagementActions'
import { CollectionQuery } from '../../../shared/collection-query/collection.model'
import dayjs from 'dayjs'
import { userStorageService } from '../../../shared/service/user-storage-services'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faArchive, faEdit } from '@fortawesome/free-solid-svg-icons'
import AddItemsList from '../AddItemsList'
import { AnyKindOfDictionary } from 'lodash'

interface CONTROL_STATE {
  deliveredById: AnyKindOfDictionary
}

const initialFieldValues: CONTROL_STATE = {
  deliveredById: '',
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

const EditSRV = ({ ...props }) => {
  const [viewMode, setViewMode] = useState('edit')
  const [selectedStoreReturn, setselectedStoreReturn] = useState<any>(
    props.selectedStoreReturn
  )
  const [selectedStoreReturnList, setselectedStoreReturnList] = useState()
  const [viewModeList, setViewModeList] = useState('list')

  const { classes, cx } = useStyles({})
  const { className } = props
  const [isLoading, setIsLoading] = useState(false)
  const [isUpdating, setIsUpdating] = useState(false)
  const [pageSize, setPageSize] = useState(10)
  const [pageNumber, setPageNumber] = useState(5)
  const [request, setRequest] = useState<CollectionQuery>({
    pageNumber: 1,
    pageSize: 5,
    filters: [],
  })

  const onFetchAllSuccess = () => {
    setIsLoading(false)
  }

  const onFetchAllError = () => {
    setIsLoading(false)
  }

  useEffect(() => {
    setIsLoading(true)
    props.fetchAllStoreReturnVoucherList(
      onFetchAllSuccess,
      onFetchAllError,
      selectedStoreReturn.id
    )
  }, [])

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
  const DeleteSuccess = () => {
    setIsLoading(false)

    setNotify({
      isOpen: true,
      message:
        'Success Alert:- Store Return Voucher Item is successfully Deleted.',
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
  // ***********Code Started For:- Delete Popup called by edit icon button clicked***********
  //@ts-ignore
  const onDelete = (id) => {
    setConfirmDialog({
      ...confirmDialog,
      isOpen: false,
    })
    props.deleteSRVItem(id, DeleteSuccess, DeleteError)
  }
  const dataSource: any[] = props.storereturnvoucherliststate
  const columnsList: any = [
    {
      title: 'Item Description',
      key: 'itemName',
      dataIndex: 'itemName',
      sortDirections: ['descend', 'ascend'],
      sorter: (a: any, b: any) => a.itemName.localeCompare(b.itemName),
    },
    {
      title: 'Quantity',
      dataIndex: 'quantity',
      key: 'quantity',
    },
    {
      title: 'Unit',
      dataIndex: 'unit',
      key: 'unit',
    },
    {
      title: 'Action',
      key: 'action',
      render: (record: any) => {
        return (
          <Space size="large">
            <Tooltip title="Edit">
              <IconButton
                onClick={() => {
                  setselectedStoreReturn(record)
                  setViewModeList('edit')
                }}
                aria-label="edit"
                color="primary"
              >
                <FontAwesomeIcon icon={faEdit} fontSize="small" />
              </IconButton>
            </Tooltip>
          </Space>
        )
      },
    },
  ]

  return (
    <div className="insidefrontcontainer">
      {viewModeList === 'new' && (
        <div style={{ width: '100%' }}>
          <AddItemsList
            //@ts-ignore
            closeedit={() => setViewModeList('list')}
            viewModeList={viewModeList}
            selectedStoreReturn={selectedStoreReturn}
            selectedStoreReturnList={initialFieldValues}
          />
        </div>
      )}
      {viewModeList === 'edit' && (
        <div style={{ width: '100%' }}>
          <AddItemsList
            //@ts-ignore
            closeedit={() => setViewModeList('list')}
            viewModeList={viewModeList}
            selectedStoreReturnList={selectedStoreReturnList}
            selectedStoreReturn={selectedStoreReturn}
          />
        </div>
      )}
      {viewModeList === 'list' && (
        <Grid item xs={12} className="dcholder">
          <Card
            title="Store Return Voucher Item Lists"
            extra={
              <a onClick={props.closeedit}>
                <CloseCircleOutlined translate={undefined} />
              </a>
            }
          >
            <div>
              <Button
                variant="contained"
                onClick={() => {
                  setViewModeList('new')
                }}
              >
                Add Items
              </Button>
              <Table
                rowKey={(obj) => obj.id}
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
              />
            </div>
          </Card>
        </Grid>
      )}
      <Notification notify={notify} setNotify={setNotify} />
      <Controls.ConfirmationDialog
        confirmDialog={confirmDialog}
        setConfirmDialog={setConfirmDialog}
      />
    </div>
  )
}

const mapStateToProps = (state: any) => ({
  storereturnvoucherstate:
    state.STORE_RETURN_VOUCHER_REDUCER.storereturnvoucherstate,
  storereturnvoucherliststate:
    state.STORE_RETURN_VOUCHER_REDUCER.storereturnvoucherliststate,
  userState: state.ROLE_MANAGEMENT_REDUCER.userState,
})

const mapActionsToProps = {
  updateSRV: actionCreators.update,
  fetchAllStoreReturnVoucherList: actionCreators.fetchAllStoreReturnVoucherList,
  deleteSRVItem: actionCreators.DeleteStoreReturnVoucherList,
  fetchAllUser: actionUser.GetAll,
}

export default connect(mapStateToProps, mapActionsToProps)(EditSRV as any)
