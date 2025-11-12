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
import * as actionCreators from '../../../state/actionCreators/consignerRequestAction'
import * as actionBincard from '../../../state/actionCreators/binCardAction'
import * as actionConsigner from '../../../state/actionCreators/consignorAction'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faArchive, faEdit, faInfo } from '@fortawesome/free-solid-svg-icons'
import { userStorageService } from '../../../shared/service/user-storage-services'
import { CollectionQuery } from '../../../shared/collection-query/collection.model'
import dayjs from 'dayjs'

interface CONTROL_STATE {
  stockCardListId: any
  consignorRequestId: any
  itemQuantity: any
  retailUnitPrice: any
  retailTotalPrice: any
  totalPrice: any
  unitPrice: any
  soldStatus: any
}

const initialFieldValues: CONTROL_STATE = {
  stockCardListId: '',
  consignorRequestId: '',
  itemQuantity: '',
  retailUnitPrice: '',
  retailTotalPrice: '',
  totalPrice: '',
  unitPrice: '',
  soldStatus: '',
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

const EditConsignerRequest = ({ ...props }) => {
  const [viewMode, setViewMode] = useState('edit')
  const [viewModeList, setViewModeList] = useState('list')
  const [selectedDO, setselectedDO] = useState<any>(props.selectedDO)
  const [selectedDOList, setselectedDOList] = useState()
  const [isLoading, setIsLoading] = useState(false)
  const [isUpdateLoading, setIsUpdateLoading] = useState(false)
  const { classes, cx } = useStyles({})
  const { className } = props
  const [pageSize, setPageSize] = useState(10)
  const [pageNumber, setPageNumber] = useState(5)

  const onFetchAllSuccess = () => {
    setIsLoading(false)
  }

  const onFetchAllError = () => {
    setIsLoading(false)
  }
  useEffect(() => {
    setIsLoading(true)
    props.fetchAllConsignerRequestItems(
      onFetchAllSuccess,
      onFetchAllError,
      selectedDO.consignorRequestId
    )
  }, [])

  const [notify, setNotify] = useState({
    isOpen: false,
    message: '',
    type: '',
  })

  const dataSource: any[] = props.consignerrequestitemsstate
  const onSold = (id: any) => {
    // Find the selected item to update
    const selectedItem = dataSource.find((item) => item.id === id)

    if (selectedItem) {
      // Prepare the updated values
      const updatedValues = {
        ...selectedItem,
        soldStatus: 'Sold', // Update the price property to true
      }

      // Call the updateConsignerRequest function with the required parameters
      props.updateConsignerRequest(
        id,
        updatedValues,
        onUpdateSuccess,
        onUpdateError
      )
    }
  }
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
      dataIndex: 'itemQuantity',
      key: 'itemQuantity',
    },
    {
      title: 'Unit Price',
      dataIndex: 'unitPrice',
      key: 'unitPrice',
    },
    {
      title: 'Retail Unit Price',
      dataIndex: 'retailUnitPrice',
      key: 'retailUnitPrice',
    },
    {
      title: 'Action',
      key: 'action',
      render: (record: any) => {
        return (
          <Space size="large">
            {record.soldStatus != 'Sold' && (
              <Tooltip title="Sold Out">
                <Button
                  color="primary"
                  variant="outlined"
                  onClick={() => {
                    setselectedDO(record.consignorRequestId)
                    onSold(record.id)
                  }}
                >
                  Sold Out
                </Button>
              </Tooltip>
            )}
          </Space>
        )
      },
    },
  ]
  const onUpdateSuccess = () => {
    setNotify({
      isOpen: true,
      message: 'Success Alert:- Item is Sold Out successfully !',
      type: 'primary',
    })
    setTimeout(() => {
      // props.closeedit()
    }, 2000)
    setIsUpdateLoading(false)
  }

  const onUpdateError = (action: any) => {
    setNotify({
      isOpen: true,
      message: action,
      type: 'error',
    })
    setTimeout(() => {
      setIsUpdateLoading(false)
    }, 2000)
  }

  return (
    <div className="insidefrontcontainer">
      <Card
        title={'Update ConsignerRequest '}
        extra={
          <a onClick={props.closeedit}>
            <CloseCircleOutlined translate={undefined} />
          </a>
        }
      >
        {viewModeList === 'list' && (
          <Grid item xs={12} className="dcholder">
            <Card title="Consignor Request Item Lists">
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
            </Card>
          </Grid>
        )}
      </Card>
      <Notification notify={notify} setNotify={setNotify} />
    </div>
  )
}

const mapStateToProps = (state: any) => ({
  consignerrequeststate: state.CONSIGNER_REQUEST_REDUCER.consignerrequeststate,
  consignerrequestitemsstate:
    state.CONSIGNER_REQUEST_REDUCER.consignerrequestitemsstate,
  total: state.CONSIGNER_REQUEST_REDUCER.total,
  consignornamestate: state.CONSIGNOR_REDUCER.consignornamestate,
})

const mapActionsToProps = {
  createConsignerRequest: actionCreators.create,
  fetchAllConsignerRequestItems:
    actionCreators.fetchAllConsignerRequestItemNotSold,
  updateConsignerRequest: actionCreators.updateConsignerRequestItem,
}

export default connect(
  mapStateToProps,
  mapActionsToProps
)(EditConsignerRequest as any)
