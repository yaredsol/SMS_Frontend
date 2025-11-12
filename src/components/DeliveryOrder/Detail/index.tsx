import React, { useEffect, useRef, useState } from 'react'
import { Button, FormControl, Grid, MenuItem } from '@mui/material'
import { Form } from '../../../uicontrols/commonFormControls/Form'
import { connect } from 'react-redux'
import Controls from '../../../uicontrols/commonFormControls/Controls'
import { Card, Col, Row, Table, Upload } from 'antd'
import { CloseCircleOutlined, UploadOutlined } from '@ant-design/icons'
import { useReactToPrint } from 'react-to-print'
import * as actionCreators from '../../../state/actionCreators/deliveryOrderAction'
import * as actionPerforma from '../../../state/actionCreators/performaAction'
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

interface CONTROL_STATE {
  status: any
  deliverAttachement: any
  checkedById: any
}

const initialFieldValues: CONTROL_STATE = {
  status: '',
  deliverAttachement: '',
  checkedById: '',
}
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
      message: 'Success Alert:- DO Request is Updated successfully !',
      type: 'primary',
    })
    setTimeout(() => {
      props.closeedit()
      window.location.reload()
      setIsUpdating(false)
    }, 2000)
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
        if (fileList.length === 0 && values.status == 'Accepted') {
          // Set error states if any file is missing or required
          if (fileList.length === 0) {
            setFileRequired(true) // Main file required
            setIsUpdating(false) // Set updating state before submission
          } else {
            setFileRequired(false)
          }
        } else {
          setFileRequired(false)
          if (values.checked == null && selectedDO.isChecker == true) {
            chekedStatusError()
          } else {
            if (
              values.status == 'Pending' &&
              (values.checkedById == null || values.checkedById == '') &&
              selectedDO.isAuthorizer == true
            ) {
              checkedByError()
            } else {
              const formData = new FormData()
              fileList.forEach((file: any) => {
                formData.append('deliverFileAttachement', file)
              })
              if (values.checkedById == null) {
                formData.append(
                  'checkedById',
                  userStorageService.getCurrentUser().id
                )
              } else {
                formData.append('checkedById', values.checkedById)
              }
              formData.append('status', values.status)

              if (values.checked != null) {
                formData.append('checked', values.checked)
              }
              formData.append('isClientRequest', values.isClientRequest)

              props.updateDO(
                selectedDO.id,
                formData,
                onUpdateSuccess,
                onUpdateError
              )
            }
          }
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

  useEffect(() => {
    props.fetchAllPerformaAccessory(onFetchAllSuccess, onFetchAllError)
  }, [])
  const dataSource2: any[] = props.performaaccessorystate

  // Merge accessory items into performa items
  const mergedDataSource = dataSource.map((item) => {
    const accessories = dataSource2.filter(
      (accessory) =>
        accessory.performaInvoiceItemsId === item.performaInvoiceItemsId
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
      key: 'deliveryOrderItemName',
      render: (text: any, record: any, index: number) => (
        <>
          <div>{record.deliveryOrderItemName}</div>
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
      dataIndex: 'deliveryOrderUnit',
      key: 'deliveryOrderUnit',
    },
    {
      title: 'QTY',
      dataIndex: 'deliveryOrderQuantity',
      key: 'deliveryOrderQuantity',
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
        {selectedDO.checked == true && (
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
                            GOODS DELIVERY NOTE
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
                      {/* Client Name: <u>{selectedDO.clientName}</u> */}
                      M/s ____________________________________________
                    </span>
                    <span>
                      Date : <u>{selectedDO.date}</u>
                      <br />
                      No : <u>{selectedDO.id}</u>
                    </span>
                  </div>
                  <div
                    style={{
                      display: 'flex',
                      marginTop: '30px',
                      fontSize: '14px',
                    }}
                  >
                    <span>
                      WE HAVE DESPATCHED THE GOODS LISTED HERE BELOW AS PER OUR
                      CONTRACT/ PURCHASE ORDER DATED _________________.
                    </span>
                  </div>

                  <div
                    style={{
                      display: 'flex',
                      fontSize: '14px',
                      marginBottom: '30px',
                    }}
                  >
                    <span>
                      PLEASE KINDLY ACKNOWLEDGE RECEIPT BY SIGNING IN THE
                      APPROPRIATE SPACE PROVIDED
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
                            fontSize: '14px',
                          }}
                        >
                          <span>
                            WE CONFIRM RECEIPT OF THE ABOVE LISTED GOODS IN GOOD
                            CONDITION AND FOUND THEM IN ACCORDANCE WITH OUR
                            CONTRACT / PURCHASE ORDER.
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
                            DELIVERED BY: <u>{selectedDO.preparedByName}</u>{' '}
                          </span>
                          <span>RECEIVED BY: _________________________</span>
                        </div>
                        <div
                          style={{
                            display: 'flex',
                            justifyContent: 'space-between',
                          }}
                        >
                          <span>SIGNATURE : _________________________ </span>
                          <span>SIGNATURE : _________________________ </span>
                        </div>
                        <div
                          style={{
                            display: 'flex',
                            justifyContent: 'space-between',
                          }}
                        >
                          <span>DATE : _________________________ </span>
                          <span>DATE : _________________________ </span>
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
  deliveryorderstate: state.DELIVERYORDER_REDUCER.deliveryorderstate,
  deliveryorderitemstate: state.DELIVERYORDER_REDUCER.deliveryorderitemstate,
  companynamestate: state.COMPANY_REDUCER.companynamestate,
  userState: state.ROLE_MANAGEMENT_REDUCER.userState,
  total: state.DELIVERYORDER_REDUCER.total,
  performaaccessorystate: state.PERFORMA_REDUCER.performaaccessorystate,
})

const mapActionsToProps = {
  fetchAllDeliveryItems: actionCreators.fetchAllDeliveryItems,
  fetchCompany: actionCompany.fetchCompany,
  fetchAllCompany: actionCompany.fetchAll,
  fetchAllUser: actionUser.GetAll,
  updateDO: actionCreators.update,
  fetchAllPerformaAccessory: actionPerforma.fetchAllAccessory,
}

export default connect(mapStateToProps, mapActionsToProps)(DetailDO as any)
