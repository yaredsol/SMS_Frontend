import React, { useEffect, useRef, useState } from 'react'
import { Button, FormControl, Grid, MenuItem } from '@mui/material'
import { connect } from 'react-redux'
import { Card, Col, Row, Table } from 'antd'
import { CloseCircleOutlined } from '@ant-design/icons'
import { useReactToPrint } from 'react-to-print'
import * as actionCreators from '../../../state/actionCreators/storeIssueVocAction'
import * as actionCompany from '../../../state/actionCreators/companyAction'
import * as actionPerforma from '../../../state/actionCreators/performaAction'
import '../../GRN/Detail/GRNHeader.css'
import * as actionUser from '../../../state/actionCreators/roleManagementActions'
import { appUrl } from '../../../AppURI'
import Notification from '../../../uicontrols/Notification'
import { Form } from '../../../uicontrols/commonFormControls/Form'
import { useFormik } from 'formik'
import Controls from '../../../uicontrols/commonFormControls/Controls'
import { makeStyles } from 'tss-react/mui'
import { userStorageService } from '../../../shared/service/user-storage-services'

interface RowProps {
  children: React.ReactNode // Explicitly type children
  [key: string]: any // Allow other props (like rest props)
}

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
const DetailSIV = ({ ...props }) => {
  const [selectedSIV, setselectedSIV] = useState<any>(props.selectedSIV)
  const [isLoading, setIsLoading] = useState(false)
  const [isUpdating, setIsUpdating] = useState(false)
  const { classes, cx } = useStyles({})
  const { className } = props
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

  useEffect(() => {
    props.fetchCompany()
  }, [])
  useEffect(() => {
    props.fetchAllUser()
  }, [selectedSIV.isAuthorizer == true])

  const SIVPrintAction = () => {
    SIVPrint()
  }

  const companyOptions = props.companynamestate.map((item: any) => ({
    id: item.id,
    name: item.name,
    logo: item.logo,
  }))

  const [notify, setNotify] = useState({
    isOpen: false,
    message: '',
    type: '',
  })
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
        'Failure Alert:-Please Check the box if you have approved the request or select Reject request!',
      type: 'error',
    })

    // Reset updating state
    setIsUpdating(false)
  }

  const onUpdateSuccess = () => {
    setNotify({
      isOpen: true,
      message: 'Success Alert:- SIV Request is Updated successfully !',
      type: 'primary',
    })
    setTimeout(() => {
      props.closeedit()
      window.location.reload()
      setIsUpdating(false)
    }, 2000)
  }

  const onUpdateError = (action: any) => {
    setNotify({
      isOpen: true,
      message: action,
      type: 'error',
    })
    setIsUpdating(false)
  }
  const userOptions = Array.isArray(props.userState)
    ? props.userState.map((item: any) => ({
        id: item.id,
        name: item.fullName,
      }))
    : [] // Empty array in case userState is not an array

  const checkedByError = () => {
    setNotify({
      isOpen: true,
      message: 'Failure Alert:- Please assign a checker!',
      type: 'error',
    })
    setTimeout(() => {}, 2000)
    setIsUpdating(false)
  }
  const getSelectedUser = (value: string) =>
    userOptions.find((option: { name: string }) => option.name === value)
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
        if (
          values.checked == null &&
          selectedSIV.isChecker == true &&
          values.status == 'Pending'
        ) {
          chekedStatusError()
        } else {
          if (
            values.status == 'Pending' &&
            (values.checkedById == null || values.checkedById == '') &&
            selectedSIV.isAuthorizer == true
          ) {
            checkedByError()
          } else {
            props.updateSIV(
              selectedSIV.id,
              values,
              onUpdateSuccess,
              onUpdateError
            )
          }
        }
      }
    },
  })
  const componentRef = useRef<HTMLTableElement | null>(null)
  const SIVPrint = useReactToPrint({
    content: () => componentRef.current,
    documentTitle: 'SIV of KDH Engineering PLC',
  })

  const dataSource: any[] = props.storeissuevocitemstate
  useEffect(() => {
    props.fetchAllPerformaAccessory(onFetchAllSuccess, onFetchAllError)
  }, [])
  const dataSource2: any[] = props.performaaccessorystate

  // Merge accessory items into performa items
  const mergedDataSource = dataSource.map((item) => {
    const accessories = dataSource2.filter(
      (accessory) =>
        accessory.consignorRequestItemsId === item.consignorRequestItemsId
    )

    return { ...item, accessories }
  })
  const columnsList: any = [
    {
      title: 'No.',
      dataIndex: 'number',
      render: (_: any, __: any, index: number) => (
        <>
          <div>{index + 1}</div>
          {mergedDataSource[index].accessories.map(
            (_: any, accIndex: number) => (
              <div key={accIndex} style={{ paddingLeft: '20px' }}>
                {`${index + 1}.${accIndex + 1}`}
              </div>
            )
          )}
        </>
      ), // Generates sequential numbers starting from 1
    },
    {
      title: 'DESCRIPTION',
      key: 'itemName',
      render: (text: any, record: any, index: number) => (
        <>
          <div>{record.itemName}</div>
          {mergedDataSource[index].accessories?.map(
            (accessory: any, accIndex: number) => (
              <div key={accIndex} style={{ paddingLeft: '20px' }}>
                {accessory.accessoryName}
              </div>
            )
          )}
        </>
      ),
    },
    {
      title: 'UNIT',
      dataIndex: 'unit',
      key: 'unit',
    },
    {
      title: 'QTY',
      dataIndex: 'quantity',
      key: 'quantity',
    },
    {
      title: 'UNIT PRICE',
      dataIndex: 'unitPrice',
      key: 'unitPrice',
    },
    {
      title: 'TOTAL PRICE',
      dataIndex: 'totalPrice',
      key: 'totalPrice',
    },
    {
      title: 'REMARKS',
      dataIndex: '',
      key: '',
      width: 250,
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
        {selectedSIV.status == 'Accepted' && (
          <Grid container justifyContent="flex-end">
            <Button size="small" variant="contained" onClick={SIVPrintAction}>
              Print
            </Button>
          </Grid>
        )}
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
                        label="Consignor Name"
                        value={selectedSIV.consignorName}
                      ></Controls.Input>
                      <Controls.Input
                        disabled
                        variant="outlined"
                        label="SIV Request Date"
                        value={selectedSIV.date}
                      ></Controls.Input>
                      <Controls.Input
                        disabled
                        variant="outlined"
                        label="SIV Request Requested By"
                        value={selectedSIV.requestedByName}
                      ></Controls.Input>
                      {selectedSIV.checkedByName != null &&
                        selectedSIV.authorizedByName != null && (
                          <Controls.Input
                            disabled
                            variant="outlined"
                            label="SIV Request Authorized By"
                            value={selectedSIV.authorizedByName}
                          ></Controls.Input>
                        )}
                      {selectedSIV.checked == true &&
                        selectedSIV.checkedByName != null && (
                          <Controls.Input
                            disabled
                            variant="outlined"
                            label="SIV Request Checked By"
                            value={selectedSIV.checkedByName}
                          ></Controls.Input>
                        )}

                      {/* Render the "Checked By" field only if the user is an Authorizer and the 'checkedById' is null */}
                      {selectedSIV.status == 'Pending' &&
                        selectedSIV.isAuthorizer == true &&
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
                          <>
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
                      {(selectedSIV.isAuthorizer == true ||
                        selectedSIV.isChecker == true ||
                        formik.values.checked == true ||
                        selectedSIV.isApprover == true) &&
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
                    </Row>
                  </Grid>
                </Grid>

                {/* Render the buttons only if the status of the selected SIV is 'Pending' */}
                {(selectedSIV.isAuthorizer == true ||
                  selectedSIV.isChecker == true ||
                  formik.values.checked == true ||
                  selectedSIV.isApprover == true) &&
                  selectedSIV.status == 'Pending' && (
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
                            STORE ISSUE VOUCHER
                          </td>
                        </tr>

                        <tr>
                          <td className="grn-title" colSpan={3}>
                            ዕቃ ወጭ ማድረጊያ ሰነድ
                          </td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                  <div
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      marginTop: '30px',
                    }}
                  >
                    <span>
                      Requested By <u>{selectedSIV.consignorName}</u>
                    </span>
                    <span>
                      Date : <u>{selectedSIV.date}</u>
                    </span>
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
                        {/* <div
                          style={{
                            display: 'flex',
                            justifyContent: 'space-between',
                            marginTop: '30px',
                          }}
                        >
                          <span>
                            Prepared By: <u>{selectedSIV.preparedByName}</u>{' '}
                          </span>
                          <span>
                            Store Keeper: <u>{selectedSIV.storeKeeperName}</u>{' '}
                          </span>
                          <span>
                            Approved By:
                            {selectedSIV.approvedByName != null && (
                              <u>{selectedSIV.approvedByName}</u>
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
                            {selectedSIV.authorizedByName != null &&
                              selectedSIV.checkedByName != null && (
                                <u>{selectedSIV.authorizedByName}</u>
                              )}
                          </span>
                          <span>
                            Checked By:
                            {selectedSIV.checkedByName != null &&
                              selectedSIV.checked == true && (
                                <u>{selectedSIV.checkedByName}</u>
                              )}
                          </span>
                        </div> */}

                        <div
                          style={{
                            display: 'flex',
                            justifyContent: 'space-between',
                            marginTop: '30px',
                          }}
                        >
                          <span style={{ flex: 1, textAlign: 'left' }}>
                            ISSUED BY: <u>{selectedSIV.preparedByName}</u>{' '}
                          </span>
                          <span style={{ flex: 1, textAlign: 'center' }}>
                            SIGNATURE: ____________
                          </span>
                          <span style={{ flex: 1, textAlign: 'right' }}>
                            DATE: ____________
                          </span>
                        </div>
                        <div
                          style={{
                            display: 'flex',
                            justifyContent: 'space-between',
                            marginTop: '30px',
                          }}
                        >
                          <span style={{ flex: 1, textAlign: 'left' }}>
                            RECEIVED BY:_______________________
                          </span>
                          <span style={{ flex: 1, textAlign: 'center' }}>
                            SIGNATURE: ____________
                          </span>
                          <span style={{ flex: 1, textAlign: 'right' }}>
                            DATE: ____________
                          </span>
                        </div>
                        <div
                          style={{
                            display: 'flex',
                            justifyContent: 'space-between',
                            marginTop: '50px',
                          }}
                        >
                          <span>DISTRIBUTION : ORIGINAL - CUSTOMER</span>
                          <span> 1st Copy TO STORE</span>
                          <span> 2nd Copy TO PAD</span>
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
  storeissuevocstate: state.STOREISSUEVOC_REDUCER.storeissuevocstate,
  storeissuevocitemstate: state.STOREISSUEVOC_REDUCER.storeissuevocitemstate,
  companynamestate: state.COMPANY_REDUCER.companynamestate,
  total: state.STOREISSUEVOC_REDUCER.total,
  userState: state.ROLE_MANAGEMENT_REDUCER.userState,
  performaaccessorystate: state.PERFORMA_REDUCER.performaaccessorystate,
})

const mapActionsToProps = {
  fetchStoreIssueVocItems: actionCreators.fetchStoreIssueVocItems,
  fetchCompany: actionCompany.fetchCompany,
  fetchAllCompany: actionCompany.fetchAll,
  fetchAllUser: actionUser.GetAll,
  updateSIV: actionCreators.update,
  fetchAllPerformaAccessory: actionPerforma.fetchAllAccessory,
}

export default connect(mapStateToProps, mapActionsToProps)(DetailSIV as any)
