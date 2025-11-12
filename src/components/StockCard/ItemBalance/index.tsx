import React, { useEffect, useRef, useState } from 'react'
import { connect } from 'react-redux'
import { Grid, IconButton, Paper, Tooltip } from '@mui/material'
import { Typographyh6 } from '../../../uicontrols/Typography'
import Button from '@mui/material/Button'
import { Card, Dropdown, Input, Menu, Space, Table } from 'antd'
import { CollectionQuery } from '../../../shared/collection-query/collection.model'
import { userStorageService } from '../../../shared/service/user-storage-services'
import { useNavigate } from 'react-router-dom'
import { CSVLink } from 'react-csv'
import exportPDF from '../../../shared/service/importPdf'
import { PDF } from '../../../shared/service/model/pdf'
import { DownOutlined } from '@ant-design/icons'
import { useReactToPrint } from 'react-to-print'
import Backdrop from '@mui/material/Backdrop'
import Box from '@mui/material/Box'
import Modal from '@mui/material/Modal'
import Fade from '@mui/material/Fade'
import Typography from '@mui/material/Typography'
import MailOutlineIcon from '@mui/icons-material/MailOutline'
import PhoneInTalkIcon from '@mui/icons-material/PhoneInTalk'
import OpenInBrowserIcon from '@mui/icons-material/OpenInBrowser'
import { appUrl } from '../../../AppURI'
import axios from 'axios'
import { userService } from '../../../auth/user-services'

const style = {
  position: 'absolute',
  top: '50%',
  left: '50%',
  right: '25%',
  transform: 'translate(-50%, -50%)',
  width: 800,
  bgcolor: 'background.paper',
  border: '2px solid gray',
  boxShadow: 10,
  borderRadius: 2,
  p: 4,
  overflow: 'scroll',
  height: '95%',
  display: 'block',
}

interface CONTROL_STATE {
  name: string
  unitOfMeasurementName: string
}

const initialFieldValues: CONTROL_STATE = {
  name: '',
  unitOfMeasurementName: '',
}

const typographydata = {
  data: 'Item Balance',
}
const ItemBalance = ({ ...props }) => {
  const [pageSize, setPageSize] = useState(10)
  const [pageNumber, setPageNumber] = useState(5)
  const [isLoading, setIsLoading] = useState(false)
  const [viewMode, setViewMode] = useState('list')
  const navigate = useNavigate()
  const [open, setOpen] = React.useState(false)
  const handleOpen = () => setOpen(true)
  const handleClose = () => setOpen(false)
  const [request, setRequest] = useState<CollectionQuery>({
    pageNumber: 1,
    pageSize: 5,
    filters: [],
  })
  useEffect(() => {
    if (userStorageService.currentUserPermission('View Item') === false) {
      navigate('/unauthorizedPrivilege')
    }
  }, [])
  const onSearch = (query: string) => {
    setSearch(query)
  }

  const componentRef = useRef<HTMLDivElement>(null)

  const ItemBalancePrint = useReactToPrint({
    content: () => componentRef.current, // Ensure this refers to the correct element
    documentTitle: 'Item Balance',
  })
  const [search, setSearch] = useState('') // Search state
  const [itemBalanceOptions, setItemBalanceOptions] = useState([])
  useEffect(() => {
    const getItemBalanceOption = (url: string = appUrl + 'StockCards') => {
      axios
        .create({
          headers: {
            Authorization: `Bearer ${userService.token}`,
          },
        })
        .get(
          `${url}/get-stock-item-reponse-list?search=${encodeURIComponent(search)}`
        )
        .then((rowdata) => setItemBalanceOptions(rowdata.data))
        .catch((err) => console.log(err))
      return
    }
    getItemBalanceOption()
  }, [search])
  const dataSource: any[] = itemBalanceOptions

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
      key: 'unitOfMeasurementName',
      dataIndex: 'unitOfMeasurementName',
    },
    {
      title: 'Balance',
      key: 'balance',
      dataIndex: 'balance',
    },
    {
      title: 'Unit Price',
      key: 'initialUnitPrice',
      dataIndex: 'initialUnitPrice',
    },
    {
      title: 'Item taken by Consignor',
      key: 'consignorStockItemReportList',
      render: (text: any, record: any, index: number) => (
        <>
          {record.consignorStockItemReportList.map((item: any, idx: number) => (
            <div key={idx}>
              <div>
                {item.name}, Quantity: ({item.quantity})
              </div>
            </div>
          ))}
        </>
      ),
    },
  ]

  const columnsListForPrint: any = [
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
      key: 'unitOfMeasurementName',
      dataIndex: 'unitOfMeasurementName',
    },
    {
      title: 'Balance',
      key: 'balance',
      dataIndex: 'balance',
    },
    {
      title: 'Unit Price',
      key: 'initialUnitPrice',
      dataIndex: 'initialUnitPrice',
    },
    {
      title: 'Item taken by Consignor',
      key: 'consignorStockItemReportList',
      render: (text: any, record: any, index: number) => (
        <>
          {record.consignorStockItemReportList.map((item: any, idx: number) => (
            <div key={idx}>
              <div>
                {item.name}, Quantity: ({item.quantity})
              </div>
            </div>
          ))}
        </>
      ),
    },
  ]

  const exportAll = () => {
    // Preprocess the data to add the 'No.' column
    const formattedItems = itemBalanceOptions.map(
      (item: any, index: number) => ({
        No: index + 1, // Add sequential numbering
        itemName: item.itemName,
        unitOfMeasurementName: item.unitOfMeasurementName,
        balance: item.balance,
        initialUnitPrice: item.initialUnitPrice,
        consignorStockItemReportList: item.consignorStockItemReportList
          ? item.consignorStockItemReportList
              .map(
                (consignor: any) =>
                  `${consignor.name}, Quantity: (${consignor.quantity})`
              )
              .join(' | ')
          : '', // Handle empty consignor list
      })
    )

    // Define columns
    const visibleColumn = [
      { name: 'No.', key: 'No' }, // Now it has a valid key!
      { name: 'Item Description', key: 'itemName' },
      { name: 'Unit', key: 'unitOfMeasurementName' },
      { name: 'Balance', key: 'balance' },
      { name: 'Unit Price', key: 'initialUnitPrice' },
      { name: 'Item taken by Consignor', key: 'consignorStockItemReportList' },
    ]

    // PDF configuration
    const pdfConfig: PDF = {
      fileName: 'Item Balance Report',
      size: 'A4',
      title: 'List of Item Balance Report',
      orientation: 'portrait',
      unit: 'pt',
    }

    // Export the formatted data
    exportPDF({
      items: formattedItems, // Pass preformatted data
      visibleColumn: visibleColumn,
      pdfConfig: pdfConfig,
    })
  }

  const formattedExecl = itemBalanceOptions.map((item: any) => ({
    itemName: item.itemName,
    unitOfMeasurementName: item.unitOfMeasurementName,
    balance: item.balance,
    initialUnitPrice: item.initialUnitPrice,
    consignorStockItemReportList: item.consignorStockItemReportList
      ? item.consignorStockItemReportList
          .map(
            (consignor: any) =>
              `${consignor.name}, Quantity: (${consignor.quantity})`
          )
          .join(' | ')
      : '', // Handle cases where the list is empty or undefined
  }))

  const Execlheaders = [
    {
      label: 'Item Description',
      key: 'itemName',
    },
    {
      label: 'Unit',
      key: 'unitOfMeasurementName',
    },
    {
      label: 'Balance',
      key: 'balance',
    },
    {
      label: 'Unit Price',
      key: 'initialUnitPrice',
    },
    {
      label: 'Item taken by Consignor',
      key: 'consignorStockItemReportList', // Now this key contains a pre-formatted string
    },
  ]

  const menu = (
    <Menu
      items={[
        {
          key: '1',
          label: <a onClick={exportAll}>PDF</a>,
        },
        {
          key: '2',
          label: (
            <CSVLink
              filename="Item Balance.csv"
              title="List of Item Balance"
              data={formattedExecl} // Use the formatted data
              headers={Execlheaders}
            >
              Excel
            </CSVLink>
          ),
        },
        {
          key: '3',
          label: <a onClick={handleOpen}>Print</a>,
        },
      ]}
    />
  )

  const [selectedRowKeys, setSelectedRowKeys] = useState<any[]>([])
  const onSelectChange = (newSelectedRowKeys: any[], selectedRows: any[]) => {
    setSelectedRowKeys(newSelectedRowKeys)
  }
  const rowSelection = {
    selectedRowKeys,
    onChange: onSelectChange,
  }

  return (
    <div className="appcontainer">
      {userStorageService.currentUserPermission('View Item') === true && (
        <Grid container spacing={0}>
          <Grid item xs={12} sm={12}>
            <div className="row">
              <div className="pull-left viewdesc">
                {viewMode === 'list' ? (
                  <Typographyh6 data={typographydata.data} />
                ) : (
                  ''
                )}
              </div>
            </div>
            <div className="ag-theme-alpine flex">
              {viewMode === 'list' && (
                <Card className="w-full">
                  <div>
                    <div className="flex">
                      {/* export  */}
                      <div className="pull-left actionbut">
                        <Dropdown
                          overlay={menu}
                          placement="bottom"
                          arrow={{ pointAtCenter: true }}
                        >
                          <Button size="small" variant="contained">
                            <div className="font-medium">Export DASHBOARD</div>
                            <DownOutlined
                              translate={undefined}
                              style={{ marginLeft: '2px' }}
                            />
                          </Button>
                        </Dropdown>

                        <Modal
                          aria-labelledby="transition-modal-title"
                          aria-describedby="transition-modal-unitOfMeasurementName"
                          open={open}
                          onClose={handleClose}
                          closeAfterTransition
                          BackdropComponent={Backdrop}
                          BackdropProps={{
                            timeout: 500,
                          }}
                        >
                          <Fade in={open}>
                            <Box sx={style}>
                              <Typography
                                id="transition-modal-title"
                                variant="h6"
                                component="h2"
                              >
                                <Button
                                  size="small"
                                  variant="contained"
                                  onClick={ItemBalancePrint}
                                >
                                  Print
                                </Button>
                                <Button
                                  size="small"
                                  className="ml-4"
                                  variant="contained"
                                  color="error"
                                  onClick={handleClose}
                                >
                                  Cancel
                                </Button>
                              </Typography>
                              <div ref={componentRef}>
                                <Grid item xs={12}>
                                  <div style={{ margin: '5%' }}>
                                    <Grid container spacing={1}>
                                      <Grid item xs={12}>
                                        <div className="unverheaderholder">
                                          <div
                                            className="rowb"
                                            style={{
                                              margin: '0px !important',
                                              display: 'flex',
                                              flexWrap: 'wrap',
                                            }}
                                          >
                                            <Grid
                                              item
                                              xs={6}
                                              style={{
                                                textAlign: 'center',
                                                marginBottom: '50px',
                                              }}
                                            >
                                              <h1>
                                                <b>KDH Engineering PLC</b>
                                              </h1>
                                              <PhoneInTalkIcon />
                                              +251970102030
                                            </Grid>
                                            <Grid
                                              item
                                              xs={6}
                                              style={{
                                                textAlign: 'center',
                                                marginBottom: '50px',
                                              }}
                                            >
                                              <OpenInBrowserIcon />{' '}
                                              <b> kdh-eng.com</b>
                                            </Grid>
                                          </div>
                                        </div>
                                        <Table
                                          rowKey={(obj) => obj.id}
                                          size="small"
                                          dataSource={dataSource}
                                          columns={columnsListForPrint}
                                          pagination={false}
                                        />
                                      </Grid>
                                    </Grid>
                                  </div>
                                </Grid>
                              </div>
                            </Box>
                          </Fade>
                        </Modal>
                      </div>

                      <div className="pull-right search">
                        <div className="search-container">
                          <div className="search">
                            <Input
                              placeholder="input search text"
                              addonAfter="search"
                              onKeyUp={(event: any) =>
                                onSearch(event.target.value)
                              }
                            />
                          </div>
                        </div>
                      </div>
                    </div>
                    <Table
                      rowKey={(obj) => obj.id}
                      size="small"
                      dataSource={dataSource}
                      columns={columnsList}
                      pagination={{
                        pageSize: pageSize,
                        total: props.total,
                        onChange: (pageNumber: any, pageSize: any) => {
                          setPageNumber(pageNumber)
                          setPageSize(pageSize)
                        },
                        defaultPageSize: 5,
                      }}
                    />
                  </div>
                </Card>
              )}
            </div>
          </Grid>
        </Grid>
      )}
    </div>
  )
}

const mapStateToProps = (state: any) => ({})

const mapActionsToProps = {}
export default connect(mapStateToProps, mapActionsToProps)(ItemBalance as any)
