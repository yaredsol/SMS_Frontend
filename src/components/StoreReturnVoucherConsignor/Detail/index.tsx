import React, { useEffect, useRef, useState } from 'react'
import { Button, FormControl, Grid, MenuItem } from '@mui/material'
import { connect } from 'react-redux'
import { Card, Row, Table } from 'antd'
import { CloseCircleOutlined } from '@ant-design/icons'
import { useReactToPrint } from 'react-to-print'
import * as actionCreators from '../../../state/actionCreators/storeReturnVoucherAction'
import * as actionCompany from '../../../state/actionCreators/companyAction'
import '../../GRN/Detail/GRNHeader.css'
import { appUrl } from '../../../AppURI'
import * as actionPerforma from '../../../state/actionCreators/performaAction'

import { userStorageService } from '../../../shared/service/user-storage-services'
import { Form } from '../../../uicontrols/commonFormControls/Form'
import Controls from '../../../uicontrols/commonFormControls/Controls'
import { makeStyles } from 'tss-react/mui'
import { useFormik } from 'formik'
import Notification from '../../../uicontrols/Notification'

interface RowProps {
  children: React.ReactNode // Explicitly type children
  [key: string]: any // Allow other props (like rest props)
}

interface CONTROL_STATE {
  status: any
}

const initialFieldValues: CONTROL_STATE = {
  status: '',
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
const DetailSRN = ({ ...props }) => {
  const { classes, cx } = useStyles({})
  const { className } = props
  const [selectedStoreReturn, setselectedStoreReturn] = useState<any>(
    props.selectedStoreReturn
  )
  const [isLoading, setIsLoading] = useState(false)
  const [isUpdating, setIsUpdating] = useState(false)

  const onFetchAllSuccess = () => {
    setIsLoading(false)
  }

  const onFetchAllError = () => {
    setIsLoading(false)
  }
  useEffect(() => {
    setIsLoading(true)
    props.fetchStoreReturnVoucherList(
      onFetchAllSuccess,
      onFetchAllError,
      selectedStoreReturn.id
    )
  }, [])

  useEffect(() => {
    props.fetchCompany()
  }, [])

  const SRNPrintAction = () => {
    SRVPrint()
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
  const onUpdateSuccess = () => {
    setNotify({
      isOpen: true,
      message: 'Success Alert:- SRV Request is Updated successfully !',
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
  const formik = useFormik({
    initialValues: selectedStoreReturn, // Initial form values are based on selectedStoreReturn
    onSubmit: (values) => {
      if (
        values.status == 'Pending' &&
        selectedStoreReturn.isApprover == true
      ) {
        statusError()
      } else {
        setIsUpdating(true) // Set updating state before submission
        props.updateSRV(
          selectedStoreReturn.id,
          values,
          onUpdateSuccess,
          onUpdateError
        )
      }
    },
  })
  const componentRef = useRef<HTMLTableElement | null>(null)
  const SRVPrint = useReactToPrint({
    content: () => componentRef.current,
    documentTitle: 'SRV of KDH Engineering PLC',
  })

  const dataSource: any[] = props.storereturnvoucherliststate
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
        {selectedStoreReturn.status == 'Accepted' && (
          <Grid container justifyContent="flex-end">
            <Button size="small" variant="contained" onClick={SRNPrintAction}>
              Print
            </Button>
          </Grid>
        )}
        <Grid alignItems="left">
          {
            // Render the form if the current user is either an Approver or Authorizer
            selectedStoreReturn.isApprover == true && (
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
                        label="Issued By"
                        value={selectedStoreReturn.issuedByName}
                      ></Controls.Input>
                      {/* <Controls.Input
                        disabled
                        variant="outlined"
                        label="Received By"
                        value={selectedStoreReturn.receivedByName}
                      ></Controls.Input> */}
                      {/* <Controls.Input
                        disabled
                        variant="outlined"
                        label="Delivered By"
                        value={selectedStoreReturn.deliveredByName}
                      ></Controls.Input> */}

                      {selectedStoreReturn.isApprover == true &&
                        selectedStoreReturn.status == 'Pending' && (
                          <FormControl
                            style={{
                              width: 200,
                              marginTop: 5,
                              marginLeft: 13,
                            }}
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

                {/* Render the buttons only if the status of the selected SRV is 'Pending' */}
                {selectedStoreReturn.isApprover == true &&
                  selectedStoreReturn.status == 'Pending' && (
                    <Grid item xs={6} className="buttonholderform">
                      <>
                        {/* Submit button for updating SRV */}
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
                            STORE RETURN VOUCHER
                          </td>
                        </tr>

                        <tr>
                          <td className="grn-title" colSpan={3}>
                            ዕቃ መመለሻ ማድረጊያ ሰነድ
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
                      Requested by <u>{selectedStoreReturn.consignorName}</u>
                    </span>
                    <span>
                      Requisition Number{' '}
                      <u>{selectedStoreReturn.requisitionNumber}</u>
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
                      Date : <u>{selectedStoreReturn.date}</u>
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
                            ISSUED BY: <u>{selectedStoreReturn.issuedByName}</u>{' '}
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
                        {/* <div
                          style={{
                            display: 'flex',
                            justifyContent: 'space-between',
                            marginTop: '30px',
                          }}
                        >
                          <span>
                            Delivered By:{' '}
                            <u>{selectedStoreReturn.deliveredByName}</u>{' '}
                          </span>
                          <span>
                            Approved By:{' '}
                            <u>{selectedStoreReturn.approvedByName}</u>{' '}
                          </span>
                        </div> */}

                        <div
                          style={{
                            display: 'flex',
                            justifyContent: 'space-between',
                            marginTop: '50px',
                          }}
                        >
                          <span>Distruibution : Original - Accountants</span>
                          <span> 1st Copy- Store</span>
                          <span> 2nd Copy - Pad</span>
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
  storereturnprojectstate:
    state.STORE_RETURN_VOUCHER_REDUCER.storereturnprojectstate,
  storereturnvoucherliststate:
    state.STORE_RETURN_VOUCHER_REDUCER.storereturnvoucherliststate,
  companynamestate: state.COMPANY_REDUCER.companynamestate,
  total: state.STORE_RETURN_VOUCHER_REDUCER.total,
  performaaccessorystate: state.PERFORMA_REDUCER.performaaccessorystate,
})

const mapActionsToProps = {
  fetchStoreReturnVoucherList: actionCreators.fetchAllStoreReturnVoucherList,
  fetchCompany: actionCompany.fetchCompany,
  fetchAllCompany: actionCompany.fetchAll,
  updateSRV: actionCreators.update,
  fetchAllPerformaAccessory: actionPerforma.fetchAllAccessory,
}

export default connect(mapStateToProps, mapActionsToProps)(DetailSRN as any)
