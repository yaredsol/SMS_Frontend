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
import { Card, Space, Table, Col, Row, DatePicker } from 'antd'
import { CloseCircleOutlined } from '@ant-design/icons'
import { useFormik } from 'formik'
import * as Yup from 'yup'
import Notification from '../../../uicontrols/Notification'
import * as actionCreators from '../../../state/actionCreators/fixedItemRequestAction'
import * as actionBincard from '../../../state/actionCreators/binCardAction'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faEdit, faInfo } from '@fortawesome/free-solid-svg-icons'
import { userStorageService } from '../../../shared/service/user-storage-services'
import { CollectionQuery } from '../../../shared/collection-query/collection.model'
import dayjs from 'dayjs'
import AddItemsList from '../AddItemList'

interface CONTROL_STATE {}
const initialFieldValues: CONTROL_STATE = {}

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

const EditFixedItemRequest = ({ ...props }) => {
  const [viewMode, setViewMode] = useState('edit')
  const [viewModeList, setViewModeList] = useState('list')
  const [selectedFixedItemRequest, setselectedFixedItemRequest] = useState<any>(
    props.selectedFixedItemRequest
  )
  const [selectedFixedItemRequestList, setselectedFixedItemRequestList] =
    useState()
  const [isLoading, setIsLoading] = useState(false)
  const { classes, cx } = useStyles({})
  const [resetKey, setResetKey] = React.useState(0)
  const { className } = props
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
    props.fetchItem(
      onFetchAllSuccess,
      onFetchAllError,
      selectedFixedItemRequest.id
    )
  }, [])
  useEffect(() => {
    props.fetchAllBincard()
  }, [])
  const [notify, setNotify] = useState({
    isOpen: false,
    message: '',
    type: '',
  })

  const dataSource: any[] = props.fixeditemrequestitemsstate

  const columnsList: any = [
    {
      title: 'Item Description',
      key: 'itemName',
      dataIndex: 'itemName',
    },
    {
      title: 'Unit',
      dataIndex: 'unitName',
      key: 'unitName',
    },
    {
      title: 'Quantity',
      dataIndex: 'quantity',
      key: 'quantity',
    },
    {
      title: 'Action',
      key: 'action',
      render: (record: any) => {
        return (
          <Space size="large">
            {userStorageService.currentUserPermission(
              'Update Fixed Item Request'
            ) && (
              <Tooltip title="Edit">
                <IconButton
                  onClick={() => {
                    setselectedFixedItemRequestList(record)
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
        title={'Update Fixed Item Request '}
        extra={
          <a onClick={props.closeedit}>
            <CloseCircleOutlined translate={undefined} />
          </a>
        }
      >
        {viewModeList === 'list' && (
          <Grid item xs={12} className="dcholder">
            <Card title="Fixed Item Request Item Lists">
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
            <AddItemsList
              //@ts-ignore
              closeedit={() => setViewModeList('list')}
              viewModeList={viewModeList}
              selectedFixedItemRequestList={initialFieldValues}
              selectedFixedItemRequest={selectedFixedItemRequest}
            />
          </div>
        )}
        {viewModeList === 'edit' && (
          <div style={{ width: '100%' }}>
            <AddItemsList
              //@ts-ignore
              closeedit={() => setViewModeList('list')}
              viewModeList={viewModeList}
              selectedFixedItemRequestList={selectedFixedItemRequestList}
              selectedFixedItemRequest={selectedFixedItemRequest}
            />
          </div>
        )}
      </Card>
      <Notification notify={notify} setNotify={setNotify} />
    </div>
  )
}

const mapStateToProps = (state: any) => ({
  fixeditemrequeststate: state.FIXED_ITEM_REQUEST_REDUCER.fixeditemrequeststate,
  fixeditemrequestitemsstate:
    state.FIXED_ITEM_REQUEST_REDUCER.fixeditemrequestitemsstate,
  total: state.FIXED_ITEM_REQUEST_REDUCER.total,
})

const mapActionsToProps = {
  fetchAllBincard: actionBincard.fetchBINCARDList,
  fetchItem: actionCreators.fetchAllFixedItemRequestItems,
}

export default connect(
  mapStateToProps,
  mapActionsToProps
)(EditFixedItemRequest as any)
