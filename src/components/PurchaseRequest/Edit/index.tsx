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
import { Card, Col, Space, Table, DatePicker, Row } from 'antd'
import { CloseCircleOutlined } from '@ant-design/icons'
import { useFormik } from 'formik'
import * as Yup from 'yup'
import Notification from '../../../uicontrols/Notification'
import * as actionCreators from '../../../state/actionCreators/purchaseReqAction'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faEdit, faArchive } from '@fortawesome/free-solid-svg-icons'
import { userStorageService } from '../../../shared/service/user-storage-services'
import { CollectionQuery } from '../../../shared/collection-query/collection.model'
import AddPurchaseReqList from '../AddPurchaseReqList'
import dayjs from 'dayjs'

interface CONTROL_STATE {
  name: any
  approvalStatus: any
  itemId: any
  quantity: any
}

const initialFieldValues: CONTROL_STATE = {
  name: '',
  itemId: '',
  quantity: '',
  approvalStatus: '',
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

const EditPurchaseReq = ({ ...props }) => {
  const [viewMode, setViewMode] = useState('edit')
  const [viewModeList, setViewModeList] = useState('list')
  const [selectedPurchaseReq, setselectedPurchaseReq] = useState<any>(
    props.selectedPurchaseReq
  )
  const [selectedPurchaseReqList, setselectedPurchaseReqList] = useState()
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

  useEffect(() => {
    setViewMode(props.viewMode)
    setselectedPurchaseReq(props.selectedPurchaseReq)
    if (props.viewMode === 'new') {
      formik.resetForm({
        values: initialFieldValues,
      })
    }
  }, [props.viewMode, props.selectedPurchaseReq])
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
      message:
        'Success Alert:- Purchase Request Item List is successfully Deleted.',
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
    props.deletePurchaseReqList(id, DeleteSuccess, DeleteError)
  }

  const onFetchAllSuccess = () => {
    setIsLoading(false)
  }

  const onFetchAllError = () => {
    setIsLoading(false)
  }
  useEffect(() => {
    setIsLoading(true)
    props.fetchAllPurchaseReqList(
      onFetchAllSuccess,
      onFetchAllError,
      selectedPurchaseReq.id
    )
  }, [])

  const [notify, setNotify] = useState({
    isOpen: false,
    message: '',
    type: '',
  })
  const dataSource: any[] = props.purchasereqliststate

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
      title: 'Status',
      dataIndex: 'status',
      key: 'status',
    },

    {
      title: 'Action',
      key: 'action',
      render: (record: any) => {
        return (
          <Space size="large">
            {selectedPurchaseReq.createdBy ==
              userStorageService.getCurrentUser().id &&
              selectedPurchaseReq.status == 'Pending' &&
              userStorageService.currentUserPermission(
                'Update Purchase Request'
              ) && (
                <Tooltip title="Edit">
                  <IconButton
                    onClick={() => {
                      setselectedPurchaseReqList(record)
                      setViewModeList('edit')
                    }}
                    aria-label="edit"
                    color="primary"
                  >
                    <FontAwesomeIcon icon={faEdit} fontSize="small" />
                  </IconButton>
                </Tooltip>
              )}
            {/* {selectedPurchaseReq.createdBy ==
              userStorageService.getCurrentUser().id &&
              selectedPurchaseReq.status == 'Pending' &&
              userStorageService.currentUserPermission(
                'Delete Purchase Request'
              ) && (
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
              )} */}
          </Space>
        )
      },
    },
  ]
  const onUpdateSuccess = () => {
    setNotify({
      isOpen: true,
      message: 'Success Alert:- Purchase Request is Updated successfully !',
      type: 'primary',
    })
    setTimeout(() => {
      props.closeedit()
    }, 2000)
    setIsUpdating(false)
  }

  const onUpdateError = (action: any) => {
    setNotify({
      isOpen: true,
      message: action,
      type: 'error',
    })
    setIsUpdating(false)
  }

  const validationSchema = Yup.object().shape({
    name: Yup.string().required('Purchase Request Name is required !'),
  })
  const statusError = () => {
    setNotify({
      isOpen: true,
      message: 'Failure Alert:- Status is required!',
      type: 'error',
    })
    setTimeout(() => {}, 2000)
    setIsUpdating(false)
  }
  const formik = useFormik({
    initialValues: selectedPurchaseReq,
    onSubmit: (values) => {
      setIsUpdating(true)
      if (
        values.approvalStatus == 'Pending' &&
        selectedPurchaseReq.isApprover == true
      ) {
        statusError()
      } else {
        props.updatePurchaseRequest(
          selectedPurchaseReq.id,
          values,
          onUpdateSuccess,
          onUpdateError
        )
      }
    },
    validationSchema: validationSchema,
  })

  return (
    <div className="insidefrontcontainer">
      <Card
        title={'Update Purchase Request'}
        extra={
          <a onClick={props.closeedit}>
            <CloseCircleOutlined translate={undefined} />
          </a>
        }
      >
        {selectedPurchaseReq.isApprover == true && (
          <Grid alignItems="left">
            <Form
              autoComplete="off"
              noValidate
              className={cx(classes.root, className)}
              onSubmit={formik.handleSubmit}
            >
              <Grid container>
                <Grid item xs={12}>
                  <Row gutter={[16, 16]}>
                    <FormControl
                      style={{ width: 200, marginTop: 5, marginLeft: 13 }}
                      variant="outlined"
                      className="selectbox"
                    >
                      <Controls.Input
                        id="approvalStatus"
                        label="Status"
                        select
                        {...formik.getFieldProps('approvalStatus')}
                        error={
                          formik.touched.approvalStatus &&
                          formik.errors.approvalStatus
                            ? formik.errors.approvalStatus
                            : ''
                        }
                      >
                        <MenuItem value="Accepted">Accept</MenuItem>
                        <MenuItem value="Rejected">Reject</MenuItem>
                      </Controls.Input>
                    </FormControl>
                  </Row>
                  <Grid item xs={6} className="buttonholderform">
                    <>
                      <Button
                        variant="contained"
                        color="primary"
                        type="submit"
                        className={classes.smMargin}
                        disabled={isUpdating}
                      >
                        {isUpdating ? 'Updating...' : 'Update'}
                      </Button>
                    </>
                  </Grid>
                </Grid>
              </Grid>
            </Form>
          </Grid>
        )}
        {viewModeList === 'list' && (
          <Grid item xs={12} className="dcholder">
            <Card title="Purchase Request Item Lists">
              <div>
                {selectedPurchaseReq.createdBy ==
                  userStorageService.getCurrentUser().id && (
                  <Button
                    variant="contained"
                    onClick={() => {
                      setViewModeList('new')
                    }}
                  >
                    Add Items
                  </Button>
                )}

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
            <AddPurchaseReqList
              //@ts-ignore
              closeedit={() => setViewModeList('list')}
              viewModeList={viewModeList}
              selectedPurchaseReqList={initialFieldValues}
              selectedPurchaseReq={selectedPurchaseReq}
            />
          </div>
        )}
        {viewModeList === 'edit' && (
          <div style={{ width: '100%' }}>
            <AddPurchaseReqList
              //@ts-ignore
              closeedit={() => setViewModeList('list')}
              viewModeList={viewModeList}
              selectedPurchaseReqList={selectedPurchaseReqList}
              selectedPurchaseReq={selectedPurchaseReq}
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
  purchasereqstate: state.PURCHASEREQ_REDUCER.purchasereqstate,
  purchasereqliststate: state.PURCHASEREQ_REDUCER.purchasereqliststate,
  itemnamestate: state.ITEM_REDUCER.itemnamestate,
  total: state.PURCHASEREQ_REDUCER.total,
})

const mapActionsToProps = {
  updatePurchaseRequest: actionCreators.update,
  deletePurchaseReqList: actionCreators.DeletePurchaseReqList,
  fetchAllPurchaseReqList: actionCreators.fetchAllPurchaseReqList,
}

export default connect(
  mapStateToProps,
  mapActionsToProps
)(EditPurchaseReq as any)
