import React, { useEffect, useRef, useState } from 'react'
import { Button, Grid } from '@mui/material'
import { Form } from '../../../uicontrols/commonFormControls/Form'
import { connect } from 'react-redux'
import Controls from '../../../uicontrols/commonFormControls/Controls'
import { Card, Table } from 'antd'
import { CloseCircleOutlined } from '@ant-design/icons'
import * as actionCreators from '../../../state/actionCreators/binCardAction'
import logo from '../../../shared/UserPhotos/KDHLogo.jpg'
import { useReactToPrint } from 'react-to-print'
import { useFormik } from 'formik'

interface RowProps {
  children: React.ReactNode // Explicitly type children
  [key: string]: any // Allow other props (like rest props)
}
const DetailBinCard = ({ ...props }) => {
  const [selectedBinCard, setselectedBinCard] = useState<any>(
    props.selectedBinCard
  )

  const [isLoading, setIsLoading] = useState(false)
  const onFetchAllSuccess = () => {
    setIsLoading(false)
  }

  const onFetchAllError = () => {
    setIsLoading(false)
  }
  useEffect(() => {
    setIsLoading(true)
    props.fetchAllBINCARDList(
      onFetchAllSuccess,
      onFetchAllError,
      selectedBinCard.id
    )
  }, [])
  const BINCARDPrintAction = () => {
    BINCARDPrint()
  }

  const componentRef = useRef<HTMLTableElement | null>(null)
  const BINCARDPrint = useReactToPrint({
    content: () => componentRef.current,
    documentTitle: 'GRN of KDH Engineering PLC',
  })
  const [notify, setNotify] = useState({
    isOpen: false,
    message: '',
    type: '',
  })

  const onUpdateSuccess = () => {
    setNotify({
      isOpen: true,
      message: 'Success Alert:- Approver Level is Updated successfully !',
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

  const formik = useFormik({
    initialValues: selectedBinCard,
    onSubmit: (values) => {
      props.updateBinCard(
        selectedBinCard.id,
        values,
        onUpdateSuccess,
        onUpdateError
      )
    },
  })
  const dataSource: any[] = props.bincardliststate
  const columnsList: any = [
    {
      title: 'No.',
      dataIndex: 'number',
      render: (_: any, __: any, index: number) => index + 1, // Generates sequential numbers starting from 1
    },
    {
      title: 'Date',
      key: 'date',
      dataIndex: 'date',
    },
    {
      title: 'Ref:',
      dataIndex: 'Ref:',
      key: 'Ref:',
    },
    {
      title: 'Supplier/User',
      dataIndex: 'preparedBy',
      key: 'Supplier/User',
    },
    {
      title: 'Quantity Received',
      dataIndex: 'quantityReceived',
      key: 'quantityReceived',
    },
    {
      title: 'Quantity Issued',
      dataIndex: 'quantityIssued',
      key: 'quantityIssued',
    },
    {
      title: 'Balance',
      dataIndex: 'balance',
      key: 'balance',
    },
    {
      title: 'Remarks',
      dataIndex: 'remarks',
      key: 'remarks',
      render: (_: any, record: any) => (
        <Controls.Input
          variant="outlined"
          label="Remarks"
          {...formik.getFieldProps(`remarks.${record.key}`)} // Use dynamic field names based on the record key
          error={
            formik.touched.remarks && formik.errors.remarks
              ? formik.errors.remarks
              : ''
          }
          onBlur={(e: React.ChangeEvent<HTMLInputElement>) => {
            const updatedRemarks = e.target.value
            // Update formik state dynamically
            formik.setFieldValue(`remarks.${record.key}`, updatedRemarks)
          }}
        />
      ),
    },
  ]
  const stockNumber = dataSource[0]?.stockNumber // Replace 0 with the desired index

  return (
    <div className="insidefrontcontainer">
      <Card
        extra={
          <a onClick={props.closeedit}>
            <CloseCircleOutlined translate={undefined} />
          </a>
        }
      >
        <Grid container justifyContent="flex-end">
          <Button size="small" variant="contained" onClick={BINCARDPrintAction}>
            Print
          </Button>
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
                          <td rowSpan={3} className="logo-section">
                            <img
                              src={logo}
                              alt="Company Logo"
                              className="logo-image"
                            />
                          </td>
                          <td className="company-name" colSpan={2}>
                            KDH Engineering PLC
                          </td>
                          <td className="form-no">FORM NO: KDH-011</td>
                        </tr>

                        {/* Middle Row */}
                        <tr>
                          <td className="grn-title" colSpan={3}>
                            BIN Card / STOCK Card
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
                      marginBottom: '30px',
                    }}
                  >
                    <span>
                      BIN Card No:<u>{stockNumber}</u>
                    </span>
                    <span>Item Type: _____________________________</span>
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
                          <span>
                            Prepared No: _____________________________
                          </span>
                          <span>
                            Approved By: _____________________________
                          </span>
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
    </div>
  )
}
const mapStateToProps = (state: any) => ({
  bincardliststate: state.BINCARD_REDUCER.bincardliststate,
  total: state.BINCARD_REDUCER.total,
})

const mapActionsToProps = {
  fetchAllBINCARDList: actionCreators.fetchAllBINCARDList,
  updateCompany: actionCreators.update,
}

export default connect(mapStateToProps, mapActionsToProps)(DetailBinCard as any)
