import React, { useEffect, useRef, useState } from 'react'
import { connect } from 'react-redux'
import * as actionCreators from '../../../state/actionCreators/consignerRequestAction'
import * as actionWarehouse from '../../../state/actionCreators/warehouseReqAction'
import CreateConsignorRequest from '../Create'
import EditConsignorRequest from '../Edit'
import DetailConsignorRequest from '../Detail'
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
import BeenhereIcon from '@mui/icons-material/Beenhere'
import OpenInBrowserIcon from '@mui/icons-material/OpenInBrowser'
import { BreadCrumb } from '../../../uicontrols/BreadCrumb'
import IconDashboard from '@mui/icons-material/Dashboard'
import SendWarehouseReq from '../SendWarehouseReq'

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
  consignor: string
  consignorRepresentative: string
  isConsinerRequest: any
  cosinorRequestId: any
}

const initialFieldValues: CONTROL_STATE = {
  consignor: '',
  consignorRepresentative: '',
  isConsinerRequest: '',
  cosinorRequestId: '',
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
    label: 'Consignor Request',
  },
]
const typographydata = {
  data: 'Consignor Request',
}
const ConsignorRequest = ({ ...props }) => {
  const [pageSize, setPageSize] = useState(10)
  const [pageNumber, setPageNumber] = useState(5)
  const [isLoading, setIsLoading] = useState(false)
  const [viewMode, setViewMode] = useState('list')
  const [selectedConsignorRequest, setselectedConsignorRequest] = useState()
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
  const [isUpdating, setIsUpdating] = useState(false)

  useEffect(() => {
    if (
      userStorageService.currentUserPermission('View Consignor Request') ===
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
    setIsLoading(false)
    setNotify({
      isOpen: true,
      message: 'Success Alert:- Consignor Request is successfully Deleted.',
      type: 'primary',
    })
  }
  const DeleteError = () => {
    setIsLoading(false)
    setNotify({
      isOpen: true,
      message: ' Failure Alert:- Consignor Request NOT Deleted successfully !',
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
      props.deleteConsignorRequest(id, DeleteSuccess, DeleteError)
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
    props.fetchAllConsignorRequest(onFetchAllSuccess, onFetchAllError, request)
  }, [request])

  const componentRef = useRef<HTMLTableElement>(null)
  const ConsignorRequestPrint = useReactToPrint({
    content: () => componentRef.current,
    documentTitle: 'Cosignor Request',
  })

  const ConsignorRequestPrintAction = () => {
    ConsignorRequestPrint()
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
  const dataSource: any[] = props.consignerrequeststate

  const sendWarehouseRequisition = (id: any) => {
    const selectedConsignorReq = dataSource.find((item) => item.id === id)

    if (selectedConsignorReq) {
      // Prepare the updated values
      const updatedValues = {
        ...selectedConsignorReq,
        isConsinerRequest: true,
        purpose: 'For Consignor',
        cosinorRequestId: selectedConsignorReq.id,
      }
      props.createWareHouse(updatedValues, onCreateSuccess, onCreateError)
    }
  }
  const columnsList: any = [
    {
      title: 'Consignor',
      key: 'consignor',
      dataIndex: 'consignor',
    },
    {
      title: 'Representative',
      key: 'consignorRepresentative',
      dataIndex: 'consignorRepresentative',
    },
    {
      title: 'Status',
      key: 'approvalStatus',
      dataIndex: 'approvalStatus',
    },
    {
      title: 'Action',
      key: 'action',
      render: (record: any) => {
        return (
          <Space size="large">
            {record.approvalStatus == 'Pending' &&
              record.checked != true &&
              record.createdBy == userStorageService.getCurrentUser().id &&
              userStorageService.currentUserPermission(
                'Update Consignor Request'
              ) && (
                <Tooltip title="Edit">
                  <IconButton
                    onClick={() => {
                      setselectedConsignorRequest(record)
                      setViewMode('edit')
                    }}
                    aria-label="edit"
                    color="primary"
                  >
                    <FontAwesomeIcon icon={faEdit} fontSize="small" />
                  </IconButton>
                </Tooltip>
              )}

            <Tooltip title="Print">
              <IconButton
                onClick={() => {
                  setselectedConsignorRequest(record)
                  setViewMode('detail')
                }}
                aria-label="detail"
                color="secondary"
              >
                <FontAwesomeIcon icon={faPrint} fontSize="small" />
              </IconButton>
            </Tooltip>
            {record.approvalStatus == 'Accepted' &&
              (record.isSendWearHouseRquesition == false ||
                record.isSendWearHouseRquesition == null) &&
              userStorageService.currentUserPermission(
                'Update Consignor Request'
              ) && (
                <Tooltip title="Send Warehouse Req">
                  <Button
                    color="primary"
                    variant="outlined"
                    onClick={() => {
                      setselectedConsignorRequest(record)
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
                'Delete Consignor Request'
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
      title: 'Consignor',
      key: 'consignor',
      dataIndex: 'consignor',
    },
    {
      title: 'Representative',
      dataIndex: 'consignorRepresentative',
      key: 'consignorRepresentative',
    },
  ]

  const exportAll = () => {
    const visibleColumn = [
      {
        key: 'consignor',
        name: 'Consignor',
      },

      {
        key: 'consignorRepresentative',
        name: 'Representative',
      },
    ]
    const pdfConfig: PDF = {
      fileName: 'Consignor Request',
      size: 'A4',
      title: 'List of Consignor Request',
      orientation: 'portrait',
      unit: 'pt',
    }
    exportPDF({
      items: props.consignerrequeststate,
      visibleColumn: visibleColumn,
      pdfConfig: pdfConfig,
    })
  }

  const execl = props.consignerrequeststate
  const Execlheaders = [
    {
      label: 'Consignor',
      key: 'consignor',
    },
    {
      label: 'Representative',
      key: 'consignorRepresentative',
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
              filename="Consignor Request"
              title="List of Consignor Request"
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

  return (
    <div className="appcontainer">
      {userStorageService.currentUserPermission('View Consignor Request') ===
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
                        'Create Consignor Request'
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
                            aria-describedby="transition-modal-consignorRepresentative"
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
                                    onClick={ConsignorRequestPrintAction}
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
                  <CreateConsignorRequest
                    //@ts-ignore
                    closeedit={() => setViewMode('list')}
                    viewMode={viewMode}
                    selectedConsignorRequest={initialFieldValues}
                  />
                </div>
              )}
              {viewMode === 'edit' && (
                <div style={{ width: '100%' }}>
                  <EditConsignorRequest
                    //@ts-ignore
                    closeedit={() => setViewMode('list')}
                    viewMode={viewMode}
                    selectedConsignorRequest={selectedConsignorRequest}
                  />
                </div>
              )}
              {viewMode === 'detail' && (
                <div style={{ width: '100%' }}>
                  <DetailConsignorRequest
                    //@ts-ignore
                    closeedit={() => setViewMode('list')}
                    viewMode={viewMode}
                    selectedConsignorRequest={selectedConsignorRequest}
                  />
                </div>
              )}
              {viewMode === 'warehouseReq' && (
                <div style={{ width: '100%' }}>
                  <SendWarehouseReq
                    //@ts-ignore
                    closeedit={() => setViewMode('list')}
                    viewMode={viewMode}
                    selectedConsignorRequest={selectedConsignorRequest}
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
  consignerrequeststate: state.CONSIGNER_REQUEST_REDUCER.consignerrequeststate,
  total: state.CONSIGNER_REQUEST_REDUCER.total,
})

const mapActionsToProps = {
  deleteConsignorRequest: actionCreators.Delete,
  fetchAllConsignorRequest: actionCreators.fetchAll,
  createWareHouse: actionWarehouse.create,
}
export default connect(
  mapStateToProps,
  mapActionsToProps
)(ConsignorRequest as any)
