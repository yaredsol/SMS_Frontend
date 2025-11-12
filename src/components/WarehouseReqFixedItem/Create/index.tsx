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
import { Card, Col, DatePicker, Row, Space, Table } from 'antd'
import { CloseCircleOutlined } from '@ant-design/icons'
import { useFormik } from 'formik'
import * as Yup from 'yup'
import Notification from '../../../uicontrols/Notification'
import * as actionCreators from '../../../state/actionCreators/storeIssueVocAction'
import * as actionWarehouse from '../../../state/actionCreators/warehouseReqAction'
import * as actionUser from '../../../state/actionCreators/roleManagementActions'
import { CollectionQuery } from '../../../shared/collection-query/collection.model'
import dayjs from 'dayjs'

interface CONTROL_STATE {
  storeIssueVoucherLists: any
  requestedById: any
  authorizedById: any
  preparedById: any
  date: any
  status: any
  storeKeeperId: any
  receivedById: any
  isFiexedItemRequest: boolean
}

const initialFieldValues: CONTROL_STATE = {
  storeIssueVoucherLists: '',
  authorizedById: '',
  requestedById: '',
  date: '',
  status: '',
  storeKeeperId: '',
  receivedById: '',
  preparedById: '',
  isFiexedItemRequest: true,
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

const CreateSIV = ({ ...props }) => {
  const [viewMode, setViewMode] = useState('edit')
  const [viewModeList, setViewModeList] = useState('list')
  const [selectedWarehouse, setselectedWarehouse] = useState<any>(
    props.selectedWarehouse
  )
  const [resetKey, setResetKey] = React.useState(0)

  const [selectedWarehouseList, setselectedWarehouseList] = useState()
  const [isLoading, setIsLoading] = useState(false)
  const { classes, cx } = useStyles({})
  const { className } = props
  const [pageSize, setPageSize] = useState(10)
  const [pageNumber, setPageNumber] = useState(5)
  const [request, setRequest] = useState<CollectionQuery>({
    pageNumber: 1,
    pageSize: 5,
    filters: [],
  })
  const userOptions = props.userState.map((item: any) => ({
    id: item.id,
    name: item.fullName,
  }))

  const getSelectedUser = (value: string) =>
    userOptions.find((option: { name: string }) => option.name === value)

  useEffect(() => {
    setViewMode(props.viewMode)
    setselectedWarehouse(props.selectedWarehouse)
    if (props.viewMode === 'new') {
      formik.resetForm({
        values: initialFieldValues,
      })
    }
  }, [props.viewMode, props.selectedWarehouse])
  useEffect(() => {
    props.fetchAllUser()
  }, [])
  const onFetchAllSuccess = () => {
    setIsLoading(false)
  }

  const onFetchAllError = () => {
    setIsLoading(false)
  }
  useEffect(() => {
    setIsLoading(true)
    props.fetchWarehouseReqItems(
      onFetchAllSuccess,
      onFetchAllError,
      selectedWarehouse.id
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

  const onCreateSuccess = () => {
    setNotify({
      isOpen: true,
      message:
        'Success Alert:- Store Issue Voucher is Submitted Successfully !!',
      type: 'primary',
    })
    setTimeout(() => {
      setIsLoading(false)
      props.closeedit()
    }, 2000)
  }

  const onCreateError = (action: any) => {
    setNotify({
      isOpen: true,
      message: action,
      type: 'error',
    })
  }

  const dataSource: any[] = props.warehousereqitemstate

  const columnsList: any = [
    {
      title: 'Item Description',
      key: 'fixedItemItemName',
      dataIndex: 'fixedItemItemName',
      sortDirections: ['descend', 'ascend'],
      sorter: (a: any, b: any) =>
        a.fixedItemItemName.localeCompare(b.fixedItemItemName),
    },
    {
      title: 'Quantity',
      dataIndex: 'fixedItemQuantity',
      key: 'fixedItemQuantity',
    },
    {
      title: 'Unit',
      dataIndex: 'fixedItemUnit',
      key: 'fixedItemUnit',
    },
    {
      title: 'Unit Price',
      dataIndex: 'fixedItemUnitPrice',
      key: 'fixedItemUnitPrice',
    },
  ]
  const [inputFields, setInputFields] = useState(
    dataSource.map((warehouse) => ({
      warehouseRequisitionFormListId: warehouse.id, // Assuming purchase.id is valid
      remark: '',
    }))
  )

  const validationSchema = Yup.object().shape({
    requestedById: Yup.string().required('Requested By  is required !'),
    storeKeeperId: Yup.string().required('store Keeper  is required !'),
    receivedById: Yup.string().required('Received By  is required !'),
    preparedById: Yup.string().required('Prepared By  is required !'),
    date: Yup.string().required('Date  is required !'),
  })

  const formik = useFormik({
    initialValues: selectedWarehouse,
    onSubmit: (values) => {
      values.storeIssueVoucherLists = inputFields
      props.createSIV(values, onCreateSuccess, onCreateError)
    },
    validationSchema: validationSchema,
  })

  const onReset = () => {
    formik.resetForm({
      values: initialFieldValues,
    })
    setResetKey((prevKey) => prevKey + 1)
  }

  return (
    <div className="insidefrontcontainer">
      <Card
        title={'Send Store Issue Voucher Request'}
        extra={
          <a onClick={props.closeedit}>
            <CloseCircleOutlined translate={undefined} />
          </a>
        }
      >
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
                  <Col xs={24} sm={12} md={12} lg={8}>
                    <Controls.AutocompleteComponent
                      key={resetKey}
                      name="requestedById"
                      label="Requested By"
                      value={formik.values}
                      onChange={(value: string) => {
                        const selectedOption = getSelectedUser(value)
                        formik.setFieldValue(
                          'requestedById',
                          selectedOption?.id || ''
                        )
                      }}
                      error={
                        formik.touched.requestedById &&
                        formik.errors.requestedById
                          ? formik.errors.requestedById
                          : null
                      }
                      options={userOptions}
                      required
                    />
                  </Col>
                  <Col xs={24} sm={12} md={12} lg={8}>
                    <Controls.AutocompleteComponent
                      key={resetKey}
                      name="preparedById"
                      label="Prepared By"
                      value={formik.values}
                      onChange={(value: string) => {
                        const selectedOption = getSelectedUser(value)
                        formik.setFieldValue(
                          'preparedById',
                          selectedOption?.id || ''
                        )
                      }}
                      error={
                        formik.touched.preparedById &&
                        formik.errors.preparedById
                          ? formik.errors.preparedById
                          : null
                      }
                      options={userOptions}
                      required
                    />
                  </Col>
                  <Col xs={24} sm={12} md={12} lg={8}>
                    <Controls.AutocompleteComponent
                      key={resetKey}
                      name="receivedById"
                      label="Received By"
                      value={formik.values}
                      onChange={(value: string) => {
                        const selectedOption = getSelectedUser(value)
                        formik.setFieldValue(
                          'receivedById',
                          selectedOption?.id || ''
                        )
                      }}
                      error={
                        formik.touched.receivedById &&
                        formik.errors.receivedById
                          ? formik.errors.receivedById
                          : null
                      }
                      options={userOptions}
                      required
                    />
                  </Col>
                  <Col xs={24} sm={12} md={12} lg={8}>
                    <Controls.AutocompleteComponent
                      key={resetKey}
                      name="storeKeeperId"
                      label="Store Keeper"
                      value={formik.values}
                      onChange={(value: string) => {
                        const selectedOption = getSelectedUser(value)
                        formik.setFieldValue(
                          'storeKeeperId',
                          selectedOption?.id || ''
                        )
                      }}
                      error={
                        formik.touched.storeKeeperId &&
                        formik.errors.storeKeeperId
                          ? formik.errors.storeKeeperId
                          : null
                      }
                      options={userOptions}
                      required
                    />
                  </Col>

                  <DatePicker
                    format="YYYY-MM-DD"
                    required
                    placeholder="Date of SIV Req"
                    value={
                      formik.values.date
                        ? dayjs(formik.values.date, 'YYYY-MM-DD')
                        : null
                    }
                    onChange={(date) =>
                      formik.setFieldValue(
                        'date',
                        date ? date.format('YYYY-MM-DD') : ''
                      )
                    }
                    onBlur={formik.handleBlur}
                    style={{
                      width: '100%',
                      maxWidth: '357.31px',
                      height: '52px',
                      margin: '7px 0px', // top-right-bottom-left
                    }}
                  />
                  {formik.touched.date && formik.errors.date && (
                    <div style={{ color: 'red' }}>
                      {typeof formik.errors.date === 'string'
                        ? formik.errors.date
                        : 'Invalid input'}
                    </div>
                  )}
                </Row>
                <Grid item xs={6} className="buttonholderform">
                  <>
                    <Button
                      variant="contained"
                      color="primary"
                      type="submit"
                      className={classes.smMargin}
                    >
                      Submit
                    </Button>

                    <Button
                      variant="contained"
                      color="error"
                      className={classes.smMargin}
                      onClick={() => onReset()}
                    >
                      Reset
                    </Button>
                  </>
                </Grid>
              </Grid>
            </Grid>
          </Form>
        </Grid>
        {viewModeList === 'list' && (
          <Grid item xs={12} className="dcholder">
            <Card title="Warehouse Requisition Item Lists">
              <div>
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
  warehousereqfixeditemstate:
    state.WAREHOUSEREQ_REDUCER.warehousereqfixeditemstate,
  userState: state.ROLE_MANAGEMENT_REDUCER.userState,
  storeissuevocstate: state.STOREISSUEVOC_REDUCER.storeissuevocstate,
  warehousereqitemstate: state.WAREHOUSEREQ_REDUCER.warehousereqitemstate,
  total: state.WAREHOUSEREQ_REDUCER.total,
})

const mapActionsToProps = {
  createSIV: actionCreators.create,
  fetchWarehouseReqItems: actionWarehouse.fetchWarehouseReqItems,
  fetchAllUser: actionUser.GetAll,
}

export default connect(mapStateToProps, mapActionsToProps)(CreateSIV as any)
