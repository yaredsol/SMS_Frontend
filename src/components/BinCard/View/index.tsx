import React, { useEffect, useRef, useState } from 'react'
import { connect } from 'react-redux'
import * as actionCreators from '../../../state/actionCreators/binCardAction'
import DetailBinCard from '../Detail'
import { Grid, Paper, Tooltip } from '@mui/material'
import { Typographyh6 } from '../../../uicontrols/Typography'
import Button from '@mui/material/Button'
import Notification from '../../../uicontrols/Notification'
import Controls from '../../../uicontrols/commonFormControls/Controls'
import { Card, Col, Dropdown, Input, Menu, Row, DatePicker, Table } from 'antd'
import { DownOutlined } from '@ant-design/icons'
import { userStorageService } from '../../../shared/service/user-storage-services'
import { CSVLink } from 'react-csv'
import exportPDF from '../../../shared/service/importPdf'
import { PDF } from '../../../shared/service/model/pdf'
import { useNavigate } from 'react-router-dom'
import { useReactToPrint } from 'react-to-print'
import Backdrop from '@mui/material/Backdrop'
import Box from '@mui/material/Box'
import Modal from '@mui/material/Modal'
import Fade from '@mui/material/Fade'
import Typography from '@mui/material/Typography'
import * as actionCompany from '../../../state/actionCreators/companyAction'
import * as actionItem from '../../../state/actionCreators/itemAction'
import * as actionWarehouse from '../../../state/actionCreators/warehouseAction'
import { appUrl } from '../../../AppURI'
import { useFormik } from 'formik'
import { Form } from '../../../uicontrols/commonFormControls/Form'
import { makeStyles } from 'tss-react/mui'
import dayjs from 'dayjs'
import * as Yup from 'yup'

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

interface RowProps {
  children: React.ReactNode // Explicitly type children
  [key: string]: any // Allow other props (like rest props)
}
const typographydata = {
  data: 'Bin Card',
}

interface SEARCH_STATE {
  warehouseId: any
  itemId: any
  startDate: any
  endDate: any
  date: any
}
const searchandFilterValues: SEARCH_STATE = {
  warehouseId: '',
  itemId: '',
  startDate: '',
  endDate: '',
  date: '',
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
const BinCards = ({ ...props }) => {
  const [pageSize, setPageSize] = useState(10)
  const [pageNumber, setPageNumber] = useState(5)
  const [isLoading, setIsLoading] = useState(false)
  const [viewMode, setViewMode] = useState('list')
  const [advancedMode, setAdvancedMode] = useState('list')
  const [selectedBinCard, setselectedBinCard] = useState()
  const { classes, cx } = useStyles({})
  const navigate = useNavigate()
  const [open, setOpen] = React.useState(false)
  const handleOpen = () => setOpen(true)
  const handleClose = () => setOpen(false)

  // Introduce a state to trigger re-render
  const [resetKey, setResetKey] = React.useState(0)

  useEffect(() => {
    if (userStorageService.currentUserPermission('View Bin Card') === false) {
      navigate('/unauthorizedPrivilege')
    }
  }, [])

  const warehouseOptions = props.warehousenamestate.map((item: any) => ({
    id: item.id,
    name: item.name,
  }))

  const getSelectedWarehouse = (value: string) =>
    warehouseOptions.find((option: { name: string }) => option.name === value)

  // *********** Code Started For:- Notification and Confirmation Dialog UseState is define here.***********
  const [notify, setNotify] = useState({
    isOpen: false,
    message: '',
    type: '',
  })
  const [confirmDialog, setConfirmDialog] = useState({
    isOpen: false,
    title: '',
    subTitle: '',
  })

  const onFetchAllSuccess = () => {
    setIsLoading(false)
  }

  const onFetchAllError = () => {
    setIsLoading(false)
  }

  useEffect(() => {
    props.fetchCompany()
  }, [])

  useEffect(() => {
    props.fetchWarehouse()
  }, [])

  useEffect(() => {
    props.fetchItem()
  }, [])
  const componentRef = useRef<HTMLTableElement>(null)
  const BinCardPrint = useReactToPrint({
    content: () => componentRef.current,
    documentTitle: 'Bin Card',
  })

  const BinCardPrintAction = () => {
    BinCardPrint()
  }

  const companyOptions = props.companynamestate.map((item: any) => ({
    id: item.id,
    name: item.name,
    logo: item.logo,
  }))

  const dataSource: any[] = props.bincardstate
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
      title: 'Reference',
      dataIndex: 'stockNumber',
      key: 'stockNumber',
    },

    // {
    //   title: 'Supplier/User',
    //   dataIndex: 'supplierOrUser',
    //   key: 'supplierOrUser',
    // },
    // {
    //   title: 'Purchase Requestion',
    //   dataIndex: 'purchaseRequestionName',
    //   key: 'purchaseRequestionName',
    // },

    {
      title: 'In',
      dataIndex: 'quantityReceived',
      key: 'quantityReceived',
    },
    {
      title: 'Out',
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
      width: 250,
    },
  ]

  const exportAll = () => {
    // Preprocess the data to add the 'No.' column
    const formattedItems = props.bincardstate.map(
      (item: any, index: number) => ({
        number: index + 1, // Add sequential numbering
        date: item.date,
        stockNumber: item.stockNumber,
        quantityReceived: item.quantityReceived,
        quantityIssued: item.quantityIssued,
        balance: item.balance,
        remarks: item.remarks,
      })
    )

    // Define columns with valid keys
    const visibleColumn = [
      { name: 'No.', key: 'number' }, // Now it has a valid key!
      { name: 'Date', key: 'date' },
      { name: 'Reference', key: 'stockNumber' },
      { name: 'In', key: 'quantityReceived' },
      { name: 'Out', key: 'quantityIssued' },
      { name: 'Balance', key: 'balance' },
      { name: 'Remarks', key: 'remarks' },
    ]

    // PDF configuration
    const pdfConfig: PDF = {
      fileName: 'Bin Card',
      size: 'A4',
      title: 'List of Bin Card',
      orientation: 'portrait',
      unit: 'pt',
    }

    // Export the preformatted data
    exportPDF({
      items: formattedItems, // Pass preformatted data
      visibleColumn: visibleColumn,
      pdfConfig: pdfConfig,
    })
  }

  const execl = props.bincardstate
  const Execlheaders = [
    {
      label: 'Date',
      key: 'date',
    },
    {
      label: 'Reference',
      key: 'stockNumber',
    },

    {
      label: 'In',
      key: 'quantityReceived',
    },
    {
      label: 'Out',
      key: 'quantityIssued',
    },
    {
      label: 'Balance',
      key: 'balance',
    },
    {
      label: 'Remarks',
      key: 'remarks',
      width: 250,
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
              filename="Bin Card"
              title="List of Bin Card"
              data={execl}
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
  const validationSchema = Yup.object().shape({
    itemId: Yup.string().required('Item is required !'),
    warehouseId: Yup.string().required('Warehouse is required !'),
  })

  const formik = useFormik({
    initialValues: searchandFilterValues,
    onSubmit: (values) => {
      const fiterValues: any = `/get-filter?startDate=${values.startDate}& endDate=${values.endDate}&itemId=${values.itemId}&wareHouseId=${values.warehouseId}`

      props.fetchFiter(fiterValues, onFetchAllSuccess, onFetchAllError)
    },
    validationSchema: validationSchema,
  })

  const itemOptions = props.itemnamestate
    .filter((item: any) => item.warehouseId === formik.values.warehouseId)
    .map((item: any) => ({
      id: item.id,
      name: item.name,
    }))

  const getSelectedItem = (value: string) =>
    itemOptions.find((option: { name: string }) => option.name === value)

  // Modify the reset function to update the key
  const onReset = () => {
    formik.resetForm({
      values: searchandFilterValues,
    })
    setResetKey((prevKey) => prevKey + 1) // Update key to force re-render
    setAdvancedMode('list')
    const fiterValues: any = `/get-filter?startDate=${''}& endDate=${''}&itemId=${''}&wareHouseId=${''}`

    props.fetchFiter(fiterValues, onFetchAllSuccess, onFetchAllError)
  }

  return (
    <div className="appcontainer">
      {userStorageService.currentUserPermission('View Bin Card') === true && (
        <Grid container spacing={0}>
          <Grid item xs={12} sm={12}>
            {viewMode == 'list' && (
              <Card
                title={
                  viewMode === 'list' ? (
                    <Typographyh6 data={typographydata.data} />
                  ) : (
                    ''
                  )
                }
                className="viewholder"
              >
                <div className="row">
                  <div className="ag-theme-alpine flex">
                    <div className="w-full">
                      <Grid alignItems="left">
                        <Form
                          autoComplete="off"
                          noValidate
                          onSubmit={formik.handleSubmit}
                        >
                          <Row gutter={[16, 16]}>
                            <Col
                              xs={12}
                              sm={8}
                              md={6}
                              lg={3}
                              style={{ minWidth: '200px' }}
                            >
                              <DatePicker
                                format="YYYY-MM-DD"
                                required
                                placeholder="Start Date"
                                value={
                                  formik.values.startDate
                                    ? dayjs(
                                        formik.values.startDate,
                                        'YYYY-MM-DD'
                                      )
                                    : null
                                }
                                onChange={(startDate) =>
                                  formik.setFieldValue(
                                    'startDate',
                                    startDate
                                      ? startDate.format('YYYY-MM-DD')
                                      : ''
                                  )
                                }
                                onBlur={formik.handleBlur}
                                style={{
                                  width: '100%',
                                  height: '52px',
                                  margin: '7px 0px',
                                  maxWidth: '100%', // Ensures it doesn't overflow
                                }}
                              />
                            </Col>
                            <Col
                              xs={12}
                              sm={8}
                              md={6}
                              lg={3}
                              style={{ minWidth: '200px' }}
                            >
                              <DatePicker
                                format="YYYY-MM-DD"
                                required
                                placeholder="End Date"
                                value={
                                  formik.values.endDate
                                    ? dayjs(formik.values.endDate, 'YYYY-MM-DD')
                                    : null
                                }
                                onChange={(endDate) =>
                                  formik.setFieldValue(
                                    'endDate',
                                    endDate ? endDate.format('YYYY-MM-DD') : ''
                                  )
                                }
                                onBlur={formik.handleBlur}
                                style={{
                                  width: '100%',
                                  height: '52px',
                                  margin: '7px 0px',
                                  maxWidth: '100%', // Ensures it doesn't overflow
                                }}
                              />
                            </Col>
                            <Col xs={24} sm={12} md={8} lg={6}>
                              <Controls.AutocompleteComponent
                                key={resetKey} // Add key to force re-render
                                name="warehouseId"
                                label="Warehouse"
                                value={formik.values}
                                onChange={(value: string) => {
                                  const selectedOption =
                                    getSelectedWarehouse(value)
                                  formik.setFieldValue(
                                    'warehouseId',
                                    selectedOption?.id || ''
                                  )
                                }}
                                error={
                                  formik.touched.warehouseId &&
                                  formik.errors.warehouseId
                                    ? formik.errors.warehouseId
                                    : null
                                }
                                options={warehouseOptions}
                                required
                              />
                            </Col>
                            <Col xs={24} sm={12} md={8} lg={6}>
                              <Controls.AutocompleteComponent
                                key={resetKey} // Add key to force re-render
                                name="itemId"
                                label="Item Description"
                                value={formik.values}
                                onChange={(value: string) => {
                                  const selectedOption = getSelectedItem(value)
                                  formik.setFieldValue(
                                    'itemId',
                                    selectedOption?.id || ''
                                  )
                                }}
                                error={
                                  formik.touched.itemId && formik.errors.itemId
                                    ? formik.errors.itemId
                                    : null
                                }
                                options={itemOptions}
                              />
                            </Col>
                          </Row>

                          <Grid item xs={12} className="buttonholderform">
                            <Button
                              color="primary"
                              variant="contained"
                              type="submit"
                              className={classes.smMargin}
                              // onClick={() => {
                              //   setAdvancedMode('new')
                              // }}
                            >
                              Filter
                            </Button>
                            <Button
                              variant="contained"
                              color="error"
                              className={classes.smMargin}
                              onClick={() => onReset()}
                            >
                              Reset
                            </Button>
                          </Grid>
                        </Form>
                      </Grid>
                    </div>
                  </div>
                </div>
              </Card>
            )}
          </Grid>
          <Grid item xs={12} sm={12}>
            <div className="ag-theme-alpine flex">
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
                        aria-describedby="transition-modal-location"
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
                                onClick={BinCardPrintAction}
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
                                      <div className="grn-container">
                                        <table className="grn-table">
                                          <tbody>
                                            {/* Top Row */}
                                            <tr>
                                              {companyOptions.map(
                                                (company: any) => (
                                                  <>
                                                    <td
                                                      rowSpan={3}
                                                      className="logo-section"
                                                    >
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
                                                    <td
                                                      className="company-name"
                                                      colSpan={2}
                                                    >
                                                      {company.name}
                                                    </td>
                                                  </>
                                                )
                                              )}
                                              <td className="form-no">
                                                FORM NO: KDH-011
                                              </td>
                                            </tr>

                                            {/* Middle Row */}
                                            <tr>
                                              <td
                                                className="grn-title"
                                                colSpan={3}
                                              >
                                                BIN Card / STOCK Card
                                              </td>
                                            </tr>
                                          </tbody>
                                        </table>
                                      </div>
                                      <Grid container spacing={3}>
                                        {' '}
                                        {/* Increased spacing between items */}
                                        <Grid item xs={12}>
                                          <Card>
                                            {dataSource.length > 0 && (
                                              <Grid
                                                container
                                                spacing={{ xs: 1, md: 2 }}
                                                columns={{
                                                  xs: 4,
                                                  sm: 8,
                                                  md: 12,
                                                }}
                                              >
                                                <Grid item xs={2} sm={4} md={4}>
                                                  <div>
                                                    <b>Item Description:</b>{' '}
                                                    {dataSource[0].itemName}
                                                  </div>
                                                  <div>
                                                    <b>Unit of Measure:</b>{' '}
                                                    {
                                                      dataSource[0]
                                                        .unitOfMeasurementName
                                                    }
                                                  </div>
                                                  <div>
                                                    <b>Item Type:</b>{' '}
                                                    {dataSource[0].catagory}
                                                  </div>
                                                </Grid>
                                                <Grid item xs={2} sm={4} md={4}>
                                                  <div>
                                                    <b>Warehouse Name:</b>{' '}
                                                    {dataSource[0].wareHouse}
                                                  </div>
                                                  <div>
                                                    <b>Location:</b>{' '}
                                                    {dataSource[0].location}
                                                  </div>
                                                  <div>
                                                    <b>No:</b>{' '}
                                                    {dataSource[0].id}
                                                  </div>
                                                </Grid>
                                              </Grid>
                                            )}
                                          </Card>
                                        </Grid>
                                      </Grid>

                                      <Table
                                        loading={isLoading}
                                        rowKey={(obj) => obj.id}
                                        size="small"
                                        dataSource={dataSource}
                                        columns={columnsList}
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
                  </div>
                  <Grid container spacing={3}>
                    <Grid item xs={12}>
                      <br />
                      <Card>
                        {dataSource.length > 0 && (
                          <Grid
                            container
                            spacing={{ xs: 2, md: 3 }}
                            columns={{ xs: 4, sm: 8, md: 12 }}
                          >
                            <Grid item xs={2} sm={4} md={4}>
                              <div>
                                <b>Item Description:</b>{' '}
                                {dataSource[0].itemName}
                              </div>
                              <div>
                                <b>Unit of Measure:</b>{' '}
                                {dataSource[0].unitOfMeasurementName}
                              </div>
                            </Grid>
                            <Grid item xs={2} sm={4} md={4}>
                              <div>
                                <b>Item Type:</b> {dataSource[0].catagory}
                              </div>
                              <div>
                                <b>Warehouse Name:</b> {dataSource[0].wareHouse}
                              </div>
                            </Grid>
                            <Grid item xs={2} sm={4} md={4}>
                              <div>
                                <b>Location:</b> {dataSource[0].location}
                              </div>
                              <div>
                                <b>No:</b> {dataSource[0].id}
                              </div>
                            </Grid>
                          </Grid>
                        )}
                      </Card>
                    </Grid>
                  </Grid>
                  {/* table */}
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
            </div>
            {viewMode === 'detail' && (
              <div style={{ width: '100%' }}>
                <DetailBinCard
                  //@ts-ignore
                  closeedit={() => setViewMode('list')}
                  viewMode={viewMode}
                  selectedBinCard={selectedBinCard}
                />
              </div>
            )}

            <Notification notify={notify} setNotify={setNotify} />

            <Controls.ConfirmationDialog
              confirmDialog={confirmDialog}
              setConfirmDialog={setConfirmDialog}
            />
          </Grid>
        </Grid>
      )}
    </div>
  )
}

const mapStateToProps = (state: any) => ({
  bincardstate: state.BINCARD_REDUCER.bincardstate,
  companynamestate: state.COMPANY_REDUCER.companynamestate,
  itemnamestate: state.ITEM_REDUCER.itemnamestate,
  warehousenamestate: state.WAREHOUSE_REDUCER.warehousenamestate,
  loading: state.BINCARD_REDUCER.loading,
  total: state.BINCARD_REDUCER.total,
})

const mapActionsToProps = {
  fetchAllBinCard: actionCreators.fetchAll,
  fetchCompany: actionCompany.fetchCompany,
  fetchItem: actionItem.fetchWarehouseItem,
  fetchWarehouse: actionWarehouse.fetchWarehouse,
  fetchFiter: actionCreators.fetchFiter,
}
export default connect(mapStateToProps, mapActionsToProps)(BinCards as any)
