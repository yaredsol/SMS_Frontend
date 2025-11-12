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
import * as actionDelivery from '../../../state/actionCreators/deliveryOrderAction'
import * as actionUser from '../../../state/actionCreators/roleManagementActions'
import { CollectionQuery } from '../../../shared/collection-query/collection.model'
import dayjs from 'dayjs'

interface CONTROL_STATE {
  storeIssueVoucherId: any
  to: any
  preparedById: any
  date: any
  status: any
  storeKeeperId: any
  receivedById: any
  isConsinerRequest: boolean
}

const initialFieldValues: CONTROL_STATE = {
  storeIssueVoucherId: '',
  to: '',
  date: '',
  status: '',
  storeKeeperId: '',
  receivedById: '',
  preparedById: '',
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

const CreateDO = ({ ...props }) => {
  const [viewMode, setViewMode] = useState('edit')
  const [viewModeList, setViewModeList] = useState('list')
  const [selectedSIV, setselectedSIV] = useState<any>(props.selectedSIV)
  const [resetKey, setResetKey] = React.useState(0)
  const [selectedSIVList, setselectedSIVList] = useState()
  const [isLoading, setIsLoading] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)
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
    setselectedSIV(props.selectedSIV)
    if (props.viewMode === 'new') {
      formik.resetForm({
        values: initialFieldValues,
      })
    }
  }, [props.viewMode, props.selectedSIV])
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
    props.fetchStoreIssueVocItems(
      onFetchAllSuccess,
      onFetchAllError,
      selectedSIV.id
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
        'Success Alert:- Delivery Order Form is Submitted Successfully !',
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

  const userOptions = props.userState.map((item: any) => ({
    id: item.id,
    name: item.fullName,
  }))

  const getSelectedUser = (value: string) =>
    userOptions.find((option: { name: string }) => option.name === value)

  const dataSource: any[] = props.storeissuevocitemstate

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
      title: 'Unit Price',
      dataIndex: 'unitPrice',
      key: 'unitPrice',
    },
  ]

  const validationSchema = Yup.object().shape({
    receivedById: Yup.string().required('Received By  is required !'),
    preparedById: Yup.string().required('Prepared By  is required !'),
    date: Yup.string().required('Date  is required !'),
  })

  const formik = useFormik({
    initialValues: selectedSIV,
    onSubmit: (values) => {
      setIsSubmitting(true)
      values.storeIssueVoucherId = selectedSIV.id
      values.storeKeeperId = selectedSIV.storeKeeperId
      props.createDO(values, onCreateSuccess, onCreateError)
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
        title={'Delivery Order Form'}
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
                      maxWidth: '310px',
                      height: '52px',
                      margin: '7px 10px', // top-right-bottom-left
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
                      disabled={isSubmitting}
                    >
                      {isSubmitting ? 'Submitting...' : 'Submit'}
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
            <Card title="SIV Item Lists">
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
  storeissueconsignerstate:
    state.STOREISSUEVOC_REDUCER.storeissueconsignerstate,
  deliveryorderstate: state.DELIVERYORDER_REDUCER.deliveryorderstate,
  storeissuevocitemstate: state.STOREISSUEVOC_REDUCER.storeissuevocitemstate,
  userState: state.ROLE_MANAGEMENT_REDUCER.userState,
  total: state.STOREISSUEVOC_REDUCER.total,
})

const mapActionsToProps = {
  createDO: actionDelivery.create,
  fetchAllUser: actionUser.GetAll,
  fetchStoreIssueVocItems: actionCreators.fetchStoreIssueVocItems,
}

export default connect(mapStateToProps, mapActionsToProps)(CreateDO as any)
