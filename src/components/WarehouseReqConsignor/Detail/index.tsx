import React, { useEffect, useRef, useState } from 'react'
import { Button, FormControl, Grid, MenuItem } from '@mui/material'
import { connect } from 'react-redux'
import { Card, Col, Row, Table } from 'antd'
import { CloseCircleOutlined } from '@ant-design/icons'
import { useReactToPrint } from 'react-to-print'
import * as actionCreators from '../../../state/actionCreators/warehouseReqAction'
import * as actionCompany from '../../../state/actionCreators/companyAction'
import '../../GRN/Detail/GRNHeader.css'
import { appUrl } from '../../../AppURI'
import { makeStyles } from 'tss-react/mui'
import * as actionUser from '../../../state/actionCreators/roleManagementActions'
import * as actionPerforma from '../../../state/actionCreators/performaAction'
import Controls from '../../../uicontrols/commonFormControls/Controls'
import { Form } from '../../../uicontrols/commonFormControls/Form'
import { useFormik } from 'formik'
import { userStorageService } from '../../../shared/service/user-storage-services'
import Notification from '../../../uicontrols/Notification'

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
const DetailWare = ({ ...props }) => {
  const [selectedWarehouse, setselectedWarehouse] = useState<any>(
    props.selectedWarehouse
  )
  const [viewMode, setViewMode] = useState('new')
  const [isLoading, setIsLoading] = useState(false)
  const { classes, cx } = useStyles({})
  const { className } = props
  const [isUpdating, setIsUpdating] = useState(false)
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
  useEffect(() => {
    props.fetchAllUser()
  }, [])

  useEffect(() => {
    props.fetchCompany()
  }, [])

  const [notify, setNotify] = useState({
    isOpen: false,
    message: '',
    type: '',
  })
  const userOptions = Array.isArray(props.userState)
    ? props.userState.map((item: any) => ({
        id: item.id,
        name: item.fullName,
      }))
    : [] // Empty array in case userState is not an array

  const getSelectedUser = (value: string) =>
    userOptions.find((option: { name: string }) => option.name === value)

  const onUpdateSuccess = () => {
    setNotify({
      isOpen: true,
      message:
        'Success Alert:- Warehouse Requisition is Updated successfully !',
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
    initialValues: selectedWarehouse, // Initial form values are based on selectedWarehouse
    onSubmit: (values) => {
      if (
        values.status == 'Pending' &&
        selectedWarehouse.isApprover == true &&
        selectedWarehouse.checked != null
      ) {
        statusError()
      } else {
        if (
          values.status == 'Pending' &&
          (values.checkedById == null || values.checkedById == '') &&
          selectedWarehouse.isAuthorizer == true
        ) {
          checkedByError()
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
      }
    },
  })

  const WarehousePrintAction = () => {
    WarehousePrint()
  }

  const companyOptions = props.companynamestate.map((item: any) => ({
    id: item.id,
    name: item.name,
    logo: item.logo,
  }))

  const componentRef = useRef<HTMLTableElement | null>(null)
  const WarehousePrint = useReactToPrint({
    content: () => componentRef.current,
    documentTitle: 'Warehouse Requisition of KDH Engineering PLC',
  })

  const dataSource: any[] = props.warehousereqitemstate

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
      title: () => (
        <div>
          ተ.ቁ
          <br />
          No.
        </div>
      ),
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
      title: () => (
        <div>
          መግለጫ
          <br />
          DESCRIPTION
        </div>
      ),
      key: 'consignorItemName',
      render: (text: any, record: any, index: number) => (
        <>
          <div>{record.consignorItemName}</div>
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
      title: () => (
        <div>
          መለኪያ
          <br />
          UNIT
        </div>
      ),
      dataIndex: 'consignorUnit',
      key: 'consignorUnit',
    },
    {
      title: () => (
        <div>
          ብዛት
          <br />
          QTY
        </div>
      ),
      dataIndex: 'consignorQuantity',
      key: 'consignorQuantity',
    },
    {
      title: () => (
        <div>
          ምርመራ
          <br />
          REMARKS
        </div>
      ),

      dataIndex: '',
      key: '',
      width: 250,
    },
    // {
    //   title: 'Unit Price',
    //   dataIndex: 'consignorUnitPrice',
    //   key: 'consignorUnitPrice',
    // },
    // {
    //   title: 'Total Price',
    //   dataIndex: 'consignorTotalPrice',
    //   key: 'consignorTotalPrice',
    // },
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
          // Render the "Print" button only if the status of the selected Warehouse is 'Accepted'
          selectedWarehouse.status == 'Accepted' &&
            selectedWarehouse.isApprover == true && (
              <Grid container justifyContent="flex-end">
                <Button
                  size="small"
                  variant="contained"
                  onClick={WarehousePrintAction}
                >
                  Print
                </Button>
              </Grid>
            )
        }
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
                      {selectedWarehouse.authorizedByName != null &&
                        selectedWarehouse.checkedByName != null && (
                          <Controls.Input
                            disabled
                            variant="outlined"
                            label="Warehouse Requisition Authorized By"
                            value={selectedWarehouse.authorizedByName}
                          ></Controls.Input>
                        )}
                      {selectedWarehouse.checkedByName != null && (
                        <Controls.Input
                          disabled
                          variant="outlined"
                          label="Warehouse Requisition Checked By"
                          value={selectedWarehouse.checkedByName}
                        ></Controls.Input>
                      )}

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
                      {(selectedWarehouse.checked != null ||
                        formik.values.checked == true ||
                        selectedWarehouse.isApprover == true ||
                        selectedWarehouse.isAuthorizer == true ||
                        selectedWarehouse.isChecker == true) &&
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
                {(selectedWarehouse.isAuthorizer == true ||
                  selectedWarehouse.isChecker == true ||
                  formik.values.checked == true ||
                  selectedWarehouse.isApprover == true) &&
                  selectedWarehouse.status == 'Pending' && (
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
                            WAREHOUSE REQUISITION FORM
                          </td>
                        </tr>
                        <tr>
                          <td className="grn-title" colSpan={3}>
                            መጋዘን /የስቶር/ መጠየቂያ ቅፅ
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
                      From (Consignor) <u>{selectedWarehouse.cosignorName}</u>
                    </span>
                    <span>
                      ቀን
                      <br />
                      Date : <u>{selectedWarehouse.date}</u>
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
                            justifyContent: 'space-between',
                            marginTop: '30px',
                          }}
                        >
                          <span style={{ flex: 1, textAlign: 'left' }}>
                            ምክንያት
                            <br />
                            Purpose: {selectedWarehouse.purpose}
                          </span>
                        </div>

                        <div
                          style={{
                            display: 'flex',
                            justifyContent: 'space-between',
                            marginTop: '10px',
                          }}
                        >
                          <span style={{ flex: 1, textAlign: 'left' }}>
                            ጠያቂ
                            <br />
                            Requested By:{' '}
                            <u>{selectedWarehouse.requestedByName}</u>{' '}
                          </span>

                          <div style={{ flex: 1, textAlign: 'center' }}>
                            <span style={{ marginRight: '100px' }}>ፊርማ</span>
                            <br />
                            Signature: ____________
                          </div>
                          <div style={{ flex: 1, textAlign: 'right' }}>
                            <span style={{ marginRight: '100px' }}>ቀን</span>
                            <br />
                            Date: ______________
                          </div>
                        </div>
                        <div
                          style={{
                            display: 'flex',
                            justifyContent: 'space-between',
                            marginTop: '5px',
                          }}
                        >
                          <span style={{ flex: 1, textAlign: 'left' }}>
                            ያረጋገጠው
                            <br />
                            Authorized By:{' '}
                            {selectedWarehouse.authorizedByName != null &&
                              selectedWarehouse.checkedByName != null && (
                                <u>{selectedWarehouse.authorizedByName}</u>
                              )}
                          </span>
                          <div style={{ flex: 1, textAlign: 'center' }}>
                            <span style={{ marginRight: '100px' }}>ፊርማ</span>
                            <br />
                            Signature: ____________
                          </div>
                          <div style={{ flex: 1, textAlign: 'right' }}>
                            <span style={{ marginRight: '100px' }}>ቀን</span>
                            <br />
                            Date: ______________
                          </div>
                        </div>
                        <div
                          style={{
                            display: 'flex',
                            justifyContent: 'space-between',
                            marginTop: '5px',
                          }}
                        >
                          <span style={{ flex: 1, textAlign: 'left' }}>
                            ያጸደቀው
                            <br />
                            Approved By:{' '}
                            <u>{selectedWarehouse.approvedByName}</u>{' '}
                          </span>
                          <div style={{ flex: 1, textAlign: 'center' }}>
                            <span style={{ marginRight: '100px' }}>ፊርማ</span>
                            <br />
                            Signature: ____________
                          </div>
                          <div style={{ flex: 1, textAlign: 'right' }}>
                            <span style={{ marginRight: '100px' }}>ቀን</span>
                            <br />
                            Date: ______________
                          </div>
                        </div>
                        <div
                          style={{
                            display: 'flex',
                            justifyContent: 'space-between',
                            marginTop: '5px',
                          }}
                        >
                          <span style={{ flex: 1, textAlign: 'left' }}>
                            <br />
                            Checked By:{' '}
                            {selectedWarehouse.checkedByName != null &&
                              selectedWarehouse.checked == true && (
                                <u>{selectedWarehouse.checkedByName}</u>
                              )}
                          </span>
                          <div style={{ flex: 1, textAlign: 'center' }}>
                            <span style={{ marginRight: '100px' }}>ፊርማ</span>
                            <br />
                            Signature: ____________
                          </div>
                          <div style={{ flex: 1, textAlign: 'right' }}>
                            <span style={{ marginRight: '100px' }}>ቀን</span>
                            <br />
                            Date: ______________
                          </div>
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
  warehousereqstate: state.WAREHOUSEREQ_REDUCER.warehousereqstate,
  warehousereqitemstate: state.WAREHOUSEREQ_REDUCER.warehousereqitemstate,
  companynamestate: state.COMPANY_REDUCER.companynamestate,
  total: state.WAREHOUSEREQ_REDUCER.total,
  performaaccessorystate: state.PERFORMA_REDUCER.performaaccessorystate,
  userState: state.ROLE_MANAGEMENT_REDUCER.userState,
})

const mapActionsToProps = {
  fetchWarehouseReqItems: actionCreators.fetchWarehouseReqItems,
  updateWarehouseReq: actionCreators.update,
  fetchCompany: actionCompany.fetchCompany,
  fetchAllCompany: actionCompany.fetchAll,
  fetchAllUser: actionUser.GetAll,
  fetchAllPerformaAccessory: actionPerforma.fetchAllAccessory,
}

export default connect(mapStateToProps, mapActionsToProps)(DetailWare as any)
