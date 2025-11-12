import React, { useEffect, useRef, useState } from 'react'
import { Button, FormControl, Grid, MenuItem } from '@mui/material'
import { Form } from '../../../uicontrols/commonFormControls/Form'
import { connect } from 'react-redux'
import Controls from '../../../uicontrols/commonFormControls/Controls'
import { Card, Col, Row, Table } from 'antd'
import { CloseCircleOutlined } from '@ant-design/icons'
import { useReactToPrint } from 'react-to-print'
import * as actionCreators from '../../../state/actionCreators/fixedItemRequestAction'
import * as actionCompany from '../../../state/actionCreators/companyAction'
import * as actionUser from '../../../state/actionCreators/roleManagementActions'
import { appUrl } from '../../../AppURI'
import Notification from '../../../uicontrols/Notification'
import { makeStyles } from 'tss-react/mui'
import { useFormik } from 'formik'
import { userStorageService } from '../../../shared/service/user-storage-services'

interface RowProps {
  children: React.ReactNode // Explicitly type children
  [key: string]: any // Allow other props (like rest props)
}

interface CONTROL_STATE {
  approvalStatus: any
  checkedById: any
  checked: any
}
const initialFieldValues: CONTROL_STATE = {
  approvalStatus: '',
  checkedById: '',
  checked: false,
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
const DetailFixedItem = ({ ...props }) => {
  const [selectedFixedItemRequest, setselectedFixedItemRequest] = useState<any>(
    props.selectedFixedItemRequest
  )
  const [isUpdating, setIsUpdating] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const { classes, cx } = useStyles({})
  const { className } = props
  const [resetKey, setResetKey] = React.useState(0)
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
    props.fetchCompany()
  }, [])
  useEffect(() => {
    props.fetchAllUser()
  }, [])
  const FixedItemPrintAction = () => {
    FixedItemPrint()
  }

  const companyOptions = props.companynamestate.map((item: any) => ({
    id: item.id,
    name: item.name,
    logo: item.logo,
    tinNumber: item.tinNumber,
  }))
  const userOptions = Array.isArray(props.userState)
    ? props.userState.map((item: any) => ({
        id: item.id,
        name: item.fullName,
      }))
    : [] // Empty array in case userState is not an array

  const getSelectedUser = (value: string) =>
    userOptions.find((option: { name: string }) => option.name === value)

  const componentRef = useRef<HTMLTableElement | null>(null)
  const FixedItemPrint = useReactToPrint({
    content: () => componentRef.current,
    documentTitle: 'Fixed Item of KDH Engineering PLC',
  })

  const [notify, setNotify] = useState({
    isOpen: false,
    message: '',
    type: '',
  })
  const approvalStatusError = () => {
    setNotify({
      isOpen: true,
      message: 'Failure Alert:- Status is required!',
      type: 'error',
    })
    setTimeout(() => {}, 2000)
    setIsUpdating(false)
  }

  const onUpdateSuccess = () => {
    setNotify({
      isOpen: true,
      message: 'Success Alert:- Fixed Item Request is Updated successfully !',
      type: 'primary',
    })
    setTimeout(() => {
      props.closeedit()
      window.location.reload()
    }, 2000)
    setIsUpdating(false)
  }

  const onUpdateError = (action: any) => {
    setNotify({
      isOpen: true,
      message: action,
      type: 'error',
    })
    setTimeout(() => {}, 2000)
    setIsUpdating(false)
  }
  // Error callback for missing approvalStatus field
  const chekedStatusError = () => {
    // Show error notification if approvalStatus is not provided
    setNotify({
      isOpen: true,
      message:
        'Failure Alert:-Please Check the box if you have approved the request or give a comment!',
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
  const formik = useFormik({
    initialValues: selectedFixedItemRequest,
    onSubmit: (values) => {
      setIsUpdating(true)
      if (
        values.approvalStatus == 'Pending' &&
        selectedFixedItemRequest.isApprover == true &&
        selectedFixedItemRequest.checked != null
      ) {
        approvalStatusError()
      } else {
        if (
          values.checked == null &&
          selectedFixedItemRequest.isChecker == true &&
          (values.comment == null || values.comment == '')
        ) {
          chekedStatusError()
        } else {
          if (
            values.approvalStatus == 'Pending' &&
            (values.checkedById == null || values.checkedById == '') &&
            selectedFixedItemRequest.isAuthorizer == true
          ) {
            checkedByError()
          } else {
            if (values.checked != null) {
            }
            props.updateFixedItemRequest(
              selectedFixedItemRequest.id,
              values,
              onUpdateSuccess,
              onUpdateError
            )
          }
        }
      }
    },
  })
  const onReset = () => {
    formik.resetForm({
      values: initialFieldValues,
    })
    setResetKey((prevKey) => prevKey + 1)
  }
  const dataSource: any[] = props.fixeditemrequestitemsstate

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
  ]
  return (
    <div className="insidefrontcontainer">
      <Card
        extra={
          <a onClick={props.closeedit}>
            <CloseCircleOutlined translate={undefined} />
          </a>
        }
      >
        {selectedFixedItemRequest.approvalStatus == 'Accepted' && (
          <Grid container justifyContent="flex-end">
            <Button
              size="small"
              variant="contained"
              onClick={FixedItemPrintAction}
            >
              Print
            </Button>
          </Grid>
        )}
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
                  label="Requested By"
                  value={selectedFixedItemRequest.createdByName}
                ></Controls.Input>

                <Controls.Input
                  disabled
                  variant="outlined"
                  label="Date"
                  value={selectedFixedItemRequest.date}
                ></Controls.Input>
                {selectedFixedItemRequest.authorizedByName != null &&
                  selectedFixedItemRequest.checkedByName != null && (
                    <Controls.Input
                      disabled
                      variant="outlined"
                      label="Authorized By"
                      value={selectedFixedItemRequest.authorizedByName}
                    ></Controls.Input>
                  )}
                {selectedFixedItemRequest.checkedByName != null && (
                  <Controls.Input
                    disabled
                    variant="outlined"
                    label="Checked By"
                    value={selectedFixedItemRequest.checkedByName}
                  ></Controls.Input>
                )}
                {selectedFixedItemRequest.approvedByName != null && (
                  <Controls.Input
                    disabled
                    variant="outlined"
                    label="Approved By"
                    value={selectedFixedItemRequest.approvedByName}
                  ></Controls.Input>
                )}
                {selectedFixedItemRequest.comment != null && (
                  <Controls.Input
                    disabled
                    variant="outlined"
                    label="Comment"
                    value={selectedFixedItemRequest.comment}
                  ></Controls.Input>
                )}

                {selectedFixedItemRequest.approvalStatus == 'Pending' &&
                  selectedFixedItemRequest.isAuthorizer == true &&
                  selectedFixedItemRequest.checked == null && (
                    <Col xs={24} sm={12} md={12} lg={8}>
                      <Controls.AutocompleteComponent
                        key={resetKey} // Key to force re-render when resetKey changes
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
                {/* Render approvalStatus dropdown if the user is an Approver and the approvalStatus is 'Pending' */}
                {selectedFixedItemRequest.approvalStatus == 'Pending' &&
                  (selectedFixedItemRequest.checked == null ||
                    selectedFixedItemRequest.checked == false) &&
                  selectedFixedItemRequest.checkedById ==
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
                {(selectedFixedItemRequest.checked != null ||
                  formik.values.checked == true ||
                  selectedFixedItemRequest.isApprover == true ||
                  selectedFixedItemRequest.isAuthorizer == true ||
                  selectedFixedItemRequest.isChecker == true) &&
                  selectedFixedItemRequest.approvalStatus == 'Pending' && (
                    <FormControl
                      style={{ width: 200, marginTop: 5, marginLeft: 13 }}
                      variant="outlined"
                      className="selectbox"
                    >
                      <Controls.Input
                        id="approvalStatus"
                        label="Status"
                        select
                        {...formik.getFieldProps('approvalStatus')}
                        error={
                          formik.touched.approvalStatus &&
                          formik.errors.approvalStatus
                            ? formik.errors.approvalStatus
                            : ''
                        }
                      >
                        <MenuItem value="Accepted">Accept</MenuItem>
                        <MenuItem value="Rejected">Reject</MenuItem>
                      </Controls.Input>
                    </FormControl>
                  )}
              </Row>
              {(selectedFixedItemRequest.checked != null ||
                formik.values.checked == true ||
                selectedFixedItemRequest.isApprover == true ||
                selectedFixedItemRequest.isAuthorizer == true ||
                selectedFixedItemRequest.isChecker == true) &&
                selectedFixedItemRequest.approvalStatus == 'Pending' && (
                  <Grid item xs={6} className="buttonholderform">
                    <>
                      <Button
                        variant="contained"
                        color="primary"
                        type="submit"
                        className={classes.smMargin}
                        disabled={isUpdating}
                      >
                        {isUpdating ? 'Updating...' : 'Update'}
                      </Button>
                    </>
                  </Grid>
                )}
            </Grid>
          </Grid>
        </Form>
        <div ref={componentRef}>
          <Grid item xs={12}>
            <div style={{ margin: '5%' }}>
              <Grid container spacing={1}>
                <Grid item xs={12}>
                  <div className="grn-container">
                    <table className="grn-table">
                      <tbody>
                        {/* Top Row */}
                        <tr>
                          {companyOptions.map((company: any) => (
                            <>
                              <td rowSpan={3} className="logo-section">
                                <img
                                  alt="Logo Image"
                                  style={{
                                    width: '100%',
                                    maxWidth: 150,
                                    maxHeight: 50,
                                    height: 50,
                                  }}
                                  src={
                                    appUrl +
                                    `Clients/download-file?filePath=${company.logo.filePath}`
                                  }
                                />
                              </td>
                              <td className="company-name" colSpan={2}>
                                {company.name}
                              </td>
                            </>
                          ))}

                          <td className="form-no">FORM NO: KDH-011</td>
                        </tr>

                        {/* Middle Row */}
                        <tr>
                          <td className="grn-title" colSpan={3}>
                            Fixed Item Request Form
                          </td>
                        </tr>

                        {/* Bottom Row */}
                        <tr>
                          <td className="amharic-title" colSpan={3}>
                            የቋሚ ንብረት መጠቂያ ቅጽ
                          </td>
                        </tr>
                      </tbody>
                    </table>
                  </div>

                  <div
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      marginTop: '10px',
                      marginBottom: '30px',
                    }}
                  >
                    <span style={{ flex: 1, textAlign: 'left' }}>
                      Date : <u>{selectedFixedItemRequest.date} </u>{' '}
                    </span>
                    {companyOptions.map((company: any) => (
                      <span style={{ flex: 1, textAlign: 'right' }}>
                        TIN: <u>{company.tinNumber}</u>
                      </span>
                    ))}
                    {/* <span>PI NO. :<u>{selectedFixedItemRequest.referenceNumber}</u></span> */}
                  </div>

                  <Grid item xs={12}>
                    <Grid item xs={12}>
                      <div>
                        <Table
                          loading={isLoading}
                          rowKey={(obj) => obj.id}
                          size="small"
                          dataSource={dataSource}
                          columns={columnsList}
                          pagination={false}
                          components={{
                            body: {
                              row: ({ children, ...rest }: RowProps) => (
                                <tr
                                  {...rest}
                                  style={{
                                    height: '0.2px',
                                    border: '0.1px solid #000', // Add border to each row
                                  }}
                                >
                                  {React.Children.map(children, (child) => (
                                    <td
                                      style={{
                                        padding: '0.1px 1px', // Adjust padding
                                        border: '0.1px solid #000', // Add border to each cell
                                        fontSize: '0.8em', // Decrease font size here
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
                        <div
                          style={{
                            display: 'flex',
                            justifyContent: 'space-between',
                            marginTop: '30px',
                          }}
                        >
                          <span style={{ flex: 1, textAlign: 'left' }}>
                            Requested By:{' '}
                            <u>{selectedFixedItemRequest.createdByName}</u>{' '}
                          </span>
                          <span style={{ flex: 1, textAlign: 'center' }}>
                            Signature: ____________
                          </span>
                          <span style={{ flex: 1, textAlign: 'right' }}>
                            Date: ____________
                          </span>
                        </div>
                        <div
                          style={{
                            display: 'flex',
                            justifyContent: 'space-between',
                            marginTop: '30px',
                          }}
                        >
                          <>
                            <span style={{ flex: 1, textAlign: 'left' }}>
                              Approved By:{' '}
                              {selectedFixedItemRequest.approvedByName !=
                                null && (
                                <u>{selectedFixedItemRequest.approvedByName}</u>
                              )}
                            </span>
                            <span style={{ flex: 1, textAlign: 'center' }}>
                              Signature: ____________
                            </span>
                            <span style={{ flex: 1, textAlign: 'right' }}>
                              Date: ____________
                            </span>
                          </>
                        </div>
                        <div
                          style={{
                            display: 'flex',
                            justifyContent: 'space-between',
                            marginTop: '30px',
                          }}
                        >
                          <span>Best regards,</span>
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
  fixeditemrequeststate: state.FIXED_ITEM_REQUEST_REDUCER.fixeditemrequeststate,
  fixeditemrequestitemsstate:
    state.FIXED_ITEM_REQUEST_REDUCER.fixeditemrequestitemsstate,
  companynamestate: state.COMPANY_REDUCER.companynamestate,
  userState: state.ROLE_MANAGEMENT_REDUCER.userState,
  total: state.FIXED_ITEM_REQUEST_REDUCER.total,
})

const mapActionsToProps = {
  fetchCompany: actionCompany.fetchCompany,
  fetchItem: actionCreators.fetchAllFixedItemRequestItems,
  fetchAllCompany: actionCompany.fetchAll,
  updateFixedItemRequest: actionCreators.update,
  fetchAllUser: actionUser.GetAll,
}

export default connect(
  mapStateToProps,
  mapActionsToProps
)(DetailFixedItem as any)
