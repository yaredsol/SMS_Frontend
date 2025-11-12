import React, { useEffect, useRef, useState } from 'react'
import { Button, FormControl, Grid, MenuItem } from '@mui/material'
import { Form } from '../../../uicontrols/commonFormControls/Form'
import { connect } from 'react-redux'
import Controls from '../../../uicontrols/commonFormControls/Controls'
import { Card, Col, Row, Table, Upload } from 'antd'
import { CloseCircleOutlined, UploadOutlined } from '@ant-design/icons'
import { useReactToPrint } from 'react-to-print'
import * as actionCreators from '../../../state/actionCreators/deliveryOrderAction'
import * as actionCompany from '../../../state/actionCreators/companyAction'
import '../../GRN/Detail/GRNHeader.css'
import { appUrl } from '../../../AppURI'
import { makeStyles } from 'tss-react/mui'
import { useFormik } from 'formik'
import { Button as ButtonAnt } from 'antd'
import { userStorageService } from '../../../shared/service/user-storage-services'
import * as actionUser from '../../../state/actionCreators/roleManagementActions'
import Notification from '../../../uicontrols/Notification'

interface RowProps {
  children: React.ReactNode // Explicitly type children
  [key: string]: any // Allow other props (like rest props)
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
const DetailDO = ({ ...props }) => {
  const [selectedDO, setselectedDO] = useState<any>(props.selectedDO)
  const [isLoading, setIsLoading] = useState(false)
  const [isUpdating, setIsUpdating] = useState(false)
  const { classes, cx } = useStyles({})
  const { className } = props
  const [validFileFormat, setValidFileFormat] = useState(false)
  const [fileRequired, setFileRequired] = useState(false)
  const [fileList, setFileList] = useState<any[]>([])

  const onFetchAllSuccess = () => {
    setIsLoading(false)
  }

  const onFetchAllError = () => {
    setIsLoading(false)
  }
  useEffect(() => {
    setIsLoading(true)
    props.fetchAllDeliveryItems(
      onFetchAllSuccess,
      onFetchAllError,
      selectedDO.id
    )
  }, [])

  useEffect(() => {
    props.fetchCompany()
  }, [])
  useEffect(() => {
    props.fetchAllUser()
  }, [selectedDO.isAuthorizer == true])

  const DOPrintAction = () => {
    DOPrint()
  }
  const beforeUpload = (file: any): boolean => {
    setFileList([])
    if (
      file.type ==
        'application/vnd.openxmlformats-officedocument.wordprocessingml.document' ||
      file.type == 'application/msword' ||
      file.type == 'application/pdf' ||
      file.type === 'image/jpeg' ||
      file.type === 'image/png' ||
      file.type === 'image/svg+xml'
    ) {
      setFileList((prev) => {
        return [...prev, file]
      })
      setValidFileFormat(false)
      return false
    } else {
      setValidFileFormat(true)
      return true
    }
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
        'Failure Alert:-Please Check the box if you have approved the request !',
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

  const getSelectedUser = (value: string) =>
    userOptions.find((option: { name: string }) => option.name === value)
  // Formik hook for managing form state and submission
  const formik = useFormik({
    initialValues: selectedDO, // Initial form values are based on selectedDO
    onSubmit: (values) => {
      setIsUpdating(true) // Set updating state before submission
      if (
        values.status == 'Pending' &&
        selectedDO.isApprover == true &&
        selectedDO.checked != null
      ) {
        statusError()
      } else {
        if (values.checked == null && selectedDO.isChecker == true) {
          chekedStatusError()
        } else {
          const formData = new FormData()
          fileList.forEach((file: any) => {
            formData.append('deliverFileAttachement', file)
          })
          formData.append('status', values.status)
          formData.append('checkedById', values.checkedById)
          if (values.checked != null) {
            formData.append('checked', values.checked)
          }
          formData.append('isFixedItemRequest', values.isFixedItemRequest)

          props.updateDO(
            selectedDO.id,
            formData,
            onUpdateSuccess,
            onUpdateError
          )
        }
      }
    },
  })
  const componentRef = useRef<HTMLTableElement | null>(null)
  const DOPrint = useReactToPrint({
    content: () => componentRef.current,
    documentTitle: 'Delivery Order of KDH Engineering PLC',
  })

  const dataSource: any[] = props.deliveryorderitemstate
  const columnsList: any = [
    {
      title: 'No.',
      dataIndex: 'number',
      render: (_: any, __: any, index: number) => index + 1, // Generates sequential numbers starting from 1
    },
    {
      title: 'Item Description',
      key: 'deliveryOrderItemName',
      dataIndex: 'deliveryOrderItemName',
      sortDirections: ['descend', 'ascend'],
      sorter: (a: any, b: any) =>
        a.deliveryOrderItemName.localeCompare(b.deliveryOrderItemName),
    },
    {
      title: 'Quantity',
      dataIndex: 'deliveryOrderQuantity',
      key: 'deliveryOrderQuantity',
    },
    {
      title: 'Unit',
      dataIndex: 'deliveryOrderUnit',
      key: 'deliveryOrderUnit',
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
        {selectedDO.status != 'Pending' && selectedDO.isApprover == true && (
          <Grid container justifyContent="flex-end">
            <Button size="small" variant="contained" onClick={DOPrintAction}>
              Print
            </Button>
          </Grid>
        )}
        <Grid alignItems="left">
          {(selectedDO.isApprover == true ||
            selectedDO.isChecker == true ||
            selectedDO.isAuthorizer == true) && (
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
                      label="Delivery Order Req Date"
                      value={selectedDO.date}
                    ></Controls.Input>
                    <Controls.Input
                      disabled
                      variant="outlined"
                      label="Store Keeper"
                      value={selectedDO.storeKeeperName}
                    ></Controls.Input>
                    <Controls.Input
                      disabled
                      variant="outlined"
                      label="Delivery Order Prepared By"
                      value={selectedDO.preparedByName}
                    ></Controls.Input>
                    <Controls.Input
                      disabled
                      variant="outlined"
                      label="Delivery Order Received By"
                      value={selectedDO.receivedByName}
                    ></Controls.Input>
                    {selectedDO.checkedByName != null &&
                      selectedDO.authorizedByName != null && (
                        <Controls.Input
                          disabled
                          variant="outlined"
                          label="Authorized By"
                          value={selectedDO.authorizedByName}
                        ></Controls.Input>
                      )}
                    {selectedDO.checked == true && (
                      <Controls.Input
                        disabled
                        variant="outlined"
                        label="Checked By"
                        value={selectedDO.checkedByName}
                      ></Controls.Input>
                    )}
                    {selectedDO.approvedByName != null && (
                      <Controls.Input
                        disabled
                        variant="outlined"
                        label="Approved By"
                        value={selectedDO.approvedByName}
                      ></Controls.Input>
                    )}
                    <Controls.Input
                      disabled
                      variant="outlined"
                      label="Status"
                      value={
                        selectedDO.status == 'Accepted'
                          ? 'Approved'
                          : selectedDO.status
                      }
                    ></Controls.Input>
                    {/* Render the "Checked By" field only if the user is an Authorizer and the 'checkedById' is null */}
                    {selectedDO.status == 'Pending' &&
                      selectedDO.isAuthorizer == true &&
                      selectedDO.checked == null && (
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
                    {selectedDO.status == 'Pending' &&
                      (selectedDO.checked == null ||
                        selectedDO.checked == false) &&
                      selectedDO.checkedById ==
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
                    {(selectedDO.isApprover == true ||
                      selectedDO.isChecker == true ||
                      formik.values.checked == true ||
                      selectedDO.isAuthorizer == true ||
                      selectedDO.isChecker == true) &&
                      selectedDO.status == 'Pending' && (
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
              {(selectedDO.isApprover == true ||
                selectedDO.isChecker == true ||
                formik.values.checked == true ||
                selectedDO.isAuthorizer == true ||
                selectedDO.isChecker == true) &&
                selectedDO.status == 'Pending' && (
                  <Grid>
                    {' '}
                    <Upload
                      defaultFileList={[...fileList]}
                      beforeUpload={beforeUpload}
                      className="upload-list-inline"
                      maxCount={1}
                    >
                      <ButtonAnt
                        icon={<UploadOutlined translate={undefined} />}
                      >
                        Delivery Order File
                      </ButtonAnt>
                      <br />
                      {fileRequired ? (
                        <span className="text-danger">
                          Delivery Order is Required
                        </span>
                      ) : null}

                      {validFileFormat ? (
                        <span className="text-danger">
                          Invalid file format, Please upload a valid document in
                          PDF, DOC, DOCX format only!
                        </span>
                      ) : null}
                    </Upload>
                  </Grid>
                )}
              {(selectedDO.isApprover == true ||
                selectedDO.isChecker == true ||
                formik.values.checked == true ||
                selectedDO.isAuthorizer == true ||
                selectedDO.isChecker == true) &&
                selectedDO.status == 'Pending' && (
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
            </Form>
          )}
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
                            DELIVERY ORDER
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
                      M/s _____________________________________________________
                    </span>
                    <span>
                      Date : <u>{selectedDO.date}</u>
                    </span>
                  </div>
                  <div
                    style={{
                      display: 'flex',
                      marginTop: '30px',
                      fontSize: '16px',
                    }}
                  >
                    <span>
                      We have dispatched the goods listed here below as per our
                      Contract / Purchase order dated _________________.
                    </span>
                  </div>

                  <div
                    style={{
                      display: 'flex',
                      fontSize: '16px',
                      marginBottom: '30px',
                    }}
                  >
                    <span>
                      Please kindly acknowledge receipt by signing in the
                      appropriate space provided.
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

                        <div
                          style={{
                            display: 'flex',
                            marginTop: '30px',
                            fontSize: '16px',
                          }}
                        >
                          <span>
                            We confirm receipt of the above listed goods in good
                            condition and found them in accordance with our
                            contract / purchase order.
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
                            Delivered By: <u>{selectedDO.preparedByName}</u>{' '}
                          </span>
                          <span>
                            Received By: <u>{selectedDO.receivedByName}</u>{' '}
                          </span>
                        </div>
                        <div
                          style={{
                            display: 'flex',
                            justifyContent: 'space-between',
                          }}
                        >
                          <span>Signature : _________________________ </span>
                          <span>Signature : _________________________ </span>
                        </div>
                        <div
                          style={{
                            display: 'flex',
                            justifyContent: 'space-between',
                          }}
                        >
                          <span>Date : _________________________ </span>
                          <span>Date : _________________________ </span>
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
  deliveryorderconsignorstate:
    state.DELIVERYORDER_REDUCER.deliveryorderconsignorstate,
  deliveryorderitemstate: state.DELIVERYORDER_REDUCER.deliveryorderitemstate,
  companynamestate: state.COMPANY_REDUCER.companynamestate,
  userState: state.ROLE_MANAGEMENT_REDUCER.userState,
  total: state.DELIVERYORDER_REDUCER.total,
})

const mapActionsToProps = {
  fetchAllDeliveryItems: actionCreators.fetchAllDeliveryItems,
  fetchCompany: actionCompany.fetchCompany,
  fetchAllCompany: actionCompany.fetchAll,
  fetchAllUser: actionUser.GetAll,
  updateDO: actionCreators.update,
}

export default connect(mapStateToProps, mapActionsToProps)(DetailDO as any)
