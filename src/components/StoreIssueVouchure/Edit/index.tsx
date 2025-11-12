import React, { useState, useEffect } from 'react'
import { Grid, Button, FormControl, MenuItem } from '@mui/material'
import { Form } from '../../../uicontrols/commonFormControls/Form'
import { makeStyles } from 'tss-react/mui'
import { connect } from 'react-redux'
import Controls from '../../../uicontrols/commonFormControls/Controls'
import { Card, Col, Row, Table } from 'antd'
import { CloseCircleOutlined } from '@ant-design/icons'
import { useFormik } from 'formik'
import * as actionUser from '../../../state/actionCreators/roleManagementActions'
import Notification from '../../../uicontrols/Notification'
import * as actionCreators from '../../../state/actionCreators/storeIssueVocAction'
import { userStorageService } from '../../../shared/service/user-storage-services'

interface CONTROL_STATE {
  requestedByName: any
  preparedByName: any
  date: any
  status: any
  storeKeeperName: any
  receivedByName: any
  storeKepperConfirmation: any
  checked: any
  checkedById: any
}

const initialFieldValues: CONTROL_STATE = {
  requestedByName: '',
  preparedByName: '',
  date: '',
  status: '',
  storeKeeperName: '',
  receivedByName: '',
  storeKepperConfirmation: '',
  checked: '',
  checkedById: '',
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

const EditSIV = ({ ...props }) => {
  const [viewMode, setViewMode] = useState('new')
  const [selectedSIV, setselectedSIV] = useState<any>(props.selectedSIV)
  const { classes, cx } = useStyles({})
  const { className } = props
  const [isLoading, setIsLoading] = useState(false)
  const [isSendLoading, setIsSendLoading] = useState(false)
  const [pageSize, setPageSize] = useState(10)
  const [pageNumber, setPageNumber] = useState(5)
  const [isUpdating, setIsUpdating] = useState(false)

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
      sortDirections: ['descend', 'ascend'],
      sorter: (a: any, b: any) => a.unit.localeCompare(b.unit),
    },
    {
      title: 'Unit Price',
      dataIndex: 'unitPrice',
      key: 'unitPrice',
    },
  ]
  const onUpdateSuccess = () => {
    setNotify({
      isOpen: true,
      message: 'Success Alert:- SIV is Updated successfully !',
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
    initialValues: selectedSIV, // Initial form values are based on selectedSIV
    onSubmit: (values) => {
      if (
        values.status == 'Pending' &&
        selectedSIV.isApprover == true &&
        selectedSIV.checked != null
      ) {
        statusError()
      } else {
        setIsUpdating(true) // Set updating state before submission
        if (values.checked == null && selectedSIV.isChecker == true) {
          chekedStatusError()
        } else {
          props.updateSIV(
            selectedSIV.id,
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
        title={'Update SIV Form'}
        extra={
          <a onClick={props.closeedit}>
            <CloseCircleOutlined translate={undefined} />
          </a>
        }
      >
        <Grid alignItems="left">
          {
            // Render the form if the current user is either an Approver or Authorizer
            (selectedSIV.isApprover == true ||
              selectedSIV.isChecker == true ||
              selectedSIV.isAuthorizer == true) && (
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
                        label="SIV Requested By"
                        value={selectedSIV.requestedByName}
                      ></Controls.Input>
                      <Controls.Input
                        disabled
                        variant="outlined"
                        label="SIV Req Date"
                        value={selectedSIV.date}
                      ></Controls.Input>
                      <Controls.Input
                        disabled
                        variant="outlined"
                        label="Store Keeper"
                        value={selectedSIV.storeKeeperName}
                      ></Controls.Input>
                      <Controls.Input
                        disabled
                        variant="outlined"
                        label="SIV Prepared By"
                        value={selectedSIV.preparedByName}
                      ></Controls.Input>

                      <Controls.Input
                        disabled
                        variant="outlined"
                        label="SIV Recieved By"
                        value={
                          selectedSIV.storeKepperConfirmation != false
                            ? selectedSIV.receivedByName
                            : ''
                        }
                      />
                      {/* Render the "Checked By" field only if the user is an Authorizer and the 'checkedById' is null */}
                      {selectedSIV.isAuthorizer == true &&
                        selectedSIV.checked == null && (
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
                      {selectedSIV.status == 'Pending' &&
                        (selectedSIV.checked == null ||
                          selectedSIV.checked == false) &&
                        selectedSIV.checkedById ==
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
                      {selectedSIV.checked != null &&
                        formik.values.checked == true &&
                        selectedSIV.isApprover == true &&
                        selectedSIV.status == 'Pending' && (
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
                      {/* Render status dropdown if the status of SIV is 'Pending' */}
                      {selectedSIV.status == 'Accepted' &&
                        selectedSIV.receivedById ==
                          userStorageService.getCurrentUser().id &&
                        selectedSIV.storeKepperConfirmation == false && (
                          <Controls.Checkbox
                            variant="outlined"
                            label="Recieved"
                            checked={
                              formik.values.storeKepperConfirmation === true
                            } // Ensure it defaults to false if not selected
                            {...formik.getFieldProps('storeKepperConfirmation')}
                            error={
                              formik.touched.storeKepperConfirmation &&
                              formik.errors.storeKepperConfirmation
                                ? formik.errors.storeKepperConfirmation
                                : null
                            } // Display error if exists
                          />
                        )}
                    </Row>
                  </Grid>
                </Grid>
                {/* Render the buttons only if the status of the selected SIV is 'Pending' */}
                {((selectedSIV.status == 'Pending' &&
                  (selectedSIV.isApprover == true ||
                    (selectedSIV.isChecker == true &&
                      (selectedSIV.checked == false ||
                        selectedSIV.checked == null)) ||
                    (selectedSIV.isAuthorizer == true &&
                      (selectedSIV.checked == false ||
                        selectedSIV.checked == null)))) ||
                  (selectedSIV.status == 'Accepted' &&
                    selectedSIV.receivedById ==
                      userStorageService.getCurrentUser().id &&
                    selectedSIV.storeKepperConfirmation == false)) && (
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
        <Card title="SIV Requisition Item Lists">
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
  storeissuevocstate: state.STOREISSUEVOC_REDUCER.storeissuevocstate,
  storeissuevocitemstate: state.STOREISSUEVOC_REDUCER.storeissuevocitemstate,
  userState: state.ROLE_MANAGEMENT_REDUCER.userState,
})

const mapActionsToProps = {
  updateSIV: actionCreators.update,
  fetchStoreIssueVocItems: actionCreators.fetchStoreIssueVocItems,
  fetchAllUser: actionUser.GetAll,
}

export default connect(mapStateToProps, mapActionsToProps)(EditSIV as any)
