import React, { useEffect, useRef, useState } from 'react'
import { connect } from 'react-redux'
import * as actionCreators from '../../../state/actionCreators/fixedItemRequestAction'
import * as actionWarehouse from '../../../state/actionCreators/warehouseReqAction'
import CreateFixedItemRequest from '../Create'
import EditFixedItemRequest from '../Edit'
import DetailFixedItem from '../Detail'
import { Grid, IconButton, Paper, Tooltip } from '@mui/material'
import { Typographyh6 } from '../../../uicontrols/Typography'
import Button from '@mui/material/Button'
import AddIcon from '@mui/icons-material/AddTask'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faPrint, faEdit, faArchive } from '@fortawesome/free-solid-svg-icons'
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
import ApartmentIcon from '@mui/icons-material/Apartment'
import { AnyAaaaRecord } from 'dns'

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
  date: string
  approvalStatus: string
  fixedItemRequestId: any
  isFixedItemRequest: any
}

const initialFieldValues: CONTROL_STATE = {
  date: '',
  approvalStatus: '',
  fixedItemRequestId: '',
  isFixedItemRequest: true,
}

const breadcrumpdata = [
  {
    urllink: '/home',
    icon: <IconDashboard />,
    label: 'Home',
  },
  {
    icon: <ApartmentIcon />,

    label: 'Fixed Item',
  },
  {
    icon: '',
    label: 'Fixed Item',
  },
]

const typographydata = {
  data: 'Fixed Item Request',
}
const FixedItemRequest = ({ ...props }) => {
  const [pageSize, setPageSize] = useState(10)
  const [pageNumber, setPageNumber] = useState(5)
  const [isLoading, setIsLoading] = useState(false)
  const [viewMode, setViewMode] = useState('list')
  const [selectedFixedItemRequest, setselectedFixedItemRequest] = useState()
  const navigate = useNavigate()
  const [open, setOpen] = React.useState(false)
  const handleOpen = () => setOpen(true)
  const handleClose = () => setOpen(false)
  const [isCreated, setIsCreated] = useState(false)

  const [request, setRequest] = useState<CollectionQuery>({
    pageNumber: 1,
    pageSize: 5,
    filters: [],
  })
  useEffect(() => {
    if (
      userStorageService.currentUserPermission('View Fixed Item Request') ===
      false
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
  // *********** Code Started For:- Notification and Confirmation Dialog UseState is define here.***********
  const DeleteSuccess = () => {
    setSelectedRowKeys([])
    setIsLoading(false)
    setNotify({
      isOpen: true,
      message: 'Success Alert:- Fixed Item Request is successfully Deleted.',
      type: 'primary',
    })
  }
  const DeleteError = () => {
    setIsLoading(false)
    setNotify({
      isOpen: true,
      message: ' Failure Alert:- Fixed Item Request NOT Deleted successfully !',
      type: 'error',
    })
  }
  // ***********Code Started For:- Delete Popup called by edit icon button clicked***********
  //@ts-ignore
  const onDelete = (id) => {
    setConfirmDialog({
      ...confirmDialog,
      isOpen: false,
    })
    try {
      props.deleteFixedItemRequest(id, DeleteSuccess, DeleteError)
    } catch {
      DeleteError()
    }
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
    props.fetchAllFixedItemRequest(onFetchAllSuccess, onFetchAllError, request)
  }, [request])

  const componentRef = useRef<HTMLTableElement>(null)
  const FixedItemRequestPrint = useReactToPrint({
    content: () => componentRef.current,
    documentTitle: 'Company',
  })

  const FixedItemRequestPrintAction = () => {
    FixedItemRequestPrint()
  }

  const onCreateError = (action: any) => {
    setNotify({
      isOpen: true,
      message: action,
      type: 'error',
    })
    setTimeout(() => {
      setIsCreated(false)
    }, 2000)
  }
  const onCreateSuccess = () => {
    setNotify({
      isOpen: true,
      message:
        'Success Alert:- Warehouse Requisition is Created Successfully !',
      type: 'primary',
    })
    setTimeout(() => {
      window.location.reload()
      setIsCreated(false)
    }, 2000)
  }
  const dataSource: any[] = props.fixeditemrequeststate

  const sendWarehouseRequisition = (id: any) => {
    const selectedFixedItemReq = dataSource.find((item) => item.id === id)

    if (selectedFixedItemReq) {
      // Prepare the updated values
      const updatedValues = {
        ...selectedFixedItemReq,
        isFixedItemRequest: true,
        purpose: 'For Fixed Item',
        fixedItemRequestId: selectedFixedItemReq.id,
      }
      props.createWareHouse(updatedValues, onCreateSuccess, onCreateError)
    }
  }
  const columnsList: any = [
    {
      title: 'Requested By',
      key: 'createdByName',
      dataIndex: 'createdByName',
    },
    {
      title: 'Approval Status',
      key: 'approvalStatus',
      dataIndex: 'approvalStatus',
    },
    {
      title: 'Date',
      key: 'date',
      dataIndex: 'date',
    },

    {
      title: 'Action',
      key: 'action',
      render: (record: any) => {
        return (
          <Space size="large">
            {record.createdBy == userStorageService.getCurrentUser().id &&
              record.checked != true &&
              userStorageService.currentUserPermission(
                'Update Fixed Item Request'
              ) && (
                <Tooltip title="Edit">
                  <IconButton
                    onClick={() => {
                      setselectedFixedItemRequest(record)
                      setViewMode('edit')
                    }}
                    aria-label="edit"
                    color="primary"
                  >
                    <FontAwesomeIcon icon={faEdit} fontSize="small" />
                  </IconButton>
                </Tooltip>
              )}
            {userStorageService.currentUserPermission(
              'View Fixed Item Request'
            ) && (
              <Tooltip title="Detail">
                <IconButton
                  onClick={() => {
                    setselectedFixedItemRequest(record)
                    setViewMode('detail')
                  }}
                  aria-label="detail"
                  color="secondary"
                >
                  <FontAwesomeIcon icon={faPrint} fontSize="small" />
                </IconButton>
              </Tooltip>
            )}
            {record.approvalStatus == 'Accepted' &&
              (record.isSendWearHouseRquesition == false ||
                record.isSendWearHouseRquesition == null) &&
              userStorageService.currentUserPermission(
                'Update Fixed Item Request'
              ) && (
                <Tooltip title="Send Warehouse Req">
                  <Button
                    color="primary"
                    variant="outlined"
                    onClick={() => {
                      setselectedFixedItemRequest(record)
                      sendWarehouseRequisition(record.id)
                    }}
                  >
                    Send Warehouse Req
                  </Button>
                </Tooltip>
              )}
            {record.createdBy == userStorageService.getCurrentUser().id &&
              record.approvalStatus == 'Pending' &&
              record.checkedById == null &&
              userStorageService.currentUserPermission(
                'Delete Fixed Item Request'
              ) && (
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
      title: 'Requested By',
      key: 'createdByName',
      dataIndex: 'createdByName',
    },
    {
      title: 'Approval Status',
      key: 'approvalStatus',
      dataIndex: 'approvalStatus',
    },
    {
      title: 'Date',
      key: 'date',
      dataIndex: 'date',
    },
  ]

  const exportAll = () => {
    const visibleColumn = [
      {
        name: 'Requested By',
        key: 'createdByName',
      },
      {
        name: 'Approval Status',
        key: 'approvalStatus',
      },
      {
        name: 'Date',
        key: 'date',
      },
    ]
    const pdfConfig: PDF = {
      fileName: 'Fixed Item Request',
      size: 'A4',
      title: 'List of Fixed Item Request',
      orientation: 'portrait',
      unit: 'pt',
    }
    exportPDF({
      items: props.fixeditemrequeststate,
      visibleColumn: visibleColumn,
      pdfConfig: pdfConfig,
    })
  }

  const execl = props.fixeditemrequeststate
  const Execlheaders = [
    {
      label: 'Requested By',
      key: 'createdByName',
    },
    {
      label: 'Approval Status',
      key: 'approvalStatus',
    },
    {
      label: 'Date',
      key: 'date',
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
              filename="Fixed Item Request"
              title="List of Fixed Item Request"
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
      {userStorageService.currentUserPermission('View Fixed Item Request') ===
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
                {viewMode == 'list' && (
                  <>
                    <div className="pull-right viewbut">
                      {userStorageService.currentUserPermission(
                        'Create Fixed Item Request'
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
                            aria-describedby="transition-modal-approvalStatus"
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
                                    onClick={FixedItemRequestPrintAction}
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
                  <CreateFixedItemRequest
                    //@ts-ignore
                    closeedit={() => setViewMode('list')}
                    viewMode={viewMode}
                    selectedFixedItemRequest={initialFieldValues}
                  />
                </div>
              )}
              {viewMode === 'edit' && (
                <div style={{ width: '100%' }}>
                  <EditFixedItemRequest
                    //@ts-ignore
                    closeedit={() => setViewMode('list')}
                    viewMode={viewMode}
                    selectedFixedItemRequest={selectedFixedItemRequest}
                  />
                </div>
              )}
              {viewMode === 'detail' && (
                <div style={{ width: '100%' }}>
                  <DetailFixedItem
                    //@ts-ignore
                    closeedit={() => setViewMode('list')}
                    viewMode={viewMode}
                    selectedFixedItemRequest={selectedFixedItemRequest}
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
  fixeditemrequeststate: state.FIXED_ITEM_REQUEST_REDUCER.fixeditemrequeststate,
  total: state.FIXED_ITEM_REQUEST_REDUCER.total,
})

const mapActionsToProps = {
  deleteFixedItemRequest: actionCreators.Delete,
  fetchAllFixedItemRequest: actionCreators.fetchAll,
  createWareHouse: actionWarehouse.create,
}
export default connect(
  mapStateToProps,
  mapActionsToProps
)(FixedItemRequest as any)
