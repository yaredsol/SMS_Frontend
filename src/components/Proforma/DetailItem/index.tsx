import React, { useEffect, useState } from 'react'
import {
  Grid,
  Button,
  FormControl,
  MenuItem,
  IconButton,
  Tooltip,
} from '@mui/material'
import { Form } from '../../../uicontrols/commonFormControls/Form'
import { connect } from 'react-redux'
import Controls from '../../../uicontrols/commonFormControls/Controls'
import { Card, Space, Table } from 'antd'
import { CloseCircleOutlined } from '@ant-design/icons'
import AddAccessoryItemsList from '../AddAccessoryItemsList'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faArchive, faEdit, faInfo } from '@fortawesome/free-solid-svg-icons'
import * as actionCreators from '../../../state/actionCreators/itemAction'
import * as actionPerforma from '../../../state/actionCreators/performaAction'
import { CollectionQuery } from '../../../shared/collection-query/collection.model'
import Notification from '../../../uicontrols/Notification'
import { appUrl } from '../../../AppURI'
import { userService } from '../../../auth/user-services'
import axios from 'axios'

interface CONTROL_STATE {
accessoryId: any,
accessoryName: any,
performaInvoiceItemsId: any,
projectItemsId: any,
consignorRequestItemsId: any,
afterVatAccessory: any,
beforeVatAccessory: any,
quantityAccessory: any
}

const initialFieldValues: CONTROL_STATE = {
accessoryId: '',
accessoryName: '',
performaInvoiceItemsId: '',
projectItemsId: '',
consignorRequestItemsId: '',
afterVatAccessory: '',
beforeVatAccessory: '',
quantityAccessory: ''
}
const DetailItem = ({ ...props }) => {
  const [viewModeList, setViewModeList] = useState('list')
  const [selectedProformaList, setselectedProformaList] = useState<any>(
    props.selectedProformaList
  )
  const [selectedProforma, setselectedProforma] = useState<any>(
    props.selectedProforma
  )
    const [selectedProformaAccessory, setselectedProformaAccessory] = useState()
  
  const [isLoading, setIsLoading] = useState(false)
  const [pageSize, setPageSize] = useState(10)
  const [pageNumber, setPageNumber] = useState(5)
  const [request, setRequest] = useState<CollectionQuery>({
    pageNumber: 1,
    pageSize: 5,
    filters: [],
  })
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
  const DeleteSuccess = () => {
    setIsLoading(false)

    setNotify({
      isOpen: true,
      message: 'Success Alert:- Item is successfully Deleted.',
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

  // ***********Code Started For:- Delete Pupup called by edit icon button clicked***********
  //@ts-ignore
  const onDelete = (id) => {
    setConfirmDialog({
      ...confirmDialog,
      isOpen: false,
    })
    props.deleteItem(id, DeleteSuccess, DeleteError)
  }

  const onFetchAllSuccess = () => {
    setIsLoading(false)
  }

  const onFetchAllError = () => {
    setIsLoading(false)
  }

  useEffect(() => {
    setIsLoading(true)
    props.fetchAllPerformaAccessory(
      onFetchAllSuccess,
      onFetchAllError,
      selectedProformaList.id
    )
  }, [])

  const dataSource: any[] = props.performaaccessorystate

  const columnsList: any = [
    {
      title: 'Item Description',
      key: 'accessoryName',
      dataIndex: 'accessoryName',
    },
    {
      title: 'Quantity',
      key: 'quantityAccessory',
      dataIndex: 'quantityAccessory',
    },
    {
      title: 'After Vat Price',
      key: 'afterVatAccessory',
      dataIndex: 'afterVatAccessory',
    },
    {
      title: 'Before Vat Price',
      key: 'beforeVatAccessory',
      dataIndex: 'beforeVatAccessory',
    },
    {
      title: 'Total Price',
      key: 'totalPriceAccessory',
      dataIndex: 'totalPriceAccessory',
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
                  setselectedProformaList(record)
                  setViewModeList('edit')
                }}
                aria-label="edit"
                color="primary"
              >
                <FontAwesomeIcon icon={faEdit} fontSize="small" />
              </IconButton>
            </Tooltip>
            {/* {selectedProforma.status == 'Pending' && (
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
  return (
    <div className="insidefrontcontainer">
      {viewModeList === 'new' && (
        <div style={{ width: '100%' }}>
          <AddAccessoryItemsList
            //@ts-ignore
            closeedit={() => setViewModeList('list')}
            viewModeList={viewModeList}
            selectedProformaList={selectedProformaList}
            selectedProformaAccessory={initialFieldValues}
          />
        </div>
      )}
      {viewModeList === 'edit' && (
        <div style={{ width: '100%' }}>
          <AddAccessoryItemsList
            //@ts-ignore
            closeedit={() => setViewModeList('list')}
            viewModeList={viewModeList}
            selectedProformaAccessory={selectedProformaAccessory}
            selectedProformaList={selectedProformaList}
          />
        </div>
      )}
      {viewModeList === 'list' && (
        <Grid item xs={12} className="dcholder">
          <Card
            title="Accessory Item Lists"
            extra={
              <a onClick={props.closeedit}>
                <CloseCircleOutlined translate={undefined} />
              </a>
            }
          >
            <div>
              {selectedProforma.status == 'Pending' && (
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
      <Notification notify={notify} setNotify={setNotify} />
      <Controls.ConfirmationDialog
        confirmDialog={confirmDialog}
        setConfirmDialog={setConfirmDialog}
      />
    </div>
  )
}

const mapStateToProps = (state: any) => ({
  itemstate: state.ITEM_REDUCER.itemstate,
  performaaccessorystate: state.PERFORMA_REDUCER.performaaccessorystate,
  total: state.ITEM_REDUCER.total,
})

const mapActionsToProps = {
  deleteItem: actionPerforma.deletePerformaAccessoryItem,
  fetchAllItem: actionCreators.fetchItemList,
  fetchAllPerformaAccessory: actionPerforma.fetchAllPerformaAccessory,
}
export default connect(mapStateToProps, mapActionsToProps)(DetailItem as any)
