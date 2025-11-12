import React, { useEffect, useRef, useState } from 'react'
import { Button, FormControl, Grid, MenuItem } from '@mui/material'
import { Form } from '../../../uicontrols/commonFormControls/Form'
import { connect } from 'react-redux'
import Controls from '../../../uicontrols/commonFormControls/Controls'
import { Card, Col, Row, Table } from 'antd'
import { CloseCircleOutlined } from '@ant-design/icons'
import { useReactToPrint } from 'react-to-print'
import * as actionCreators from '../../../state/actionCreators/performaAction'
import * as actionCompany from '../../../state/actionCreators/companyAction'
import * as actionUser from '../../../state/actionCreators/roleManagementActions'
import Notification from '../../../uicontrols/Notification'
import { makeStyles } from 'tss-react/mui'
import '../../GRN/Detail/GRNHeader.css'
import { appUrl } from '../../../AppURI'
import { userService } from '../../../auth/user-services'
import axios from 'axios'
import { useFormik } from 'formik'
import { userStorageService } from '../../../shared/service/user-storage-services'

interface CONTROL_STATE {
  clientName: string
  accountNumber: string
  accountNumberId: any
  address: string
  vatPercentage: any
  status: any
  checkedById: any
  checked: any
  comment: any
}
const initialFieldValues: CONTROL_STATE = {
  clientName: '',
  address: '',
  accountNumber: '',
  vatPercentage: '',
  status: '',
  checkedById: '',
  checked: false,
  comment: '',
  accountNumberId: '',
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

// Helper function to format numbers with commas
const formatNumber = (number: number): string => {
  if (isNaN(number)) return ''
  return number.toLocaleString() // Format number with commas
}
const DetailProforma = ({ ...props }) => {
  const [selectedProforma, setselectedProforma] = useState<any>(
    props.selectedProforma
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
    props.fetchAllPerformaNotes(
      onFetchAllSuccess,
      onFetchAllError,
      selectedProforma.id
    )
  }, [])
  useEffect(() => {
    setIsLoading(true)
    props.fetchAllGRNList(
      onFetchAllSuccess,
      onFetchAllError,
      selectedProforma.id
    )
  }, [])

  useEffect(() => {
    setIsLoading(true)
    props.fetchPerformaTerms(
      onFetchAllSuccess,
      onFetchAllError,
      selectedProforma.id
    )
  }, [])
  useEffect(() => {
    props.fetchAllUser()
  }, [])

  useEffect(() => {
    props.fetchCompany()
  }, [])

  const ProformaPrintAction = () => {
    ProformaPrint()
  }

  const [notify, setNotify] = useState({
    isOpen: false,
    message: '',
    type: '',
  })
  const statusError = () => {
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
      message: 'Success Alert:- Proforma is Updated successfully !',
      type: 'primary',
    })
    setTimeout(() => {
      props.closeedit()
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
  // Error callback for missing status field
  const chekedStatusError = () => {
    // Show error notification if status is not provided
    setNotify({
      isOpen: true,
      message:
        'Failure Alert:-Please Check the box if you have approved the request or give a comment or approve the status!',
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
    initialValues: selectedProforma,
    onSubmit: (values) => {
      setIsUpdating(true)
      if (
        values.status == 'Pending' &&
        selectedProforma.isApprover == true &&
        selectedProforma.checked != null
      ) {
        statusError()
      } else {
        if (
          values.status == 'Pending' &&
          (values.checkedById == null || values.checkedById == '') &&
          selectedProforma.isAuthorizer == true
        ) {
          checkedByError()
        } else {
          if (
            values.checked == null &&
            selectedProforma.isChecker == true &&
            values.comment == null &&
            values.status == ''
          ) {
            chekedStatusError()
          } else {
            const formData = new FormData()
            formData.append('status', values.status)
            formData.append('clientId', values.clientId)
            formData.append('accountNumber', values.accountNumber)
            formData.append('to', values.to)
            formData.append('subject', values.subject)
            formData.append('address', values.address)
            formData.append('vatPercentage', values.vatPercentage)
            formData.append('clientStatus', values.clientStatus)
            formData.append('accountNumberId', values.accountNumberId)
            formData.append('comment', values.comment)
            if (values.checkedById != null) {
              formData.append('checkedById', values.checkedById)
            }
            if (values.checked != null) {
              formData.append('checked', values.checked)
            }
            props.updatePerforma(
              selectedProforma.id,
              formData,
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

  // Get Performa Invoice By Id
  const [performaOptions, setPerformaOptions] = useState<any>()
  useEffect(() => {
    const getBatch = (url: string = appUrl + 'PerformaInvoices') => {
      axios
        .create({
          headers: {
            Authorization: `Bearer ${userService.token}`,
          },
        })
        .get(url + `/get-by-id?id=${selectedProforma.id}`)
        .then((rowdata) => setPerformaOptions(rowdata.data))
        .catch((err) => console.log(err))
      return
    }
    getBatch()
  }, [])
  const companyOptions = props.companynamestate.map((item: any) => ({
    id: item.id,
    name: item.name,
    logo: item.logo,
    tinNumber: item.tinNumber,
  }))
  const termOptions = props.performatermsstate.map((item: any) => ({
    id: item.id,
    name: item.term,
    condition: item.condition,
  }))
  const noteOptions = props.performanotesstate.map((item: any) => ({
    id: item.id,
    name: item.performaNote,
  }))
  const componentRef = useRef<HTMLTableElement | null>(null)
  const ProformaPrint = useReactToPrint({
    content: () => componentRef.current,
    documentTitle: 'Proforma of KDH Engineering PLC',
  })

  const userOptions = Array.isArray(props.userState)
    ? props.userState.map((item: any) => ({
        id: item.id,
        name: item.fullName,
      }))
    : [] // Empty array in case userState is not an array

  const getSelectedUser = (value: string) =>
    userOptions.find((option: { name: string }) => option.name === value)
  const dataSource: any[] = props.performaitemsstate

  useEffect(() => {
    props.fetchAllPerformaAccessory(onFetchAllSuccess, onFetchAllError)
  }, [])
  const dataSource2: any[] = props.performaaccessorystate
  // Merge accessory items into performa items
  const mergedDataSource = dataSource.map((item) => {
    const accessories = dataSource2.filter(
      (accessory) => accessory.performaInvoiceItemsId === item.id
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
      title: 'Description',
      key: 'itemAndAccessory',
      render: (text: any, record: any, index: number) => (
        <>
          <div>{record.itemName}</div>
          {record.accessories.map((accessory: any, accIndex: number) => (
            <div key={accIndex} style={{ paddingLeft: '20px' }}>
              {accessory.accessoryName}
            </div>
          ))}
        </>
      ),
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
      title: 'Unit Price, Birr',
      dataIndex: 'totalUnitPrice',
      key: 'totalUnitPrice',
    },
    {
      title: 'Total Price, Birr',
      dataIndex: 'totalPrice',
      key: 'totalPrice',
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
        {
          <Grid container justifyContent="flex-end">
            <Button
              size="small"
              variant="contained"
              onClick={ProformaPrintAction}
            >
              Print
            </Button>
          </Grid>
        }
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
                  label="Client Name"
                  value={selectedProforma.clientName}
                ></Controls.Input>
                <Controls.Input
                  disabled
                  variant="outlined"
                  label="Account Number "
                  value={selectedProforma.accountNumber}
                ></Controls.Input>
                <Controls.Input
                  disabled
                  variant="outlined"
                  label="Address"
                  value={selectedProforma.address}
                ></Controls.Input>
                <Controls.Input
                  disabled
                  variant="outlined"
                  label="Date"
                  value={selectedProforma.date}
                ></Controls.Input>
                {selectedProforma.checkedByName != null &&
                  selectedProforma.authorizedByName != null && (
                    <Controls.Input
                      disabled
                      variant="outlined"
                      label="Authorized By"
                      value={selectedProforma.authorizedByName}
                    ></Controls.Input>
                  )}
                {selectedProforma.checkedByName != null && (
                  <Controls.Input
                    disabled
                    variant="outlined"
                    label="Checked By"
                    value={selectedProforma.checkedByName}
                  ></Controls.Input>
                )}
                {selectedProforma.approvedByName != null && (
                  <Controls.Input
                    disabled
                    variant="outlined"
                    label="Approved By"
                    value={selectedProforma.approvedByName}
                  ></Controls.Input>
                )}

                {selectedProforma.status == 'Pending' &&
                  selectedProforma.isAuthorizer == true &&
                  (selectedProforma.checked == false ||
                    selectedProforma.checked == null) &&
                  selectedProforma.checkedByName == null && (
                    <Col xs={24} sm={12} md={12} lg={8}>
                      <Controls.AutocompleteComponent
                        key={resetKey} // Key to force re-render when resetKey changes
                        name="checkedById"
                        label="Assign Checker"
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
                {/* Render status dropdown if the user is an Approver and the status is 'Pending' */}
                {selectedProforma.status == 'Pending' &&
                  (selectedProforma.checked == false ||
                    selectedProforma.checked == null) &&
                  selectedProforma.checkedById ==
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
                {(selectedProforma.checked != null ||
                  formik.values.checked == true ||
                  selectedProforma.isApprover == true ||
                  selectedProforma.isAuthorizer == true ||
                  selectedProforma.isChecker == true) &&
                  selectedProforma.status == 'Pending' && (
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
              {selectedProforma.status == 'Pending' &&
                (selectedProforma.isApprover == true ||
                  (selectedProforma.isChecker == true &&
                    (selectedProforma.checked == false ||
                      selectedProforma.checked == null)) ||
                  (selectedProforma.isAuthorizer == true &&
                    selectedProforma.checkedByName == null &&
                    (selectedProforma.checked == false ||
                      selectedProforma.checked == null))) && (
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
                            Performa Invoice
                          </td>
                        </tr>

                        {/* Bottom Row */}
                        <tr>
                          <td className="amharic-title" colSpan={3}>
                            ፕሮፎርማ ደረሰኝ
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
                      To : <u>{selectedProforma.clientName}</u>
                    </span>
                    <span>
                      Address : <u>{selectedProforma.address}</u>
                    </span>
                    <span>
                      Date : <u>{selectedProforma.date}</u>
                    </span>
                  </div>
                  <div
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      marginTop: '10px',
                      marginBottom: '30px',
                    }}
                  >
                    {companyOptions.map((company: any) => (
                      <span>
                        TIN: <u>{company.tinNumber}</u>
                      </span>
                    ))}
                    <span>
                      PI NO. :<u>{selectedProforma.referenceNumber}</u>
                    </span>
                  </div>

                  <Grid item xs={12}>
                    <Grid item xs={12}>
                      <div>
                        <Table
                          loading={isLoading}
                          rowKey={(obj) => obj.id}
                          size="small"
                          dataSource={mergedDataSource}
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
                          className="table-container"
                          style={{
                            width: '100%', // Full width for the container
                            display: 'flex', // Use flexbox for alignment
                            justifyContent: 'flex-end', // Align the table to the right
                            overflowX: 'auto', // Enable horizontal scrolling if needed
                            marginBottom: '16px',
                          }}
                        >
                          <table
                            className="bottom-table"
                            style={{
                              width: '60%', // Adjust table width
                              maxWidth: '400px', // Decrease max width for a smaller table
                              borderCollapse: 'collapse', // Compact styling
                              fontSize: '10px', // Decrease font size here
                              textAlign: 'left',
                              marginLeft: '29.8rem',
                            }}
                          >
                            <tbody>
                              {performaOptions != undefined &&
                                performaOptions != null && (
                                  <>
                                    <tr>
                                      <td
                                        colSpan={1}
                                        style={{
                                          textAlign: 'left',
                                          padding: '5px',
                                        }}
                                      >
                                        Total
                                      </td>
                                      <td
                                        className="amount"
                                        colSpan={1}
                                        style={{
                                          textAlign: 'left',
                                          padding: '5px',
                                        }}
                                      >
                                        {formatNumber(performaOptions.total)}
                                        {/* {performaOptions.total} */}
                                      </td>
                                    </tr>
                                    <tr>
                                      <td
                                        colSpan={1}
                                        style={{
                                          textAlign: 'left',
                                          padding: '5px',
                                        }}
                                      >
                                        {`VAT(${performaOptions.vatPercentage}%)`}
                                      </td>
                                      <td
                                        className="amount"
                                        colSpan={1}
                                        style={{
                                          textAlign: 'left',
                                          padding: '5px',
                                        }}
                                      >
                                        {formatNumber(
                                          performaOptions.withIncludeVatPrice
                                        )}
                                        {/* {performaOptions.withIncludeVatPrice} */}
                                      </td>
                                    </tr>
                                    <tr>
                                      <td
                                        colSpan={1}
                                        style={{
                                          textAlign: 'left',
                                          padding: '5px',
                                        }}
                                      >
                                        Grand Total
                                      </td>
                                      <td
                                        className="amount"
                                        colSpan={1}
                                        style={{
                                          textAlign: 'left',
                                          paddingRight: '40px',
                                          // padding: '5px',
                                        }}
                                      >
                                        {formatNumber(
                                          performaOptions.grandTotal
                                        )}
                                        {/* {performaOptions.grandTotal} */}
                                      </td>
                                    </tr>
                                  </>
                                )}
                            </tbody>
                          </table>
                        </div>

                        <div
                          style={{
                            display: 'flex',
                            // marginTop: '50px',
                            justifyContent: 'left',
                            fontSize: '16px',
                          }}
                        >
                          <span style={{ fontWeight: 'bold' }}> NOTE:</span>
                        </div>
                        <div
                          style={{
                            display: 'flex',
                            justifyContent: 'left',
                            fontSize: '14px',
                          }}
                        >
                          <div>
                            {noteOptions.map((item: any, index: number) => (
                              <div key={index} style={{ marginBottom: '8px' }}>
                                {index + 1}. {item.name}
                              </div>
                            ))}
                          </div>
                        </div>
                        <div
                          style={{
                            display: 'flex',
                            // marginTop: '50px',
                            // marginBottom: '8px',
                            justifyContent: 'left',
                            fontSize: '16px',
                          }}
                        >
                          <span style={{ fontWeight: 'bold' }}>
                            {' '}
                            TERMS AND CONDITIONS
                          </span>
                        </div>
                        <div
                          style={{
                            display: 'flex',
                            justifyContent: 'left',
                            fontSize: '14px',
                          }}
                        >
                          <div>
                            {termOptions.map(
                              (termCondition: any, index: number) => (
                                <div
                                  key={index}
                                  style={{ marginBottom: '8px' }}
                                >
                                  {index + 1}. {termCondition.name}
                                  {' : '}
                                  <u> {termCondition.condition} </u>
                                </div>
                              )
                            )}
                          </div>
                        </div>

                        <div
                          style={{
                            display: 'flex',
                            justifyContent: 'space-between',
                            // marginTop: '30px',
                          }}
                        >
                          <span>
                            Our Account No. {selectedProforma.accountNumber}
                          </span>
                        </div>
                        <div
                          style={{
                            display: 'flex',
                            justifyContent: 'space-between',
                            // marginTop: '30px',
                          }}
                        >
                          <span>
                            Thanking you for showing interest in our Company, we
                            look forward to extending our services to your good
                            office.
                          </span>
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
  performastate: state.PERFORMA_REDUCER.performastate,
  performaitemsstate: state.PERFORMA_REDUCER.performaitemsstate,
  performaaccessorystate: state.PERFORMA_REDUCER.performaaccessorystate,
  performatermsstate: state.PERFORMA_REDUCER.performatermsstate,
  performanotesstate: state.PERFORMA_REDUCER.performanotesstate,
  companynamestate: state.COMPANY_REDUCER.companynamestate,
  userState: state.ROLE_MANAGEMENT_REDUCER.userState,
  total: state.GRN_REDUCER.total,
})

const mapActionsToProps = {
  updatePerforma: actionCreators.update,
  fetchAllGRNList: actionCreators.fetchAllPerformaItems,
  fetchCompany: actionCompany.fetchCompany,
  fetchPerformaTerms: actionCreators.fetchAllPerformaTerms,
  fetchAllPerformaNotes: actionCreators.fetchAllPerformaNotes,
  fetchAllCompany: actionCompany.fetchAll,
  fetchAllUser: actionUser.GetAll,
  fetchAllPerformaAccessory: actionCreators.fetchAllAccessory,
}

export default connect(
  mapStateToProps,
  mapActionsToProps
)(DetailProforma as any)
