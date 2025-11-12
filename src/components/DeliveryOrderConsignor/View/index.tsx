import React, { useEffect, useRef, useState } from 'react'
import { connect } from 'react-redux'
import * as actionCreators from '../../../state/actionCreators/deliveryOrderAction'
import MergeDo from '../merge'
import DetailDO from '../Detail'
import * as actionUser from '../../../state/actionCreators/roleManagementActions'
import { Grid, IconButton, Paper, Tooltip } from '@mui/material'
import { Typographyh6 } from '../../../uicontrols/Typography'
import Button from '@mui/material/Button'
import InsertDriveFileIcon from '@mui/icons-material/InsertDriveFile'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faPrint, faBan, faEdit } from '@fortawesome/free-solid-svg-icons'
import Notification from '../../../uicontrols/Notification'
import Controls from '../../../uicontrols/commonFormControls/Controls'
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
import { BreadCrumb } from '../../../uicontrols/BreadCrumb'
import IconDashboard from '@mui/icons-material/Dashboard'
import { appUrl } from '../../../AppURI'
import MergeTypeIcon from '@mui/icons-material/MergeType'
import { SvgIcon } from '@mui/material'
import BeenhereIcon from '@mui/icons-material/Beenhere'
import * as actionConsignor from '../../../state/actionCreators/consignerRequestAction'
import EditConsignorRequest from '../SoldOut'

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
  address: string
  requestedBy: any
  authorizedBy: any
  warehouseItemsAmount: any
}

const initialFieldValues: CONTROL_STATE = {
  name: '',
  address: '',
  requestedBy: '',
  authorizedBy: '',
  warehouseItemsAmount: '',
}

const breadcrumpdata = [
  {
    urllink: '/home',
    icon: <IconDashboard />,
    label: 'Home',
  },
  {
    icon: <BeenhereIcon />,
    label: 'Consignor',
  },
  {
    icon: '',
    label: 'Delivery Order',
  },
]

const typographydata = {
  data: 'Delivery Order',
}
const DeliveryOrder = ({ ...props }) => {
  const [pageSize, setPageSize] = useState(10)
  const [pageNumber, setPageNumber] = useState(5)
  const [isLoading, setIsLoading] = useState(false)
  const [viewMode, setViewMode] = useState('list')
  const [selectedDO, setselectedDO] = useState()
  const navigate = useNavigate()
  const [open, setOpen] = React.useState(false)
  const handleOpen = () => setOpen(true)
  const handleClose = () => setOpen(false)
  const [request, setRequest] = useState<CollectionQuery>({
    pageNumber: 1,
    pageSize: 5,
    filters: [],
  })
  const [isUpdating, setIsUpdating] = useState(false)

  useEffect(() => {
    if (
      userStorageService.currentUserPermission('View Delivery Order') === false
    ) {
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

  const onFetchAllSuccess = () => {
    setIsLoading(false)
  }

  const onFetchAllError = () => {
    setIsLoading(false)
  }
  useEffect(() => {
    setIsLoading(true)
    props.fetchAllDO(onFetchAllSuccess, onFetchAllError, request)
  }, [request])

  const onUpdateSuccess = () => {
    setNotify({
      isOpen: true,
      message: 'Success Alert:- Consignor Request is Updated successfully !',
      type: 'primary',
    })
    setTimeout(() => {
      props.closeedit()
    }, 2000)
    // window.location.reload()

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
  //@ts-ignore

  const onSold = (id) => {
    setConfirmDialog({
      ...confirmDialog,
      isOpen: false,
    })
    const updatedValues = {
      approvalStatus: 'Pending',
    }
    props.updateConsignerRequest(
      id,
      updatedValues,
      onUpdateSuccess,
      onUpdateError
    )
  }

  const componentRef = useRef<HTMLDivElement>(null)

  const WarehousePrint = useReactToPrint({
    content: () => componentRef.current, // Ensure this refers to the correct element
    documentTitle: 'Warehouse',
  })

  const dataSource: any[] = props.deliveryorderconsignorstate
  const columnsList: any = [
    {
      title: 'Delivery Order Name',
      key: 'name',
      dataIndex: 'name',
    },
    {
      title: 'Consignor Name',
      key: 'consignorName',
      dataIndex: 'consignorName',
    },
    {
      title: 'DO Req date',
      key: 'date',
      dataIndex: 'date',
    },

    {
      title: 'DO Prepared By',
      key: 'preparedByName',
      dataIndex: 'preparedByName',
    },
    {
      title: 'Status',
      key: 'status',
      dataIndex: 'status',
    },
    {
      title: 'Action',
      key: 'action',
      render: (record: any) => {
        return (
          <Space size="large">
            {record.deliverAttachement.filePath != undefined &&
              userStorageService.currentUserPermission(
                'View Delivery Order'
              ) && (
                <Tooltip title="Delivery Order File">
                  <IconButton
                    href={
                      appUrl +
                      `DeliveryOrders/download-file?filePath=${record.deliverAttachement.filePath}`
                    }
                    target="_blank"
                    aria-label="view-file"
                    color="primary"
                  >
                    <InsertDriveFileIcon fontSize="small" />
                  </IconButton>
                </Tooltip>
              )}
            {userStorageService.currentUserPermission(
              'View Delivery Order'
            ) && (
              <Tooltip title="Print">
                <IconButton
                  onClick={() => {
                    setselectedDO(record)
                    setViewMode('detail')
                  }}
                  aria-label="detail"
                  color="secondary"
                >
                  <FontAwesomeIcon icon={faPrint} fontSize="small" />
                </IconButton>
              </Tooltip>
            )}
            { record.createdBy == userStorageService.getCurrentUser().id &&
              userStorageService.currentUserPermission(
                'Update Delivery Order'
              ) && (
                <Tooltip title="Merge Request">
                  <IconButton
                    onClick={() => {
                      setselectedDO(record)
                      setViewMode('mergeRequest')
                    }}
                    aria-label="Merge Request"
                    color="primary"
                  >
                    <SvgIcon component={MergeTypeIcon} fontSize="small" />
                  </IconButton>
                </Tooltip>
              )}
            {record.status == 'Accepted' && (
              <Tooltip title="Edit">
                <IconButton
                  onClick={() => {
                    setselectedDO(record)
                    setViewMode('edit')
                  }}
                  aria-label="edit"
                  color="primary"
                >
                  <FontAwesomeIcon icon={faEdit} fontSize="small" />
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
      title: 'Delivery Order Name',
      key: 'name',
      dataIndex: 'name',
    },
    {
      title: 'Consignor Name',
      key: 'consignorName',
      dataIndex: 'consignorName',
    },
    {
      title: 'DO Req date',
      key: 'date',
      dataIndex: 'date',
    },
    {
      title: 'DO Requested By',
      key: 'requestedBy',
      dataIndex: 'requestedBy',
    },
    {
      title: 'DO Prepared By',
      key: 'preparedByName',
      dataIndex: 'preparedByName',
    },
  ]

  const exportAll = () => {
    const visibleColumn = [
      {
        name: 'Delivery Order Name',
        key: 'name',
      },
      {
        name: 'Consignor Name',
        key: 'consignorName',
      },
      {
        name: 'DO Req date',
        key: 'date',
      },
      {
        name: 'DO Requested By',
        key: 'requestedBy',
      },
      {
        name: 'DO Prepared By',
        key: 'preparedByName',
      },
    ]
    const pdfConfig: PDF = {
      fileName: 'DO',
      size: 'A4',
      title: 'List of DO',
      orientation: 'portrait',
      unit: 'pt',
    }
    exportPDF({
      items: props.deliveryorderconsignorstate,
      visibleColumn: visibleColumn,
      pdfConfig: pdfConfig,
    })
  }

  const execl = props.deliveryorderconsignorstate
  const Execlheaders = [
    {
      label: 'Delivery Order Name',
      key: 'name',
    },
    {
      label: 'Consignor Name',
      key: 'consignorName',
    },
    {
      label: 'DO Req date',
      key: 'date',
    },
    {
      label: 'DO Requested By',
      key: 'requestedBy',
    },
    {
      label: 'DO Prepared By',
      key: 'preparedByName',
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
              filename="DO"
              title="List of DO"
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

  return (
    <div className="appcontainer">
      {userStorageService.currentUserPermission('View Delivery Order') ===
        true && (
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
                                    onClick={WarehousePrint}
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

              {viewMode === 'detail' && (
                <div style={{ width: '100%' }}>
                  <DetailDO
                    //@ts-ignore
                    closeedit={() => setViewMode('list')}
                    viewMode={viewMode}
                    selectedDO={selectedDO}
                  />
                </div>
              )}
              {viewMode === 'mergeRequest' && (
                <div style={{ width: '100%' }}>
                  <MergeDo
                    //@ts-ignore
                    closeedit={() => setViewMode('list')}
                    viewMode={viewMode}
                    selectedDO={selectedDO}
                  />
                </div>
              )}
              {viewMode === 'edit' && (
                <div style={{ width: '100%' }}>
                  <EditConsignorRequest
                    //@ts-ignore
                    closeedit={() => setViewMode('list')}
                    viewMode={viewMode}
                    selectedDO={selectedDO}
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
  deliveryorderconsignorstate:
    state.DELIVERYORDER_REDUCER.deliveryorderconsignorstate,
  total: state.DELIVERYORDER_REDUCER.total,
  userState: state.ROLE_MANAGEMENT_REDUCER.userState,
})

const mapActionsToProps = {
  fetchAllDO: actionCreators.fetchAllConsignor,
  fetchAllUser: actionUser.GetAll,
  updateConsignerRequest: actionConsignor.update,
}

export default connect(mapStateToProps, mapActionsToProps)(DeliveryOrder as any)
