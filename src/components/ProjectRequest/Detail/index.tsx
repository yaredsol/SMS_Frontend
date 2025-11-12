import React, { useEffect, useRef, useState } from 'react'
import { Button, Grid } from '@mui/material'
import { Form } from '../../../uicontrols/commonFormControls/Form'
import { connect } from 'react-redux'
import Controls from '../../../uicontrols/commonFormControls/Controls'
import { Card, Table } from 'antd'
import { CloseCircleOutlined } from '@ant-design/icons'
import { useReactToPrint } from 'react-to-print'
import * as actionCreators from '../../../state/actionCreators/projectRequestAction'
import * as actionCompany from '../../../state/actionCreators/companyAction'
import logo from '../../../shared/UserPhotos/KDHLogo.jpg'
// import './GRNHeader.css'
import '../../GRN/Detail/GRNHeader.css'
import { CollectionQuery } from '../../../shared/collection-query/collection.model'
import { appUrl } from '../../../AppURI'
interface RowProps {
  children: React.ReactNode // Explicitly type children
  [key: string]: any // Allow other props (like rest props)
}
const DetailProjectRequest = ({ ...props }) => {
  const [selectedProforma, setselectedProforma] = useState<any>(
    props.selectedProforma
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
    props.fetchProjectRequest(
      onFetchAllSuccess,
      onFetchAllError,
      selectedProforma.id
    )
  }, [])
  useEffect(() => {
    props.fetchCompany()
  }, [])

  const GRNPrintAction = () => {
    GRNPrint()
  }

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
    name: item.note,
  }))
  const componentRef = useRef<HTMLTableElement | null>(null)
  const GRNPrint = useReactToPrint({
    content: () => componentRef.current,
    documentTitle: 'GRN of KDH Engineering PLC',
  })

  const dataSource: any[] = props.projectitemstate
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
    {
      title: 'Unit Price, Birr',
      dataIndex: 'unitPrice',
      key: 'unitPrice',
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
        <Grid container justifyContent="flex-end">
          <Button size="small" variant="contained" onClick={GRNPrintAction}>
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
                            Project Request Form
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
                            marginTop: '50px',
                            justifyContent: 'center',
                            fontSize: '16px',
                          }}
                        >
                          <span style={{ fontWeight: 'bold' }}> NOTE:</span>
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
  projectitemstate: state.PROJECT_REQUEST_REDUCER.projectitemstate,
  companynamestate: state.COMPANY_REDUCER.companynamestate,
  total: state.PROJECT_REQUEST_REDUCER.total,
})

const mapActionsToProps = {
  fetchProjectRequest: actionCreators.fetchProjectRequest,
  fetchCompany: actionCompany.fetchCompany,
  fetchAllCompany: actionCompany.fetchAll,
}

export default connect(
  mapStateToProps,
  mapActionsToProps
)(DetailProjectRequest as any)
