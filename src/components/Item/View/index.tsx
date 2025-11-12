import React, { useEffect, useRef, useState } from 'react'
import { connect } from 'react-redux'
import * as actionCreators from '../../../state/actionCreators/itemAction'
import CreateItem from '../Create'
import DetailItem from '../Detail'
import { Grid, IconButton, Paper, Tooltip } from '@mui/material'
import { Typographyh6 } from '../../../uicontrols/Typography'
import Button from '@mui/material/Button'
import AddIcon from '@mui/icons-material/AddTask'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faInfo, faEdit, faArchive } from '@fortawesome/free-solid-svg-icons'
import Notification from '../../../uicontrols/Notification'
import Controls from '../../../uicontrols/commonFormControls/Controls'
import { Card, Col, Dropdown, Input, Menu, Row, Space, Table } from 'antd'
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
import { BreadCrumb } from '../../../uicontrols/BreadCrumb'
import IconDashboard from '@mui/icons-material/Dashboard'
import * as actionUnit from '../../../state/actionCreators/unitOfMeasurementAction'
import * as actionItemType from '../../../state/actionCreators/itemTypeAction'
import * as actionWarehouse from '../../../state/actionCreators/warehouseAction'
import { useFormik } from 'formik'
import { Form } from '../../../uicontrols/commonFormControls/Form'
import { makeStyles } from 'tss-react/mui'
import GradingIcon from '@mui/icons-material/Grading'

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
  description: string
  unitOfMeasurementName: string
}

const initialFieldValues: CONTROL_STATE = {
  name: '',
  description: '',
  unitOfMeasurementName: '',
}

interface SEARCH_STATE {
  unitOfMeasurementId: string
  itemTypeId: any
  warehouseId: any
  unitOfMeasurementName: string
  itemTypeName: string
  warehouseName: string
}
const searchandFilterValues: SEARCH_STATE = {
  unitOfMeasurementId: '',
  itemTypeId: '',
  warehouseId: '',
  unitOfMeasurementName: '',
  itemTypeName: '',
  warehouseName: '',
}
const breadcrumpdata = [
  {
    urllink: '/home',
    icon: <IconDashboard />,
    label: 'Home',
  },
  {
    icon: <GradingIcon />,
    label: 'Stock',
  },
  {
    icon: '',
    label: 'Item',
  },
]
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
const typographydata = {
  data: 'Item',
}
const Item = ({ ...props }) => {
  const [pageSize, setPageSize] = useState(10)
  const [pageNumber, setPageNumber] = useState(5)
  const [isLoading, setIsLoading] = useState(false)
  const [viewMode, setViewMode] = useState('list')
  const [selectedItem, setselectedItem] = useState()
  const navigate = useNavigate()
  const [open, setOpen] = React.useState(false)
  const handleOpen = () => setOpen(true)
  const handleClose = () => setOpen(false)
  const { classes, cx } = useStyles({})
  const [resetKey, setResetKey] = React.useState(0)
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
    setRequest((prev) => {
      return { ...prev, search: query }
    })
  }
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
  // *********** Code Started For:- Notification and Confirmation Dialog UseState is define here.***********
  const DeleteSuccess = () => {
    setSelectedRowKeys([])
    setIsLoading(false)

    setNotify({
      isOpen: true,
      message: 'Success Alert:- Item is successfully Deleted.',
      type: 'primary',
    })
  }
  const DeleteError = (action: any) => {
    setIsLoading(false)
    setNotify({
      isOpen: true,
      message: action,
      type: 'error',
    })
  }
  // ***********Code Started For:- Delete Pupup called by edit icon button clicked***********
  //@ts-ignore
  const onDelete = (id) => {
    setConfirmDialog({
      ...confirmDialog,
      isOpen: false,
    })
    props.deleteItem(id, DeleteSuccess, DeleteError)
  }

  //@ts-ignore

  const onFetchAllSuccess = () => {
    setIsLoading(false)
  }

  const onFetchAllError = () => {
    setIsLoading(false)
  }
  useEffect(() => {
    setIsLoading(true)
    props.fetchAllItem(onFetchAllSuccess, onFetchAllError, request)
  }, [request])
  useEffect(() => {
    props.fetchAllUnit()
  }, [])
  useEffect(() => {
    props.fetchAllItemType()
  }, [])
  useEffect(() => {
    props.fetchAllWarehouse()
  }, [])
  const componentRef = useRef<HTMLTableElement>(null)
  const ItemPrint = useReactToPrint({
    content: () => componentRef.current,
    documentTitle: 'Company',
  })

  const ItemPrintAction = () => {
    ItemPrint()
  }
  const dataSource: any[] = props.itemstate
  const columnsList: any = [
    {
      title: 'Item Description',
      key: 'name',
      dataIndex: 'name',
    },

    {
      title: 'Unit',
      key: 'unitOfMeasurementName',
      dataIndex: 'unitOfMeasurementName',
    },
    {
      title: 'Item Type',
      key: 'itemTypeName',
      dataIndex: 'itemTypeName',
    },
    {
      title: 'Action',
      key: 'action',
      render: (record: any) => {
        return (
          <Space size="large">
            {userStorageService.currentUserPermission('Update Item') && (
              <Tooltip title="Edit">
                <IconButton
                  onClick={() => {
                    setselectedItem(record)
                    setViewMode('edit')
                  }}
                  aria-label="edit"
                  color="primary"
                >
                  <FontAwesomeIcon icon={faEdit} fontSize="small" />
                </IconButton>
              </Tooltip>
            )}
            {userStorageService.currentUserPermission('View Item') && (
              <Tooltip title="Detail">
                <IconButton
                  onClick={() => {
                    setselectedItem(record)
                    setViewMode('detail')
                  }}
                  aria-label="detail"
                  color="secondary"
                >
                  <FontAwesomeIcon icon={faInfo} fontSize="small" />
                </IconButton>
              </Tooltip>
            )}
            {userStorageService.currentUserPermission('Delete Item') && (
              <Tooltip title="Delete">
                <IconButton
                  onClick={() => {
                    setConfirmDialog({
                      isOpen: true,
                      title: 'Are you sure to delete',

                      //@ts-ignore
                      onConfirm: () => {
                        onDelete(record.id)
                      },
                    })
                  }}
                  aria-label="delete"
                  color="error"
                >
                  <FontAwesomeIcon icon={faArchive} fontSize="small" />
                </IconButton>
              </Tooltip>
            )}
          </Space>
        )
      },
    },
  ]
  const columnsListForPrint: any = [
    {
      title: 'Item Description',
      key: 'name',
      dataIndex: 'name',
    },
    {
      title: 'Unit',
      key: 'unitOfMeasurementName',
      dataIndex: 'unitOfMeasurementName',
    },
    {
      title: 'Item Type',
      key: 'itemTypeName',
      dataIndex: 'itemTypeName',
    },
    {
      title: 'Warehouse Name',
      key: 'warehouseName',
      dataIndex: 'warehouseName',
    },
  ]

  const exportAll = () => {
    const visibleColumn = [
      {
        key: 'name',
        name: 'Item Description',
      },

      {
        name: 'Unit',
        key: 'unitOfMeasurementName',
      },
      {
        name: 'Item Type',
        key: 'itemTypeName',
      },
      {
        name: 'Warehouse Name',
        key: 'warehouseName',
      },
    ]
    const pdfConfig: PDF = {
      fileName: 'Item',
      size: 'A4',
      title: 'List of Item',
      orientation: 'portrait',
      unit: 'pt',
    }
    exportPDF({
      items: props.itemstate,
      visibleColumn: visibleColumn,
      pdfConfig: pdfConfig,
    })
  }

  const execl = props.itemstate
  const Execlheaders = [
    {
      label: 'Item Description',
      key: 'name',
    },
    {
      label: 'Unit',
      key: 'unitOfMeasurementName',
    },
    {
      label: 'Item Type',
      key: 'itemTypeName',
    },
    {
      label: 'Warehouse Name',
      key: 'warehouseName',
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
              filename="Item"
              title="List of Item"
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

  const [selectedRowKeys, setSelectedRowKeys] = useState<any[]>([])
  const onSelectChange = (newSelectedRowKeys: any[], selectedRows: any[]) => {
    setSelectedRowKeys(newSelectedRowKeys)
  }
  const rowSelection = {
    selectedRowKeys,
    onChange: onSelectChange,
  }

  //fetch unit, item type and warehouse name

  const unitOptions = props.unitOfMeasurementnamestate.map((item: any) => ({
    id: item.id,
    name: item.name,
  }))

  const getSelectedUnit = (value: string) =>
    unitOptions.find((option: { name: string }) => option.name === value)

  const itemtypeOptions = props.itemtypenamestate.map((item: any) => ({
    id: item.id,
    name: item.name,
  }))

  const getSelectedItemType = (value: string) =>
    itemtypeOptions.find((option: { name: string }) => option.name === value)

  const warehouseOptions = props.warehousenamestate.map((item: any) => ({
    id: item.id,
    name: item.name,
  }))

  const getSelectedWarehouse = (value: string) =>
    warehouseOptions.find((option: { name: string }) => option.name === value)

  //formik start here
  const formik = useFormik({
    initialValues: searchandFilterValues,
    onSubmit: (values) => {
      const fiterValues: any = `/get-filter?warehouseId=${values.warehouseId}&unitId=${values.unitOfMeasurementId}&itemTypeId=${values.itemTypeId}`
      props.fetchFilter(fiterValues, onFetchAllSuccess, onFetchAllError)
    },
  })
  // reset
  const onReset = () => {
    formik.resetForm({
      values: searchandFilterValues,
    })
    setResetKey((prevKey) => prevKey + 1) // Update key to force re-render
    props.fetchAllItem(onFetchAllSuccess, onFetchAllError, request)
  }
  return (
    <div className="appcontainer">
      {userStorageService.currentUserPermission('View Item') === true && (
        <Grid container spacing={0}>
          <div className="row">
            <div className="pull-right">
              {/* BreadCrumpdata */}
              <Paper elevation={8} className="breadcrump">
                <BreadCrumb data={breadcrumpdata} />
              </Paper>
            </div>
          </div>
          <Grid item xs={12} sm={12}>
            <Paper elevation={8} className="viewholder">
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
                              <Col xs={24} sm={12} md={12} lg={8}>
                                <Controls.AutocompleteComponent
                                  key={resetKey}
                                  name="unitOfMeasurementId"
                                  label="Unit Of Measurement"
                                  value={formik.values.unitOfMeasurementName}
                                  onChange={(value: string) => {
                                    const selectedOption =
                                      getSelectedUnit(value)
                                    formik.setFieldValue(
                                      'unitOfMeasurementId',
                                      selectedOption?.id || ''
                                    )
                                    formik.setFieldValue(
                                      'unitOfMeasurementName',
                                      selectedOption?.name || ''
                                    )
                                  }}
                                  error={
                                    formik.touched.unitOfMeasurementId &&
                                    formik.errors.unitOfMeasurementId
                                      ? formik.errors.unitOfMeasurementId
                                      : null
                                  }
                                  options={unitOptions}
                                />
                              </Col>
                              <Col xs={24} sm={12} md={12} lg={8}>
                                <Controls.AutocompleteComponent
                                  key={resetKey} // Add key to force re-render
                                  name="itemTypeId"
                                  label="Item Type"
                                  value={formik.values.itemTypeName || null}
                                  onChange={(value: string) => {
                                    const selectedOption =
                                      getSelectedItemType(value)
                                    formik.setFieldValue(
                                      'itemTypeId',
                                      selectedOption?.id || ''
                                    )
                                  }}
                                  error={
                                    formik.touched.itemTypeId &&
                                    formik.errors.itemTypeId
                                      ? formik.errors.itemTypeId
                                      : null
                                  }
                                  options={itemtypeOptions}
                                />
                              </Col>
                              <Col xs={24} sm={12} md={12} lg={8}>
                                <Controls.AutocompleteComponent
                                  key={resetKey}
                                  name="warehouseId"
                                  label="Warehouse"
                                  value={formik.values.warehouseName || null}
                                  onChange={(value: string) => {
                                    const selectedOption =
                                      getSelectedWarehouse(value)
                                    formik.setFieldValue(
                                      'warehouseId',
                                      selectedOption?.id || ''
                                    )
                                    formik.setFieldValue(
                                      'warehouseName',
                                      selectedOption?.name || ''
                                    )
                                  }}
                                  error={
                                    formik.touched.warehouseId &&
                                    formik.errors.warehouseId
                                      ? formik.errors.warehouseId
                                      : null
                                  }
                                  options={warehouseOptions}
                                />
                              </Col>
                            </Row>
                            <Grid item xs={12} className="buttonholderform">
                              <Button
                                color="primary"
                                variant="contained"
                                type="submit"
                                className={classes.smMargin}
                                onClick={() => {
                                  setViewMode('list')
                                }}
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
            </Paper>
          </Grid>
          <Grid item xs={12} sm={12}>
            <Paper elevation={8} className="viewholder">
              <div className="row">
                <div className="pull-left viewdesc">
                  {viewMode === 'list' ? (
                    <Typographyh6 data={typographydata.data} />
                  ) : (
                    ''
                  )}
                </div>
                {viewMode == 'list' && (
                  <>
                    <div className="pull-right viewbut">
                      {userStorageService.currentUserPermission(
                        'Create Item'
                      ) && (
                        <Button
                          variant="contained"
                          startIcon={<AddIcon />}
                          onClick={() => {
                            setViewMode('new')
                          }}
                        >
                          Create
                        </Button>
                      )}
                    </div>
                  </>
                )}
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
                              <div className="font-medium">
                                Export DASHBOARD
                              </div>
                              <DownOutlined
                                translate={undefined}
                                style={{ marginLeft: '2px' }}
                              />
                            </Button>
                          </Dropdown>

                          <Modal
                            aria-labelledby="transition-modal-title"
                            aria-describedby="transition-modal-description"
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
                                    onClick={ItemPrintAction}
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
                                                <h1>
                                                  <b> </b>
                                                </h1>{' '}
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

              {viewMode === 'new' && (
                <div style={{ width: '100%' }}>
                  <CreateItem
                    //@ts-ignore
                    closeedit={() => setViewMode('list')}
                    viewMode={viewMode}
                    selectedItem={initialFieldValues}
                  />
                </div>
              )}
              {viewMode === 'edit' && (
                <div style={{ width: '100%' }}>
                  <CreateItem
                    //@ts-ignore
                    closeedit={() => setViewMode('list')}
                    viewMode={viewMode}
                    selectedItem={selectedItem}
                  />
                </div>
              )}
              {viewMode === 'detail' && (
                <div style={{ width: '100%' }}>
                  <DetailItem
                    //@ts-ignore
                    closeedit={() => setViewMode('list')}
                    viewMode={viewMode}
                    selectedItem={selectedItem}
                  />
                </div>
              )}
            </Paper>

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
  itemstate: state.ITEM_REDUCER.itemstate,
  total: state.ITEM_REDUCER.total,
  unitOfMeasurementnamestate:
    state.UNITOFMEASURMENT_REDUCER.unitOfMeasurementnamestate,
  itemtypenamestate: state.ITEMTYPE_REDUCER.itemtypenamestate,
  warehousenamestate: state.WAREHOUSE_REDUCER.warehousenamestate,
})

const mapActionsToProps = {
  deleteItem: actionCreators.Delete,
  fetchAllItem: actionCreators.fetchAll,
  fetchAllUnit: actionUnit.fetchUnitOfMeasurement,
  fetchAllItemType: actionItemType.fetchItemType,
  fetchAllWarehouse: actionWarehouse.fetchWarehouse,
  fetchFilter: actionCreators.fetchFilter,
}
export default connect(mapStateToProps, mapActionsToProps)(Item as any)
