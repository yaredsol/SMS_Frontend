import React, { useState, useEffect } from 'react'
import { Grid, Button, FormControl, MenuItem } from '@mui/material'
import { Form } from '../../../uicontrols/commonFormControls/Form'
import { makeStyles } from 'tss-react/mui'
import { connect } from 'react-redux'
import Controls from '../../../uicontrols/commonFormControls/Controls'
import { Card, Col, Row, Table } from 'antd'
import { CloseCircleOutlined } from '@ant-design/icons'
import { useFormik } from 'formik'
import * as Yup from 'yup'
import Notification from '../../../uicontrols/Notification'
import * as actionCreators from '../../../state/actionCreators/warehouseReqAction'
import { CollectionQuery } from '../../../shared/collection-query/collection.model'

interface CONTROL_STATE {
  requestedBy: any
  checkedBy: any
  purpose: any
  date: any
  status: any
}

const initialFieldValues: CONTROL_STATE = {
  requestedBy: '',
  checkedBy: '',
  purpose: '',
  date: '',
  status: '',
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

const EditWarehouseReq = ({ ...props }) => {
  const [viewMode, setViewMode] = useState('new')
  const [selectedWarehouse, setselectedWarehouse] = useState<any>(
    props.selectedWarehouse
  )
  const { classes, cx } = useStyles({})
  const { className } = props
  const [isLoading, setIsLoading] = useState(false)
  const [pageSize, setPageSize] = useState(10)
  const [pageNumber, setPageNumber] = useState(5)
  const [request, setRequest] = useState<CollectionQuery>({
    pageNumber: 1,
    pageSize: 5,
    filters: [],
  })
  useEffect(() => {
    setViewMode(props.viewMode)
    setselectedWarehouse(props.selectedWarehouse)
    if (props.viewMode === 'new') {
      formik.resetForm({
        values: initialFieldValues,
      })
    }
  }, [props.viewMode, props.selectedWarehouse])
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

  const dataSource: any[] = props.warehousereqitemstate
  const columnsList: any = [
    {
      title: 'Item Description',
      key: 'consignorItemName',
      dataIndex: 'consignorItemName',
      sortDirections: ['descend', 'ascend'],
      sorter: (a: any, b: any) =>
        a.consignorItemName.localeCompare(b.consignorItemName),
    },
    {
      title: 'Quantity',
      dataIndex: 'consignorQuantity',
      key: 'consignorQuantity',
    },
    {
      title: 'Unit',
      dataIndex: 'consignorUnit',
      key: 'consignorUnit',
    },
    {
      title: 'Unit Price',
      dataIndex: 'consignorUnitPrice',
      key: 'consignorUnitPrice',
    },
    {
      title: 'Retail Unit Price',
      dataIndex: 'consignorRetailUnitPrice',
      key: 'consignorRetailUnitPrice',
    },
  ]
  const onUpdateSuccess = () => {
    setNotify({
      isOpen: true,
      message: 'Success Alert:- Warehouse is Updated successfully !',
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
  const onCreateSuccess = () => {
    setNotify({
      isOpen: true,
      message: 'Success Alert:- Warehouse is Created Successfully !',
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

  const validationSchema = Yup.object().shape({
    status: Yup.string().required('Warehouse Req Status is required !'),
  })

  const formik = useFormik({
    initialValues: selectedWarehouse,
    onSubmit: (values) => {
      props.updateWarehouseReq(
        selectedWarehouse.id,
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
        title={'Update Warehouse Req Form'}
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
                  <Controls.Input
                    disabled
                    variant="outlined"
                    label="Warehouse Req Date"
                    value={selectedWarehouse.date}
                  ></Controls.Input>

                  <Controls.Input
                    disabled
                    variant="outlined"
                    label="Warehouse Requested By"
                    value={selectedWarehouse.requestedBy}
                  ></Controls.Input>
                  <Controls.Input
                    disabled
                    variant="outlined"
                    label="Warehouse Checked By"
                    value={selectedWarehouse.checkedBy}
                  ></Controls.Input>

                  <Controls.Input
                    disabled
                    variant="outlined"
                    label="Warehouse Purpose"
                    value={selectedWarehouse.purpose}
                  ></Controls.Input>

                  {/* <Controls.Input
                                        variant="outlined"
                                        label="Warehouse Req ApprovedBy"
                                        required
                                        {...formik.getFieldProps("approvedBy")}
                                        error={
                                            formik.touched.approvedBy && formik.errors.approvedBy
                                                ? formik.errors.approvedBy
                                                : ""
                                        }
                                    ></Controls.Input> */}

                  <FormControl
                    style={{ width: 200, marginTop: 5, marginLeft: 13 }}
                    variant="outlined"
                    className="selectbox"
                  >
                    <Controls.Input
                      id="status"
                      label="Status"
                      select
                      {...formik.getFieldProps('status')}
                      error={
                        formik.touched.status && formik.errors.status
                          ? formik.errors.status
                          : ''
                      }
                    >
                      <MenuItem value="Accepted">Accept</MenuItem>
                      <MenuItem value="Rejected">Reject</MenuItem>
                    </Controls.Input>
                  </FormControl>
                </Row>
              </Grid>
            </Grid>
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
          </Form>
        </Grid>
      </Card>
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
      <Notification notify={notify} setNotify={setNotify} />
    </div>
  )
}

const mapStateToProps = (state: any) => ({
  warehousereqconsignorstate:
    state.WAREHOUSEREQ_REDUCER.warehousereqconsignorstate,
  warehousereqitemstate: state.WAREHOUSEREQ_REDUCER.warehousereqitemstate,
})

const mapActionsToProps = {
  updateWarehouseReq: actionCreators.update,
  fetchWarehouseReqItems: actionCreators.fetchWarehouseReqItems,
}

export default connect(
  mapStateToProps,
  mapActionsToProps
)(EditWarehouseReq as any)
