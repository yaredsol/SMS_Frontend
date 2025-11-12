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
import AddItemsList from '../AddItemsList'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faArchive, faEdit, faInfo } from '@fortawesome/free-solid-svg-icons'
import * as actionCreators from '../../../state/actionCreators/itemAction'
import { CollectionQuery } from '../../../shared/collection-query/collection.model'
import Notification from '../../../uicontrols/Notification'
import { userService } from '../../../auth/user-services'
import axios from 'axios'
import { appUrl } from '../../../AppURI'

interface CONTROL_STATE {
  name: string
  description: string
  unitOfMeasurementId: string
  itemTypeId: any
  warehouseId: any
  isFixedItem: any
  isAccessory: any
}

const initialFieldValues: CONTROL_STATE = {
  name: '',
  description: '',
  unitOfMeasurementId: '',
  itemTypeId: '',
  warehouseId: '',
  isFixedItem: false,
  isAccessory: false,
}
const DetailItem = ({ ...props }) => {
  const [selectedItem, setselectedItem] = useState<any>(props.selectedItem)
  const [viewModeList, setViewModeList] = useState('list')
  const [selectedItemList, setselectedItemList] = useState()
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
    props.fetchAllItem(onFetchAllSuccess, onFetchAllError, selectedItem.id)
  }, [])

  return (
    <div className="insidefrontcontainer">
      <Card
        title="Detail for Item"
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
                <Controls.Input
                  disabled
                  variant="outlined"
                  label="Item Description"
                  multiline
                  value={selectedItem.name}
                ></Controls.Input>
                <Controls.Input
                  disabled
                  variant="outlined"
                  label="Unit of Measurement"
                  value={selectedItem.unitOfMeasurementName}
                ></Controls.Input>
                <Controls.Input
                  disabled
                  variant="outlined"
                  label="Item Type"
                  value={selectedItem.itemTypeName}
                ></Controls.Input>
                <Controls.Input
                  disabled
                  variant="outlined"
                  label="Warehouse Name"
                  value={selectedItem.warehouseName}
                ></Controls.Input>
                <Controls.Input
                  disabled
                  variant="outlined"
                  label="Serial Number"
                  value={selectedItem.serialNumber}
                ></Controls.Input>
                <Controls.Input
                  disabled
                  variant="outlined"
                  label="Is Fixed Item"
                  value={selectedItem.isFixedItem}
                ></Controls.Input>
                <Controls.Input
                  disabled
                  variant="outlined"
                  label="Other Description"
                  value={selectedItem.description}
                ></Controls.Input>
              </Grid>
            </Grid>
          </Form>
        </Grid>
      </Card>

      {viewModeList === 'new' && (
        <div style={{ width: '100%' }}>
          <AddItemsList
            //@ts-ignore
            closeedit={() => setViewModeList('list')}
            viewModeList={viewModeList}
            selectedItem={selectedItem}
            selectedItemList={initialFieldValues}
          />
        </div>
      )}
      {viewModeList === 'edit' && (
        <div style={{ width: '100%' }}>
          <AddItemsList
            //@ts-ignore
            closeedit={() => setViewModeList('list')}
            viewModeList={viewModeList}
            selectedItemList={selectedItemList}
            selectedItem={selectedItem}
          />
        </div>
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
  total: state.ITEM_REDUCER.total,
})

const mapActionsToProps = {
  deleteItem: actionCreators.Delete,
  fetchAllItem: actionCreators.fetchItemList,
}
export default connect(mapStateToProps, mapActionsToProps)(DetailItem as any)
