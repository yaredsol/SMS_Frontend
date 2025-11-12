import React, { useState, useEffect } from 'react'
import { Grid, Button, FormControl, MenuItem } from '@mui/material'
import { Form } from '../../../uicontrols/commonFormControls/Form'
import { makeStyles } from 'tss-react/mui'
import { connect } from 'react-redux'
import Controls from '../../../uicontrols/commonFormControls/Controls'
import { Card, Col, Row, Table } from 'antd'
import { CloseCircleOutlined } from '@ant-design/icons'
import { useFormik } from 'formik'
import Notification from '../../../uicontrols/Notification'
import * as actionCreators from '../../../state/actionCreators/warehouseReqAction'
import { userStorageService } from '../../../shared/service/user-storage-services'
import * as actionUser from '../../../state/actionCreators/roleManagementActions'

interface CONTROL_STATE {
  checkedById: any
  purpose: any
  status: any
  checked: any
}

const initialFieldValues: CONTROL_STATE = {
  checkedById: '',
  purpose: '',
  status: '',
  checked: '',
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
  const [isUpdating, setIsUpdating] = useState(false)
  const [pageSize, setPageSize] = useState(10)
  const [pageNumber, setPageNumber] = useState(5)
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

  const userOptions = props.userState.map((item: any) => ({
    id: item.id,
    name: item.fullName,
  }))

  const getSelectedUser = (value: string) =>
    userOptions.find((option: { name: string }) => option.name === value)

  const dataSource: any[] = props.warehousereqitemstate
  const columnsList: any = [
    {
      title: 'Item Description',
      key: 'purchaseOrderItemName',
      dataIndex: 'purchaseOrderItemName',
      sortDirections: ['descend', 'ascend'],
      sorter: (a: any, b: any) =>
        a.purchaseOrderItemName.localeCompare(b.purchaseOrderItemName),
    },
    {
      title: 'Quantity',
      dataIndex: 'purchaseOrderQuantity',
      key: 'purchaseOrderQuantity',
    },
    {
      title: 'Unit',
      dataIndex: 'purchaseOrderUnit',
      key: 'purchaseOrderUnit',
    },
    {
      title: 'Unit Price',
      dataIndex: 'purchaseOrderUnitPrice',
      key: 'purchaseOrderUnitPrice',
    },
  ]
  const onUpdateSuccess = () => {
    setNotify({
      isOpen: true,
      message:
        'Success Alert:- Warehouse Requisition is Updated successfully !',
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
  // Error callback for missing status field
  const statusError = () => {
    // Show error notification if status is not provided
    setNotify({
      isOpen: true,
      message: 'Failure Alert:- Status is required!',
      type: 'error',
    })

    // Reset updating state
    setIsUpdating(false)
  }
  // Error callback for missing status field
  const chekedStatusError = () => {
    // Show error notification if status is not provided
    setNotify({
      isOpen: true,
      message:
        'Failure Alert:-Please Check the box if you have approved the request !',
      type: 'error',
    })

    // Reset updating state
    setIsUpdating(false)
  }

  // Formik hook for managing form state and submission
  const formik = useFormik({
    initialValues: selectedWarehouse, // Initial form values are based on selectedWarehouse
    onSubmit: (values) => {
      if (
        values.status == 'Pending' &&
        selectedWarehouse.isApprover == true &&
        selectedWarehouse.checked != null
      ) {
        statusError()
      } else {
        setIsUpdating(true) // Set updating state before submission
        if (values.checked == null && selectedWarehouse.isChecker == true) {
          chekedStatusError()
        } else {
          props.updateWarehouseReq(
            selectedWarehouse.id,
            values,
            onUpdateSuccess,
            onUpdateError
          )
        }
      }
    },
  })

  return (
    <div className="insidefrontcontainer">
      <Card
        title={'Update Warehouse Requisition Form'}
        extra={
          <a onClick={props.closeedit}>
            <CloseCircleOutlined translate={undefined} />
          </a>
        }
      >
        <Grid alignItems="left">
          {
            // Render the form if the current user is either an Approver or Authorizer
            (selectedWarehouse.isApprover == true ||
              selectedWarehouse.isChecker == true ||
              selectedWarehouse.isAuthorizer == true) && (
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
                        label="Warehouse Requisition Date"
                        value={selectedWarehouse.date}
                      ></Controls.Input>
                      <Controls.Input
                        disabled
                        variant="outlined"
                        label="Warehouse Requisition Requested By"
                        value={selectedWarehouse.requestedByName}
                      ></Controls.Input>
                      <Controls.Input
                        disabled
                        variant="outlined"
                        label="Warehouse Requisition Authorized By"
                        value={selectedWarehouse.authorizedByName}
                      ></Controls.Input>
                      <Controls.Input
                        disabled
                        variant="outlined"
                        label="Warehouse Requisition Checked By"
                        value={selectedWarehouse.checkedByName}
                      ></Controls.Input>
                      <Controls.Input
                        disabled
                        variant="outlined"
                        label="Warehouse Requisition Purpose"
                        value={selectedWarehouse.purpose}
                      ></Controls.Input>
                      {/* Render the "Checked By" field only if the user is an Authorizer and the 'checkedById' is null */}
                      {selectedWarehouse.status == 'Pending' &&
                        selectedWarehouse.isAuthorizer == true &&
                        selectedWarehouse.checked == null && (
                          <Col xs={24} sm={12} md={12} lg={8}>
                            <Controls.AutocompleteComponent
                              name="checkedById"
                              label="Checked By"
                              value={formik.values.checkedByName || ''}
                              onChange={(value: string) => {
                                // Handle selection change by updating Formik's field value
                                const selectedOption = getSelectedUser(value)
                                formik.setFieldValue(
                                  'checkedById',
                                  selectedOption?.id || ''
                                )
                              }}
                              error={
                                formik.touched.checkedById &&
                                formik.errors.checkedById
                                  ? formik.errors.checkedById
                                  : null
                              }
                              options={userOptions} // List of users for the autocomplete
                              required // Mark the field as required
                            />
                          </Col>
                        )}
                      {/* Render Checked status*/}
                      {selectedWarehouse.status == 'Pending' &&
                        (selectedWarehouse.checked == null ||
                          selectedWarehouse.checked == false) &&
                        selectedWarehouse.checkedById ==
                          userStorageService.getCurrentUser().id && (
                          <Controls.Checkbox
                            variant="outlined"
                            label="Checked"
                            checked={formik.values.checked === true} // Ensure it defaults to false if not selected
                            {...formik.getFieldProps('checked')}
                            error={
                              formik.touched.checked && formik.errors.checked
                                ? formik.errors.checked
                                : null
                            } // Display error if exists
                          />
                        )}
                      {selectedWarehouse.checked != null &&
                        formik.values.checked == true &&
                        selectedWarehouse.isApprover == true &&
                        selectedWarehouse.status == 'Pending' && (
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
                        )}
                    </Row>
                  </Grid>
                </Grid>

                {/* Render the buttons only if the status of the selected SIV is 'Pending' */}
                {selectedWarehouse.status == 'Pending' &&
                  (selectedWarehouse.isApprover == true ||
                    (selectedWarehouse.isChecker == true &&
                      (selectedWarehouse.checked == false ||
                        selectedWarehouse.checked == null)) ||
                    (selectedWarehouse.isAuthorizer == true &&
                      (selectedWarehouse.checked == false ||
                        selectedWarehouse.checked == null))) && (
                    <Grid item xs={6} className="buttonholderform">
                      <>
                        {/* Submit button for updating SIV */}
                        <Button
                          variant="contained"
                          color="primary"
                          type="submit"
                          className={classes.smMargin}
                          disabled={isUpdating} // Disable the button while updating
                        >
                          {isUpdating ? 'Updating...' : 'Update'}
                        </Button>
                      </>
                    </Grid>
                  )}
              </Form>
            )
          }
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
  warehousereqstate: state.WAREHOUSEREQ_REDUCER.warehousereqstate,
  warehousereqitemstate: state.WAREHOUSEREQ_REDUCER.warehousereqitemstate,
  userState: state.ROLE_MANAGEMENT_REDUCER.userState,
})

const mapActionsToProps = {
  updateWarehouseReq: actionCreators.update,
  fetchWarehouseReqItems: actionCreators.fetchWarehouseReqItems,
  fetchAllUser: actionUser.GetAll,
}

export default connect(
  mapStateToProps,
  mapActionsToProps
)(EditWarehouseReq as any)
