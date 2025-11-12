import React, { useState, useEffect } from 'react'
import {
  Grid,
  Button,
  FormControl,
  MenuItem,
  IconButton,
  Tooltip,
} from '@mui/material'
import { Form } from '../../../uicontrols/commonFormControls/Form'
import { makeStyles } from 'tss-react/mui'
import { connect } from 'react-redux'
import Controls from '../../../uicontrols/commonFormControls/Controls'
import { Card, Col, Space, Table, Row } from 'antd'
import { CloseCircleOutlined } from '@ant-design/icons'
import { useFormik } from 'formik'
import * as Yup from 'yup'
import Notification from '../../../uicontrols/Notification'
import * as actionCreators from '../../../state/actionCreators/grnAction'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faEdit, faArchive } from '@fortawesome/free-solid-svg-icons'
import { userStorageService } from '../../../shared/service/user-storage-services'
import { CollectionQuery } from '../../../shared/collection-query/collection.model'
import AddGRNList from '../AddGRNList'

interface CONTROL_STATE {
  receivedFromId: string
  deliveredByName: string
  purchaseRequisitionName: string
  receivedName: string
  status: any
  date: any
  unitPrice: any
  quantity: any
  totalPrice: any
  requisionNo: any
  comment: any
}

const initialFieldValues: CONTROL_STATE = {
  receivedFromId: '',
  deliveredByName: '',
  purchaseRequisitionName: '',
  receivedName: '',
  unitPrice: '',
  quantity: '',
  totalPrice: '',
  status: '',
  date: '',
  requisionNo: '',
  comment: '',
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

const EditGRN = ({ ...props }) => {
  const [viewMode, setViewMode] = useState('edit')
  const [viewModeList, setViewModeList] = useState('list')
  const [selectedGRN, setselectedGRN] = useState<any>(props.selectedGRN)
  const [selectedGRNList, setselectedGRNList] = useState()
  const [isLoading, setIsLoading] = useState(false)
  const [isUpdating, setIsUpdating] = useState(false)
  const { classes, cx } = useStyles({})
  const { className } = props
  const [pageSize, setPageSize] = useState(10)
  const [pageNumber, setPageNumber] = useState(5)
  const [request, setRequest] = useState<CollectionQuery>({
    pageNumber: 1,
    pageSize: 5,
    filters: [],
  })

  const [confirmDialog, setConfirmDialog] = useState({
    isOpen: false,
    title: '',
    subTitle: '',
  })
  // *********** Code Started For:- Notification and Confirmation Dialog UseState is define here.***********
  const DeleteSuccess = () => {
    setIsLoading(false)

    setNotify({
      isOpen: true,
      message: 'Success Alert:- GRN List Item is successfully Deleted.',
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
    props.deleteGRNList(id, DeleteSuccess, DeleteError)
  }

  const onFetchAllSuccess = () => {
    setIsLoading(false)
  }

  const onFetchAllError = () => {
    setIsLoading(false)
  }
  useEffect(() => {
    setIsLoading(true)
    props.fetchAllGRNList(onFetchAllSuccess, onFetchAllError, selectedGRN.id)
  }, [])

  const [notify, setNotify] = useState({
    isOpen: false,
    message: '',
    type: '',
  })

  const dataSource: any[] = props.grnliststate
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
      title: 'Unit Price',
      dataIndex: 'unitPrice',
      key: 'unitPrice',
    },
    {
      title: 'Action',
      key: 'action',
      render: (record: any) => {
        return (
          <Space size="large">
            {userStorageService.currentUserPermission(
              'Update Good Receive Note'
            ) && (
              <Tooltip title="Edit">
                <IconButton
                  onClick={() => {
                    setselectedGRNList(record)
                    setViewModeList('edit')
                  }}
                  aria-label="edit"
                  color="primary"
                >
                  <FontAwesomeIcon icon={faEdit} fontSize="small" />
                </IconButton>
              </Tooltip>
            )}
          </Space>
        )
      },
    },
  ]

  return (
    <div className="insidefrontcontainer">
      <Card
        title={'Update Good Receive Note'}
        extra={
          <a onClick={props.closeedit}>
            <CloseCircleOutlined translate={undefined} />
          </a>
        }
      >
        <Grid alignItems="left">
          <Form autoComplete="off" noValidate>
            <Grid container>
              <Grid item xs={12}>
                <Row gutter={[16, 16]}>
                  {selectedGRN.receivedName != null && (
                    <Controls.Input
                      disabled
                      variant="outlined"
                      label="Supplier Name"
                      value={selectedGRN.receivedName}
                    ></Controls.Input>
                  )}
                  {selectedGRN.purchaseRequisitionName != null && (
                    <Controls.Input
                      disabled
                      variant="outlined"
                      label="Purchase Requisition Name"
                      value={selectedGRN.purchaseRequisitionName}
                    ></Controls.Input>
                  )}

                  <Controls.Input
                    disabled
                    variant="outlined"
                    label="Delivered By"
                    value={selectedGRN.deliveredByName}
                  ></Controls.Input>
                  <Controls.Input
                    disabled
                    variant="outlined"
                    label="Recieved By"
                    value={selectedGRN.receivedByName}
                  ></Controls.Input>
                  <Controls.Input
                    disabled
                    variant="outlined"
                    label="Date"
                    value={selectedGRN.date}
                  ></Controls.Input>
                  <Controls.Input
                    disabled
                    variant="outlined"
                    label="Requistion No"
                    value={selectedGRN.requisionNo}
                  ></Controls.Input>
                  <Controls.Input
                    disabled
                    variant="outlined"
                    label="Status"
                    value={selectedGRN.status}
                  ></Controls.Input>
                  <Controls.Input
                    disabled
                    variant="outlined"
                    label="Comment"
                    value={selectedGRN.comment}
                  ></Controls.Input>
                </Row>
              </Grid>
            </Grid>
          </Form>
        </Grid>
        {viewModeList === 'list' && (
          <Grid item xs={12} className="dcholder">
            <Card title="Good Receive Note Item Lists">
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
        {viewModeList === 'new' && (
          <div style={{ width: '100%' }}>
            <AddGRNList
              //@ts-ignore
              closeedit={() => setViewModeList('list')}
              viewModeList={viewModeList}
              selectedGRNList={initialFieldValues}
              selectedGRN={selectedGRN}
            />
          </div>
        )}
        {viewModeList === 'edit' && (
          <div style={{ width: '100%' }}>
            <AddGRNList
              //@ts-ignore
              closeedit={() => setViewModeList('list')}
              viewModeList={viewModeList}
              selectedGRNList={selectedGRNList}
              selectedGRN={selectedGRN}
            />
          </div>
        )}
      </Card>
      <Notification notify={notify} setNotify={setNotify} />
      <Controls.ConfirmationDialog
        confirmDialog={confirmDialog}
        setConfirmDialog={setConfirmDialog}
      />
    </div>
  )
}

const mapStateToProps = (state: any) => ({
  grnstate: state.GRN_REDUCER.grnstate,
  grnliststate: state.GRN_REDUCER.grnliststate,
  itemnamestate: state.ITEM_REDUCER.itemnamestate,
  total: state.GRN_REDUCER.total,
})

const mapActionsToProps = {
  deleteGRNList: actionCreators.DeleteGRNList,
  fetchAllGRNList: actionCreators.fetchAllGRNList,
}

export default connect(mapStateToProps, mapActionsToProps)(EditGRN as any)
