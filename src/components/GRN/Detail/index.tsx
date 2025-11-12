import React, { useEffect, useRef, useState } from 'react'
import { Grid, Button, FormControl, MenuItem } from '@mui/material'
import { Form } from '../../../uicontrols/commonFormControls/Form'
import Notification from '../../../uicontrols/Notification'
import { connect } from 'react-redux'
import Controls from '../../../uicontrols/commonFormControls/Controls'
import { Card, Table, Col, Space, Row } from 'antd'
import { CloseCircleOutlined } from '@ant-design/icons'
import { useFormik } from 'formik'
import { makeStyles } from 'tss-react/mui'
import { useReactToPrint } from 'react-to-print'
import * as actionCreators from '../../../state/actionCreators/grnAction'
import * as actionCompany from '../../../state/actionCreators/companyAction'
import * as actionUser from '../../../state/actionCreators/roleManagementActions'
import './GRNHeader.css'
import { appUrl } from '../../../AppURI'
import * as Yup from 'yup'
import { userStorageService } from '../../../shared/service/user-storage-services'

interface CONTROL_STATE {
  receivedFromId: string
  deliveredBy: string
  purchaseRequisitionName: string
  receivedName: string
  status: any
  date: any
  unitPrice: any
  quantity: any
  totalPrice: any
  requisionNo: any
  storeKepperConfirmation: any
  checkedById: any
  checked: any
  comment: any
  received: any
}

const initialFieldValues: CONTROL_STATE = {
  receivedFromId: '',
  deliveredBy: '',
  purchaseRequisitionName: '',
  receivedName: '',
  unitPrice: '',
  quantity: '',
  totalPrice: '',
  status: '',
  date: '',
  requisionNo: '',
  storeKepperConfirmation: '',
  checkedById: '',
  received: '',
  checked: false,
  comment: '',
}

interface RowProps {
  children: React.ReactNode // Explicitly type children
  [key: string]: any // Allow other props (like rest props)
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

const DetailGRN = ({ ...props }) => {
  const [selectedGRN, setselectedGRN] = useState<any>(props.selectedGRN)
  const [isLoading, setIsLoading] = useState(false)
  const { classes, cx } = useStyles({})
  const { className } = props
  const [isUpdating, setIsUpdating] = useState(false)
  const [storeKepperConfirmation, setStoreKepperConfirmation] = useState(false)
  const [viewMode, setViewMode] = useState('detail')
  const [resetKey, setResetKey] = React.useState(0)

  const onFetchAllSuccess = () => {
    setIsLoading(false)
  }

  const onFetchAllError = () => {
    setIsLoading(false)
  }
  useEffect(() => {
    setIsLoading(true)
    props.fetchAllGRNList(onFetchAllSuccess, onFetchAllError, selectedGRN.id)
  }, [])

  useEffect(() => {
    props.fetchCompany()
  }, [])

  const GRNPrintAction = () => {
    GRNPrint()
  }
  useEffect(() => {
    props.fetchAllUser()
  }, [])

  const userOptions = Array.isArray(props.userState)
    ? props.userState.map((item: any) => ({
        id: item.id,
        name: item.fullName,
      }))
    : [] // Empty array in case userState is not an array

  const getSelectedUser = (value: string) =>
    userOptions.find((option: { name: string }) => option.name === value)

  const companyOptions = props.companynamestate.map((item: any) => ({
    id: item.id,
    name: item.name,
    logo: item.logo,
  }))

  const componentRef = useRef<HTMLTableElement | null>(null)
  const GRNPrint = useReactToPrint({
    content: () => componentRef.current,
    documentTitle: 'GRN of KDH Engineering PLC',
  })

  const dataSource: any[] = props.grnliststate
  const columnsList: any = [
    {
      title: 'No.',
      dataIndex: 'number',
      render: (_: any, __: any, index: number) => index + 1, // Generates sequential numbers starting from 1
    },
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
      title: 'Unit Price',
      dataIndex: 'unitPrice',
      key: 'unitPrice',
    },
    {
      title: 'Total Price',
      dataIndex: 'totalPrice',
      key: 'totalPrice',
    },
    {
      title: 'Remarks',
      dataIndex: '',
      width: 250,
    },
  ]
  // Notification state for success/error messages
  const [notify, setNotify] = useState({
    isOpen: false,
    message: '',
    type: '',
  })

  // Effect hook to sync props and initialize form on view mode change
  useEffect(() => {
    // Set view mode and selected GRN (Goods Receipt Note) based on props
    setViewMode(props.viewMode)
    setselectedGRN(props.selectedGRN)

    // If the view mode is 'new', reset the form to initial field values
    if (props.viewMode === 'new') {
      formik.resetForm({
        values: initialFieldValues,
      })
    }
  }, [props.viewMode, props.selectedGRN])

  // Success callback after GRN update
  const onUpdateSuccess = () => {
    // Display success notification
    setNotify({
      isOpen: true,
      message: 'Success Alert:- Good Receive Note is Updated successfully!',
      type: 'primary',
    })

    // Close the edit modal after 2 seconds
    setTimeout(() => {
      window.location.reload()
      props.closeedit()
    }, 2000)

    // Reset updating state
    setIsUpdating(false)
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
  const receivedError = () => {
    // Show error notification if status is not provided
    setNotify({
      isOpen: true,
      message:
        'Failure Alert:-Please Check the box if you have received the request!',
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
        'Failure Alert:-Please Check the box if you have approved the request or give a comment!',
      type: 'error',
    })

    // Reset updating state
    setIsUpdating(false)
  }

  // Error callback for general update error
  const onUpdateError = (action: any) => {
    // Display error message passed from action
    setNotify({
      isOpen: true,
      message: action,
      type: 'error',
    })

    // Reset updating state
    setIsUpdating(false)
  }
  const checkedByError = () => {
    setNotify({
      isOpen: true,
      message: 'Failure Alert:- Please assign a checker!',
      type: 'error',
    })
    setTimeout(() => {}, 2000)
    setIsUpdating(false)
  }
  // Formik hook for managing form state and submission
  const formik = useFormik({
    initialValues: selectedGRN, // Initial form values are based on selectedGRN
    onSubmit: (values) => {
      if (
        values.status == 'Pending' &&
        selectedGRN.isApprover == true &&
        selectedGRN.checked != null
      ) {
        statusError()
      } else {
        if (
          values.status == 'Accepted' &&
          (values.checkedById == null || values.checkedById == '') &&
          selectedGRN.isApprover == true
        ) {
          values.authorizedById = userStorageService.getCurrentUser().id
        }
        if (
          values.status == 'Pending' &&
          (values.checkedById == null || values.checkedById == '') &&
          selectedGRN.isAuthorizer == true
        ) {
          checkedByError()
        } else {
          if (
            selectedGRN.status == 'Accepted' &&
            formik.values.storeKepperConfirmation == false
          ) {
            receivedError()
          } else {
            setIsUpdating(true) // Set updating state before submission
            if (
              values.checked == null &&
              selectedGRN.isChecker == true &&
              values.comment == null
            ) {
              chekedStatusError()
            } else {
              props.updateGRN(
                selectedGRN.id,
                values,
                onUpdateSuccess,
                onUpdateError
              )
            }
          }
        }
      }
    },
  })

  return (
    <div className="insidefrontcontainer">
      <Card
        extra={
          <a onClick={props.closeedit}>
            <CloseCircleOutlined translate={undefined} />
          </a>
        }
      >
        {
          // Render the "Print" button only if the status of the selected GRN is 'Accepted'
          selectedGRN.status == 'Accepted' && (
            <Grid container justifyContent="flex-end">
              <Button size="small" variant="contained" onClick={GRNPrintAction}>
                Print
              </Button>
            </Grid>
          )
        }

        {
          // Render the form if the current user is either an Approver or Authorizer
          (selectedGRN.isApprover == true ||
            selectedGRN.isChecker == true ||
            selectedGRN.isAuthorizer == true ||
            selectedGRN.receivedById ==
              userStorageService.getCurrentUser().id) && (
            <Form
              autoComplete="off" // Prevent browser auto-completion
              noValidate // Disable HTML5 validation
              className={cx(classes.root, className)} // Combine custom styles
              onSubmit={formik.handleSubmit} // Form submission handled by Formik
            >
              <Grid container>
                <Grid item xs={12}>
                  <Row gutter={[16, 16]}>
                    {' '}
                    {/* Render Supplier Name field if not null */}
                    {selectedGRN.receivedName != null && (
                      <Controls.Input
                        disabled // Disable input for display only
                        variant="outlined"
                        label="Supplier Name"
                        value={selectedGRN.receivedName}
                      />
                    )}
                    {/* Render Purchase Requisition Name field if not null */}
                    {selectedGRN.purchaseRequisitionName != null && (
                      <Controls.Input
                        disabled
                        variant="outlined"
                        label="Purchase Requisition Name"
                        value={selectedGRN.purchaseRequisitionName}
                      />
                    )}
                    {selectedGRN.checkedByName != null && (
                      <Controls.Input
                        disabled
                        variant="outlined"
                        label="Checked By"
                        value={selectedGRN.checkedByName}
                      ></Controls.Input>
                    )}
                    {/* Render other static fields */}
                    <Controls.Input
                      disabled
                      variant="outlined"
                      label="Delivered By"
                      value={selectedGRN.deliveredByName}
                    />
                    <Controls.Input
                      disabled
                      variant="outlined"
                      label="Received By"
                      value={
                        selectedGRN.storeKepperConfirmation != false
                          ? selectedGRN.receivedByName
                          : ''
                      }
                    />
                    <Controls.Input
                      disabled
                      variant="outlined"
                      label="Requistion No"
                      value={selectedGRN.purchaseRequisitionName}
                    />
                    <Controls.Input
                      disabled
                      variant="outlined"
                      label="Date"
                      value={selectedGRN.date}
                    />
                    {/* Render the "Checked By" field only if the user is an Authorizer and the 'checkedById' is null */}
                    {selectedGRN.status == 'Pending' &&
                      selectedGRN.isAuthorizer == true &&
                      (selectedGRN.checked == false ||
                        selectedGRN.checked == null) &&
                      selectedGRN.checkedById == null && (
                        <Col xs={24} sm={12} md={12} lg={8}>
                          <Controls.AutocompleteComponent
                            key={resetKey} // Key to force re-render when resetKey changes
                            name="checkedById"
                            label="Assigned Checker"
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
                    {selectedGRN.status == 'Pending' &&
                      (selectedGRN.checked == null ||
                        selectedGRN.checked == false) &&
                      selectedGRN.checkedById ==
                        userStorageService.getCurrentUser().id && (
                        <>
                          <Controls.Input
                            variant="outlined"
                            label="Comment"
                            multiline
                            {...formik.getFieldProps('comment')}
                            error={
                              formik.touched.comment && formik.errors.comment
                                ? formik.errors.comment
                                : ''
                            }
                          />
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
                        </>
                      )}
                    {selectedGRN.status == 'Pending' &&
                      (selectedGRN.isChecker == true ||
                        selectedGRN.isAuthorizer == true ||
                        selectedGRN.isApprover == true) && (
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
                    {/* Render status dropdown if the status of GRN is 'Pending' */}
                    {selectedGRN.status == 'Accepted' &&
                      selectedGRN.receivedById ==
                        userStorageService.getCurrentUser().id &&
                      selectedGRN.storeKepperConfirmation == false && (
                        <Controls.Checkbox
                          variant="outlined"
                          label="Received"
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

              {/* Render the buttons only if the status of the selected GRN is 'Pending' */}
              {((selectedGRN.status == 'Pending' &&
                (selectedGRN.isApprover == true ||
                  selectedGRN.isChecker == true ||
                  selectedGRN.isAuthorizer == true)) ||
                (selectedGRN.status == 'Accepted' &&
                  selectedGRN.receivedById ==
                    userStorageService.getCurrentUser().id &&
                  selectedGRN.storeKepperConfirmation == false)) && (
                <Grid item xs={6} className="buttonholderform">
                  <>
                    {/* Submit button for updating GRN */}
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

        <div ref={componentRef}>
          {/* Wrapper container for the whole GRN (Good Receiving Note) content */}
          <Grid item xs={12}>
            {/* Main content container with some margin for spacing */}
            <div style={{ margin: '5%' }}>
              {/* Grid container with small spacing between elements */}
              <Grid container spacing={1}>
                <Grid item xs={12}>
                  {/* Section to display the company logo and information */}
                  <div className="grn-container">
                    <table className="grn-table">
                      <tbody>
                        {/* Top Row: Display Company Logo and Name */}
                        <tr>
                          {/* Loop through the company options to display logo and name */}
                          {companyOptions.map((company: any) => (
                            <>
                              {/* Company logo with a row span of 3 rows */}
                              <td rowSpan={3} className="logo-section">
                                <img
                                  alt="Logo Image"
                                  style={{
                                    width: '100%',
                                    maxWidth: 150,
                                    maxHeight: 50,
                                    height: 50,
                                  }} // Size of the logo image
                                  src={
                                    appUrl +
                                    `Clients/download-file?filePath=${company.logo.filePath}`
                                  }
                                />
                              </td>

                              {/* Company name displayed across 2 columns */}
                              <td className="company-name" colSpan={2}>
                                {company.name}
                              </td>
                            </>
                          ))}

                          {/* Form number displayed on the right side of the top row */}
                          <td className="form-no">FORM NO: KDH-011</td>
                        </tr>

                        {/* Middle Row: Title of the form */}
                        <tr>
                          <td className="grn-title" colSpan={3}>
                            GOOD RECEIVING NOTE (GRN)
                          </td>
                        </tr>

                        {/* Bottom Row: Amharic title for the form */}
                        <tr>
                          <td className="amharic-title" colSpan={3}>
                            የእቃ መረከቢያ ሰነድ{' '}
                            {/* Translation: Goods Receiving Note */}
                          </td>
                        </tr>
                      </tbody>
                    </table>
                  </div>

                  {/* Information section displayed below the table with received details */}
                  <div
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      marginTop: '30px',
                      marginBottom: '30px',
                    }}
                  >
                    {/* Received From information (either the received name or purchase requisition name) */}
                    <span>
                      Received From:{' '}
                      <u>
                        {selectedGRN.receivedName != null
                          ? selectedGRN.receivedName
                          : selectedGRN.purchaseRequisitionName}
                      </u>
                    </span>

                    {/* Date of receiving */}
                    <span>
                      Date:<u>{selectedGRN.date}</u>
                    </span>

                    {/* GRN ID */}
                    <span>No: {selectedGRN.id}</span>
                  </div>

                  {/* Grid to display the actual table of the GRN items */}
                  <Grid item xs={12}>
                    <Grid item xs={12}>
                      <div>
                        {/* Table displaying the list of GRN items */}
                        <Table
                          loading={isLoading} // Show loading state when data is loading
                          rowKey={(obj) => obj.id} // Key for each row (based on GRN item ID)
                          size="small" // Use small size for the table
                          dataSource={dataSource} // Data to populate the table
                          columns={columnsList} // List of table columns
                          pagination={false} // Disable pagination for this table
                          components={{
                            // Custom row styling for each table row
                            body: {
                              row: ({ children, ...rest }: RowProps) => (
                                <tr
                                  {...rest}
                                  style={{
                                    height: '0.2px',
                                    border: '0.1px solid #000', // Border for each row
                                  }}
                                >
                                  {/* Custom cell styling for each cell in the row */}
                                  {React.Children.map(children, (child) => (
                                    <td
                                      style={{
                                        padding: '0.1px 1px', // Adjust padding
                                        border: '0.1px solid #000', // Border for each cell
                                        fontSize: '0.8em', // Smaller font size for readability
                                      }}
                                    >
                                      {child}
                                    </td>
                                  ))}
                                </tr>
                              ),
                            },
                          }}
                        />
                        {/* Section displaying additional information at the bottom */}
                        <div
                          style={{
                            display: 'flex',
                            justifyContent: 'space-between',
                            marginTop: '30px',
                          }}
                        >
                          {/* Requisition Number */}
                          <span>
                            Requistion No: <u>{selectedGRN.requisionNo}</u>
                          </span>

                          {/* Approved By information */}
                          <span>
                            Approved By: <u>{selectedGRN.approvedByName}</u>
                          </span>
                        </div>

                        {/* Delivery and receiving details */}
                        <div
                          style={{
                            display: 'flex',
                            justifyContent: 'space-between',
                            marginTop: '30px',
                          }}
                        >
                          {/* Delivered By information */}
                          <span>
                            Delivered By: <u>{selectedGRN.deliveredByName}</u>
                          </span>

                          {/* Received By information */}
                          <span>
                            Received By:
                            {selectedGRN.approvedByName != null &&
                              selectedGRN.storeKepperConfirmation != false && (
                                <u>{selectedGRN.receivedByName}</u>
                              )}
                          </span>
                        </div>

                        <div
                          style={{
                            display: 'flex',
                            justifyContent: 'space-between',
                            marginTop: '30px',
                          }}
                        >
                          <span>
                            Authorized By:{' '}
                            {selectedGRN.authorizedByName != null &&
                              (selectedGRN.status == 'Accepted' ||
                                selectedGRN.checkedByName != null) && (
                                <u>{selectedGRN.authorizedByName}</u>
                              )}
                          </span>

                          {selectedGRN.checkedByName != null &&
                            selectedGRN.checked != null && (
                              <span>
                                Checked By:
                                <u>{selectedGRN.checkedByName}</u>
                              </span>
                            )}
                        </div>
                        {/* Distribution information for the GRN */}
                        <div
                          style={{
                            display: 'flex',
                            justifyContent: 'space-between',
                            marginTop: '50px',
                          }}
                        >
                          {/* Distribution information */}
                          <span>Distribution: Original - Accountants</span>
                          <span>1st Copy - Store</span>
                          <span>2nd Copy - Pad</span>
                        </div>
                      </div>
                    </Grid>
                  </Grid>
                </Grid>
              </Grid>
            </div>
          </Grid>
        </div>
      </Card>
      <Notification notify={notify} setNotify={setNotify} />
    </div>
  )
}

const mapStateToProps = (state: any) => ({
  grnstate: state.GRN_REDUCER.grnstate,
  grnliststate: state.GRN_REDUCER.grnliststate,
  companynamestate: state.COMPANY_REDUCER.companynamestate,
  userState: state.ROLE_MANAGEMENT_REDUCER.userState,
  total: state.GRN_REDUCER.total,
})

const mapActionsToProps = {
  updateGRN: actionCreators.update,
  fetchAllGRNList: actionCreators.fetchAllGRNList,
  fetchCompany: actionCompany.fetchCompany,
  fetchAllCompany: actionCompany.fetchAll,
  fetchAllUser: actionUser.GetAll,
}

export default connect(mapStateToProps, mapActionsToProps)(DetailGRN as any)
