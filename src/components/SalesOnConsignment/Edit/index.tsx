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
import { Card, Space, Table, DatePicker } from 'antd'
import { CloseCircleOutlined } from '@ant-design/icons'
import { useFormik } from 'formik'
import * as Yup from 'yup'
import Notification from '../../../uicontrols/Notification'
import * as actionCreators from '../../../state/actionCreators/salesConRetAction'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faEdit, faInfo } from '@fortawesome/free-solid-svg-icons'
import { userStorageService } from '../../../shared/service/user-storage-services'
import { CollectionQuery } from '../../../shared/collection-query/collection.model'
import AddSalesOnConsignmentList from '../AddSalesOnConsignmentList'
import dayjs from 'dayjs'

interface CONTROL_STATE {
  sCRListValues: any
  consignee: any
  date: any
  total: any
  deliveredBy: string
  receivedBy: string
}

const initialFieldValues: CONTROL_STATE = {
  sCRListValues: '',
  consignee: '',
  date: '',
  total: '',
  deliveredBy: '',
  receivedBy: '',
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

const EditSalesOnConsignment = ({ ...props }) => {
  const [viewMode, setViewMode] = useState('edit')
  const [viewModeList, setViewModeList] = useState('list')
  const [selectedSalesOnConsignment, setselectedSalesOnConsignment] =
    useState<any>(props.selectedSalesOnConsignment)
  const [selectedSalesOnConsignmentList, setselectedSalesOnConsignmentList] =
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
    setselectedSalesOnConsignment(props.selectedSalesOnConsignment)
    if (props.viewMode === 'new') {
      formik.resetForm({
        values: initialFieldValues,
      })
    }
  }, [props.viewMode, props.selectedSalesOnConsignment])

  const onFetchAllSuccess = () => {
    setIsLoading(false)
  }

  const onFetchAllError = () => {
    setIsLoading(false)
  }
  useEffect(() => {
    setIsLoading(true)
    props.fetchAllSalesOnConsignmentList(
      onFetchAllSuccess,
      onFetchAllError,
      selectedSalesOnConsignment.id
    )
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
      sortDirections: ['descend', 'ascend'],
      sorter: (a: any, b: any) => a.quantity.localeCompare(b.quantity),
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
            {record.createdBy == userStorageService.getCurrentUser().id &&
              userStorageService.currentUserPermission(
                'Update Sales On Consignment'
              ) && (
                <Tooltip title="Edit">
                  <IconButton
                    onClick={() => {
                      setselectedSalesOnConsignmentList(record)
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
  const onUpdateSuccess = () => {
    setNotify({
      isOpen: true,
      message: 'Success Alert:- Sales On Consignment is Updated successfully !',
      type: 'primary',
    })
    setTimeout(() => {
      props.closeedit()
    }, 2000)
  }

  const onUpdateError = (action: any) => {
    setNotify({
      isOpen: true,
      message: action,
      type: 'error',
    })
  }

  const validationSchema = Yup.object().shape({
    receivedFrom: Yup.string().required('Received From is required !'),
  })

  const formik = useFormik({
    initialValues: selectedSalesOnConsignment,
    onSubmit: (values) => {
      props.updateSalesOnConsignment(
        selectedSalesOnConsignment.id,
        values,
        onUpdateSuccess,
        onUpdateError
      )
    },
    validationSchema: validationSchema,
  })

  const onReset = () => {
    formik.resetForm({
      values: initialFieldValues,
    })
  }

  return (
    <div className="insidefrontcontainer">
      <Card
        title={'Update Sales On Consignment'}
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
                <Controls.Input
                  variant="outlined"
                  label="Consignee"
                  required
                  {...formik.getFieldProps('consignee')}
                  error={
                    formik.touched.receivedFrom && formik.errors.consignee
                      ? formik.errors.consignee
                      : ''
                  }
                ></Controls.Input>

                <DatePicker
                  format="YYYY-MM-DD"
                  required
                  placeholder="Date"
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
                    width: '290px',
                    height: '52px',
                    margin: ' 7px 10px',
                  }}
                  //top, right, bottom,left
                />
                {formik.touched.date && formik.errors.date && (
                  <div style={{ color: 'red' }}>
                    {typeof formik.errors.date === 'string'
                      ? formik.errors.date
                      : 'Invalid input'}
                  </div>
                )}
                <Controls.Input
                  variant="outlined"
                  label="Delivered By"
                  multiline
                  {...formik.getFieldProps('deliveredBy')}
                  error={
                    formik.touched.approvedBy && formik.errors.approvedBy
                      ? formik.errors.approvedBy
                      : ''
                  }
                ></Controls.Input>
                <Controls.Input
                  variant="outlined"
                  label="Received By"
                  multiline
                  {...formik.getFieldProps('receivedBy')}
                  error={
                    formik.touched.receivedBy && formik.errors.receivedBy
                      ? formik.errors.receivedBy
                      : ''
                  }
                ></Controls.Input>

                <Grid item xs={6} className="buttonholderform">
                  <>
                    <Button
                      variant="contained"
                      color="primary"
                      type="submit"
                      className={classes.smMargin}
                    >
                      Update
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
            <Card title="Sales On Consignment Lists">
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
            <AddSalesOnConsignmentList
              //@ts-ignore
              closeedit={() => setViewModeList('list')}
              viewModeList={viewModeList}
              selectedSalesOnConsignmentList={selectedSalesOnConsignmentList}
              selectedSalesOnConsignment={selectedSalesOnConsignment}
            />
          </div>
        )}
        {viewModeList === 'edit' && (
          <div style={{ width: '100%' }}>
            <AddSalesOnConsignmentList
              //@ts-ignore
              closeedit={() => setViewModeList('list')}
              viewModeList={viewModeList}
              selectedSalesOnConsignmentList={selectedSalesOnConsignmentList}
              selectedSalesOnConsignment={selectedSalesOnConsignment}
            />
          </div>
        )}
      </Card>
      <Notification notify={notify} setNotify={setNotify} />
    </div>
  )
}

const mapStateToProps = (state: any) => ({
  salesonconsignmentstate:
    state.SELS_ON_CONSIGNMENT_REDUCER.salesonconsignmentstate,
  salesonconsignmentstateliststate:
    state.SELS_ON_CONSIGNMENT_REDUCER.salesonconsignmentstateliststate,
  itemnamestate: state.ITEM_REDUCER.itemnamestate,
  total: state.SELS_ON_CONSIGNMENT_REDUCER.total,
})

const mapActionsToProps = {
  createSalesOnConsignment: actionCreators.create,
  updateSalesOnConsignment: actionCreators.update,
  fetchAllSalesOnConsignmentList: actionCreators.fetchAllSalesOnConsignmentList,
}

export default connect(
  mapStateToProps,
  mapActionsToProps
)(EditSalesOnConsignment as any)
