import React, { useEffect, useRef, useState } from 'react'
import { Button, FormControl, Grid, MenuItem } from '@mui/material'
import { Form } from '../../../uicontrols/commonFormControls/Form'
import { connect } from 'react-redux'
import Controls from '../../../uicontrols/commonFormControls/Controls'
import { Card, Col, Row, Table } from 'antd'
import { CloseCircleOutlined } from '@ant-design/icons'
import { useReactToPrint } from 'react-to-print'
import * as actionCreators from '../../../state/actionCreators/consignerRequestAction'
import * as actionCompany from '../../../state/actionCreators/companyAction'
import * as actionUser from '../../../state/actionCreators/roleManagementActions'
import * as actionAccessory from '../../../state/actionCreators/performaAction'
import { appUrl } from '../../../AppURI'
import { makeStyles } from 'tss-react/mui'
import Notification from '../../../uicontrols/Notification'
import { useFormik } from 'formik'
import { userStorageService } from '../../../shared/service/user-storage-services'
import axios from 'axios'
import { userService } from '../../../auth/user-services'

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
// Helper function to format numbers with commas
const formatNumber = (number: number): string => {
  if (isNaN(number)) return ''
  return number.toLocaleString() // Format number with commas
}
const DetailConsignorRequest = ({ ...props }) => {
  const [selectedConsignorRequest, setselectedConsignorRequest] = useState<any>(
    props.selectedConsignorRequest
  )
  const [isLoading, setIsLoading] = useState(false)
  const [isUpdating, setIsUpdating] = useState(false)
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
    props.fetchAllUser()
  }, [])
  useEffect(() => {
    setIsLoading(true)
    props.fetchConsignorRequestItem(
      onFetchAllSuccess,
      onFetchAllError,
      selectedConsignorRequest.id
    )
  }, [])

  useEffect(() => {
    props.fetchCompany()
  }, [])

  const ConsignerRequestPrintAction = () => {
    ConsignerRequestPrint()
  }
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
    tinNumber: item.tinNumber,
  }))

  // Get Consignor Request By Id
  const [cosignorOptions, setCosignorOptions] = useState<any>()
  useEffect(() => {
    const getBatch = (url: string = appUrl + 'ConsignorRequests') => {
      axios
        .create({
          headers: {
            Authorization: `Bearer ${userService.token}`,
          },
        })
        .get(url + `/get-by-id?id=${selectedConsignorRequest.id}`)
        .then((rowdata) => setCosignorOptions(rowdata.data))
        .catch((err) => console.log(err))
      return
    }
    getBatch()
  }, [])
  const componentRef = useRef<HTMLTableElement | null>(null)
  const ConsignerRequestPrint = useReactToPrint({
    content: () => componentRef.current,
    documentTitle: 'Consigner Request of KDH Engineering PLC',
  })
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
      message: 'Success Alert:- Consignor Request is Updated successfully !',
      type: 'primary',
    })
    setTimeout(() => {
      props.closeedit()
    }, 2000)
    window.location.reload()

    setIsUpdating(false)
  }

  const onUpdateError = (action: any) => {
    setNotify({
      isOpen: true,
      message: action,
      type: 'error',
    })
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
    initialValues: selectedConsignorRequest,
    onSubmit: (values) => {
      setIsUpdating(true)
      if (
        values.approvalStatus == 'Pending' &&
        selectedConsignorRequest.isApprover == true &&
        selectedConsignorRequest.checked != null
      ) {
        statusError()
      } else {
        if (
          values.approvalStatus == 'Pending' &&
          (values.checkedById == null || values.checkedById == '') &&
          selectedConsignorRequest.isAuthorizer == true
        ) {
          checkedByError()
        } else {
          if (
            values.checked == null &&
            selectedConsignorRequest.isChecker == true &&
            (values.comment == null || values.comment == '')
          ) {
            chekedStatusError()
          } else {
            props.updateConsignerRequest(
              selectedConsignorRequest.id,
              values,
              onUpdateSuccess,
              onUpdateError
            )
          }
        }
      }
    },
  })
  const dataSource: any[] = props.consignerrequestitemsstate

  useEffect(() => {
    props.fetchAllPerformaAccessory(onFetchAllSuccess, onFetchAllError)
  }, [])
  const dataSource2: any[] = props.performaaccessorystate
  // Merge accessory items into performa items
  const mergedDataSource = dataSource.map((item) => {
    const accessories = dataSource2.filter(
      (accessory) => accessory.consignorRequestItemsId === item.id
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
      title: 'Item and Accessory Description',
      key: 'itemAndAccessory',
      render: (text: any, record: any, index: number) => (
        <>
          <div>{record.itemName}</div>
          {mergedDataSource[index].accessories.map(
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
      title: 'Unit',
      dataIndex: 'unitName',
      key: 'unitName',
    },
    {
      title: 'Quantity',
      dataIndex: 'itemQuantity',
      key: 'itemQuantity',
    },

    {
      title: 'Distributed Price',
      children: [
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
      ],
    },

    {
      title: 'Retail Price',
      children: [
        {
          title: 'Retail Unit Price, Birr',
          dataIndex: 'totalRetailUnitPrice',
          key: 'totalRetailUnitPrice',
        },
        {
          title: 'Retail Total Price, Birr',
          dataIndex: 'retailTotalPrice',
          key: 'retailTotalPrice',
        },
      ],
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
        {selectedConsignorRequest.approvalStatus != 'Pending' &&
          selectedConsignorRequest.isApprover == true && (
            <Grid container justifyContent="flex-end">
              <Button
                size="small"
                variant="contained"
                onClick={ConsignerRequestPrintAction}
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
                  label="Consignor Name"
                  value={selectedConsignorRequest.consignor}
                ></Controls.Input>
                <Controls.Input
                  disabled
                  variant="outlined"
                  label="Valid Date"
                  value={selectedConsignorRequest.date}
                ></Controls.Input>
                {selectedConsignorRequest.authorizedByName != null &&
                  selectedConsignorRequest.checkedByName != null && (
                    <Controls.Input
                      disabled
                      variant="outlined"
                      label="Authorized By"
                      value={selectedConsignorRequest.authorizedByName}
                    ></Controls.Input>
                  )}
                {selectedConsignorRequest.checkedByName != null && (
                  <Controls.Input
                    disabled
                    variant="outlined"
                    label="Checked By"
                    value={selectedConsignorRequest.checkedByName}
                  ></Controls.Input>
                )}
                {selectedConsignorRequest.approvedByName != null && (
                  <Controls.Input
                    disabled
                    variant="outlined"
                    label="Approved By"
                    value={selectedConsignorRequest.approvedByName}
                  ></Controls.Input>
                )}
                {selectedConsignorRequest.comment != null && (
                  <Controls.Input
                    disabled
                    variant="outlined"
                    label="Comment"
                    value={selectedConsignorRequest.comment}
                  ></Controls.Input>
                )}
                {selectedConsignorRequest.approvalStatus == 'Pending' &&
                  selectedConsignorRequest.isAuthorizer == true &&
                  selectedConsignorRequest.checked == null && (
                    <Col xs={24} sm={12} md={12} lg={8}>
                      <Controls.AutocompleteComponent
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
                {/* Render status dropdown if the user is an Approver and the status is 'Pending' */}
                {selectedConsignorRequest.approvalStatus == 'Pending' &&
                  (selectedConsignorRequest.checked == null ||
                    selectedConsignorRequest.checked == false) &&
                  selectedConsignorRequest.checkedById ==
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
                {(selectedConsignorRequest.checked != null ||
                  formik.values.checked == true ||
                  selectedConsignorRequest.isApprover == true ||
                  selectedConsignorRequest.isAuthorizer == true ||
                  selectedConsignorRequest.isChecker == true) &&
                  selectedConsignorRequest.approvalStatus == 'Pending' && (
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
              {selectedConsignorRequest.approvalStatus == 'Pending' &&
                (selectedConsignorRequest.isApprover == true ||
                  (selectedConsignorRequest.isChecker == true &&
                    (selectedConsignorRequest.checked == false ||
                      selectedConsignorRequest.checked == null)) ||
                  (selectedConsignorRequest.isAuthorizer == true &&
                    (selectedConsignorRequest.checked == false ||
                      selectedConsignorRequest.checked == null))) && (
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
                            Consignor Request Form
                          </td>
                        </tr>

                        {/* Bottom Row */}
                        <tr>
                          <td className="amharic-title" colSpan={3}>
                            የተረካቢ ጥያቄ ቅጽ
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
                      Consignor : <u>{selectedConsignorRequest.consignor}</u>
                    </span>
                    <span>
                      Valid Date : <u>{selectedConsignorRequest.date}</u>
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
                              width: '100%', // Adjust table width
                              maxWidth: '400px', // Decrease max width for a smaller table
                              borderCollapse: 'collapse', // Compact styling
                              fontSize: '0.8em', // Decrease font size here
                              textAlign: 'left',
                            }}
                          >
                            <tbody>
                              {cosignorOptions != undefined &&
                                cosignorOptions != null && (
                                  <>
                                    <tr>
                                      <td
                                        colSpan={1}
                                        style={{
                                          textAlign: 'left',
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
                                        {formatNumber(cosignorOptions.total)}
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
                                          cosignorOptions.retailTotal
                                        )}
                                      </td>
                                    </tr>
                                    <tr>
                                      <td
                                        colSpan={1}
                                        style={{
                                          textAlign: 'left',
                                        }}
                                      >
                                        {`VAT(${cosignorOptions.vatPercentage}%)`}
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
                                          cosignorOptions.withIncludeVatPrice
                                        )}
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
                                          cosignorOptions.retailWithIncludeVatPrice
                                        )}
                                      </td>
                                    </tr>
                                    <tr>
                                      <td
                                        colSpan={1}
                                        style={{
                                          textAlign: 'left',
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
                                          padding: '5px',
                                        }}
                                      >
                                        {formatNumber(
                                          cosignorOptions.grandTotal
                                        )}
                                      </td>
                                      <td
                                        className="amount"
                                        colSpan={1}
                                        style={{
                                          textAlign: 'left',
                                          paddingRight: '40px',
                                          padding: '5px',
                                        }}
                                      >
                                        {formatNumber(
                                          cosignorOptions.retailGrandTotal
                                        )}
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
                            justifyContent: 'space-between',
                            marginTop: '30px',
                          }}
                        >
                          <span>
                            Thanking you for showing interest in our Company, we
                            look forward to extending our services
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
  consignerrequeststate: state.CONSIGNER_REQUEST_REDUCER.consignerrequeststate,
  consignerrequestitemsstate:
    state.CONSIGNER_REQUEST_REDUCER.consignerrequestitemsstate,
  total: state.CONSIGNER_REQUEST_REDUCER.total,
  companynamestate: state.COMPANY_REDUCER.companynamestate,
  performaaccessorystate: state.PERFORMA_REDUCER.performaaccessorystate,
  userState: state.ROLE_MANAGEMENT_REDUCER.userState,
})

const mapActionsToProps = {
  fetchCompany: actionCompany.fetchCompany,
  fetchConsignorRequestItem: actionCreators.fetchAllConsignerRequestItems,
  fetchAllCompany: actionCompany.fetchAll,
  fetchAllUser: actionUser.GetAll,
  updateConsignerRequest: actionCreators.update,
  fetchAllPerformaAccessory: actionAccessory.fetchAllAccessory,
}

export default connect(
  mapStateToProps,
  mapActionsToProps
)(DetailConsignorRequest as any)
