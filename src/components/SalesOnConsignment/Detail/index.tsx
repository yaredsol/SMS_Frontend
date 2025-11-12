import React, { useEffect, useRef, useState } from 'react'
import { Button, Grid } from '@mui/material'
import { Form } from '../../../uicontrols/commonFormControls/Form'
import { connect } from 'react-redux'
import Controls from '../../../uicontrols/commonFormControls/Controls'
import { Card, Table } from 'antd'
import { CloseCircleOutlined } from '@ant-design/icons'
import { useReactToPrint } from 'react-to-print'
import * as actionCreators from '../../../state/actionCreators/salesConRetAction'
// import "./GRNHeader.css";
import logo from '../../../shared/UserPhotos/KDHLogo.jpg'

interface RowProps {
  children: React.ReactNode // Explicitly type children
  [key: string]: any // Allow other props (like rest props)
}
const DetailSalesOnConsignment = ({ ...props }) => {
  const [selectedSalesOnConsignment, setselectedSalesOnConsignment] =
    useState<any>(props.selectedSalesOnConsignment)
  const [isLoading, setIsLoading] = useState(false)
  const onFetchAllSuccess = () => {
    setIsLoading(false)
  }

  const onFetchAllError = () => {
    setIsLoading(false)
  }
  useEffect(() => {
    setIsLoading(true)
    props.fetchAllSalesOnConsignmentList(
      onFetchAllSuccess,
      onFetchAllError,
      selectedSalesOnConsignment.id
    )
  }, [])
  const SalesOnConsignmentPrintAction = () => {
    SalesOnConsignmentPrint()
  }

  const componentRef = useRef<HTMLTableElement | null>(null)
  const SalesOnConsignmentPrint = useReactToPrint({
    content: () => componentRef.current,
    documentTitle: 'Sales On Consignment of KDH Engineering PLC',
  })

  const dataSource: any[] = props.salesonconsignmentliststate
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
      title: 'Quantity',
      dataIndex: 'quantity',
      key: 'quantity',
    },
    {
      title: 'Unit Price',
      dataIndex: 'distributorUnitPrice',
      key: 'distributorUnitPrice',
    },
    {
      title: 'Total Price',
      dataIndex: 'distributorTotalPrice',
      key: 'distributorTotalPrice',
    },
    {
      title: 'Remark',
      dataIndex: 'remarks',
      key: 'remarks',
      width: 250,
    },
  ]
  return (
    <div className="insidefrontcontainer">
      <Grid item xs={12}>
        <Card
          extra={
            <a onClick={props.closeedit}>
              <CloseCircleOutlined translate={undefined} />
            </a>
          }
        >
          <Grid container justifyContent="flex-end">
            <Button
              size="small"
              variant="contained"
              onClick={SalesOnConsignmentPrintAction}
            >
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
                              GOOD RECEIVING NOTE (SalesOnConsignment)
                            </td>
                          </tr>

                          {/* Bottom Row */}
                          <tr>
                            <td className="amharic-title" colSpan={3}>
                              የእቃ መረከቢያ ሰነድ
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
                      <span>Received From: _____________________________</span>
                      <span>Date: _____________________________</span>
                      <span>No: _____________________________</span>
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
                              Requistion No: _____________________________
                            </span>
                            <span>
                              Approved By: _____________________________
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
                              Delivered By: _____________________________
                            </span>
                            <span>
                              Received By: _____________________________
                            </span>
                          </div>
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
      </Grid>
    </div>
  )
}

const mapStateToProps = (state: any) => ({
  salesonconsignmentliststate:
    state.SELS_ON_CONSIGNMENT_REDUCER.salesonconsignmentliststate,
  total: state.SELS_ON_CONSIGNMENT_REDUCER.total,
})

const mapActionsToProps = {
  fetchAllSalesOnConsignmentList: actionCreators.fetchAllSalesOnConsignmentList,
}

export default connect(
  mapStateToProps,
  mapActionsToProps
)(DetailSalesOnConsignment as any)
