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
import * as actionCreatorItem from '../../../state/actionCreators/consignerRequestAction'
import * as actionUser from '../../../state/actionCreators/roleManagementActions'
import * as actionWarehouse from '../../../state/actionCreators/warehouseReqAction'
import { CollectionQuery } from '../../../shared/collection-query/collection.model'
import dayjs from 'dayjs'

interface CONTROL_STATE {
  warehouseRequisitionFormLists: any
  requestedBy: any
  checkedBy: any
  purpose: any
  date: any
  // from: any,
  isConsinerRequest: any
}

const initialFieldValues: CONTROL_STATE = {
  warehouseRequisitionFormLists: '',
  requestedBy: '',
  checkedBy: '',
  purpose: '',
  date: '',
  // from: "",
  isConsinerRequest: true,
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

const SendWarehouseReq = ({ ...props }) => {
  const [viewMode, setViewMode] = useState('edit')
  const [viewModeList, setViewModeList] = useState('list')
  const [selectedConsignorRequest, setselectedConsignorRequest] = useState<any>(
    props.selectedConsignorRequest
  )
  const [resetKey, setResetKey] = React.useState(0)
  const [selectedConsignorRequestList, setselectedConsignorRequestList] =
    useState()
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

  useEffect(() => {
    setViewMode(props.viewMode)
    setselectedConsignorRequest(props.selectedConsignorRequest)
    if (props.viewMode === 'new') {
      formik.resetForm({
        values: initialFieldValues,
      })
    }
  }, [props.viewMode, props.selectedConsignorRequest])
  const userOptions = props.userState.map((item: any) => ({
    id: item.id,
    name: item.fullName,
  }))

  const getSelectedUser = (value: string) =>
    userOptions.find((option: { name: string }) => option.name === value)

  const onFetchAllSuccess = () => {
    setIsLoading(false)
  }

  const onFetchAllError = () => {
    setIsLoading(false)
  }
  useEffect(() => {
    setIsLoading(true)
    props.fetchConsignorRequestItem(
      onFetchAllSuccess,
      onFetchAllError,
      selectedConsignorRequest.id
    )
  }, [])
  useEffect(() => {
    props.fetchAllUser()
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
        'Success Alert:- Warehouse Requisition is Created Successfully !',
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

  const dataSource: any[] = props.consignerrequestitemsstate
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
      title: 'Unit',
      dataIndex: 'unitName',
      key: 'unitName',
    },
  ]
  const [inputFields, setInputFields] = useState(
    dataSource.map((item) => ({
      purchaseOrderId: '', // Assuming item.id is valid
      projectItemId: '',
      consignorItemId: item.id,
      remark: '',
    }))
  )

  const validationSchema = Yup.object().shape({
    requestedBy: Yup.string().required('Requested By  is required !'),
    date: Yup.string().required('Date  is required !'),
  })

  const formik = useFormik({
    initialValues: selectedConsignorRequest,
    onSubmit: (values) => {
      values.isConsinerRequest = true
      values.warehouseRequisitionFormLists = inputFields
      props.createWareHouse(values, onCreateSuccess, onCreateError)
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
        title={'Send Warehouse Requisition'}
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
                      name="requestedBy"
                      label="Requested By"
                      value={formik.values.requestedByName || ''}
                      onChange={(value: string) => {
                        const selectedOption = getSelectedUser(value)
                        formik.setFieldValue(
                          'requestedBy',
                          selectedOption?.id || ''
                        )
                      }}
                      error={
                        formik.touched.requestedBy && formik.errors.requestedBy
                          ? formik.errors.requestedBy
                          : null
                      }
                      options={userOptions}
                      required
                    />
                  </Col>
                  <Col xs={24} sm={12} md={12} lg={8}>
                    <Controls.AutocompleteComponent
                      key={resetKey}
                      name="checkedBy"
                      label="Checked By"
                      value={formik.values.checkedByName || ''}
                      onChange={(value: string) => {
                        const selectedOption = getSelectedUser(value)
                        formik.setFieldValue(
                          'checkedBy',
                          selectedOption?.id || ''
                        )
                      }}
                      error={
                        formik.touched.checkedBy && formik.errors.checkedBy
                          ? formik.errors.checkedBy
                          : null
                      }
                      options={userOptions}
                      required
                    />
                  </Col>
                  <Controls.Input
                    variant="outlined"
                    label="Purpose"
                    multiline
                    {...formik.getFieldProps('purpose')}
                    error={
                      formik.touched.purpose && formik.errors.purpose
                        ? formik.errors.purpose
                        : ''
                    }
                  ></Controls.Input>

                  <Col xs={24} sm={12} md={12} lg={8}>
                    <DatePicker
                      format="YYYY-MM-DD"
                      required
                      placeholder="Date of Warehouse Req"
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
                  </Col>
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
            <Card title="Project Item Lists">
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
  userState: state.ROLE_MANAGEMENT_REDUCER.userState,
  consignerrequeststate: state.CONSIGNER_REQUEST_REDUCER.consignerrequeststate,
  consignerrequestitemsstate:
    state.CONSIGNER_REQUEST_REDUCER.consignerrequestitemsstate,
  total: state.CONSIGNER_REQUEST_REDUCER.total,
})

const mapActionsToProps = {
  createWareHouse: actionWarehouse.create,
  fetchConsignorRequestItem: actionCreatorItem.fetchAllConsignerRequestItems,
  fetchAllUser: actionUser.GetAll,
}

export default connect(
  mapStateToProps,
  mapActionsToProps
)(SendWarehouseReq as any)
