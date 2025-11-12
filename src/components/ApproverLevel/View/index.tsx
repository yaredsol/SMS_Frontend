import React, { useEffect, useRef, useState } from 'react'
import { connect } from 'react-redux'
import * as actionCreators from '../../../state/actionCreators/approverLevelAction'
import CreateApproverLevel from '../Create'
import DetailApproverLevel from '../Detail'
import { Grid, IconButton, Paper, Tooltip } from '@mui/material'
import { Typographyh6 } from '../../../uicontrols/Typography'
import Button from '@mui/material/Button'
import AddIcon from '@mui/icons-material/AddTask'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faArchive } from '@fortawesome/free-solid-svg-icons'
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
import SettingsSuggestIcon from '@mui/icons-material/SettingsSuggest'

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
  approverName: string
  isApproverForGRN: any
  isApproverForSIV: any
  isApproverForDelivaryOrder: any
}

const initialFieldValues: CONTROL_STATE = {
  approverName: '',
  isApproverForSIV: false,
  isApproverForGRN: false,
  isApproverForDelivaryOrder: false,
}

const breadcrumpdata = [
  {
    urllink: '/home',
    icon: <IconDashboard />,
    label: 'Home',
  },
  {
    icon: <SettingsSuggestIcon />,
    label: 'Setting',
  },
  {
    icon: '',
    label: 'Approver Level',
  },
]

const typographydata = {
  data: 'Approver Level',
}
const ApproverLevel = ({ ...props }) => {
  const [pageSize, setPageSize] = useState(10)
  const [pageNumber, setPageNumber] = useState(5)
  const [isLoading, setIsLoading] = useState(false)
  const [viewMode, setViewMode] = useState('list')
  const [selectedApproverLevel, setselectedApproverLevel] = useState()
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
    if (
      userStorageService.currentUserPermission('View Approver Level') === false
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
  // *********** Code Started For:- Notification and Confirmation Dialog UseState define here.***********
  const DeleteSuccess = () => {
    setSelectedRowKeys([])
    setIsLoading(false)
    setNotify({
      isOpen: true,
      message: 'Success Alert:- Approver Level is successfully Deleted.',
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
  // ***********Code Started For:- Delete Popup called by edit icon button clicked***********
  //@ts-ignore
  const onDelete = (id) => {
    setConfirmDialog({
      ...confirmDialog,
      isOpen: false,
    })
    props.deleteApproverLevel(id, DeleteSuccess, DeleteError)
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
    props.fetchAllApproverLevel(onFetchAllSuccess, onFetchAllError, request)
  }, [request])

  const componentRef = useRef<HTMLTableElement>(null)
  const ApproverLevelPrint = useReactToPrint({
    content: () => componentRef.current,
    documentTitle: 'Company',
  })

  const ApproverLevelPrintAction = () => {
    ApproverLevelPrint()
  }
  const dataSource: any[] = props.approverlevelstate
  const columnsList: any = [
    {
      title: 'Approver',
      key: 'approverName',
      dataIndex: 'approverName',
    },
    {
      title: 'Authorizer',
      key: 'authorizerName',
      dataIndex: 'authorizerName',
    },
    {
      title: 'Good Receive Note',
      key: 'isApproverForGRN',
      dataIndex: 'isApproverForGRN',
    },
    {
      title: 'Store Issue Voucher',
      key: 'isApproverForSIV',
      dataIndex: 'isApproverForSIV',
    },
    {
      title: 'Delivery Order',
      key: 'isApproverForDelivaryOrder',
      dataIndex: 'isApproverForDelivaryOrder',
    },
    {
      title: 'Performa Invoice',
      key: 'isApproverForPerforma',
      dataIndex: 'isApproverForPerforma',
    },
    {
      title: 'Warehouse Requisition Voucher',
      key: 'isApproverForWarehouseRequisition',
      dataIndex: 'isApproverForWarehouseRequisition',
    },
    {
      title: 'Store Return',
      key: 'isApproverForStoreReturn',
      dataIndex: 'isApproverForStoreReturn',
    },
    {
      title: 'Fixed Item',
      key: 'isApproverForFixedItem',
      dataIndex: 'isApproverForFixedItem',
    },
    {
      title: 'Purchase Requisition',
      key: 'isPurchaseRequisition',
      dataIndex: 'isPurchaseRequisition',
    },
    {
      title: 'Project ',
      key: 'isApproverForProject',
      dataIndex: 'isApproverForProject',
    },
    {
      title: 'Cosignor Request',
      key: 'isApproverForConsignor',
      dataIndex: 'isApproverForConsignor',
    },
    {
      title: 'Action',
      key: 'action',
      render: (record: any) => {
        return (
          <Space size="large">
            {userStorageService.currentUserPermission(
              'Delete Approver Level'
            ) &&
              userStorageService.currentRole('Super Admin') && (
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
      title: 'Approver Name',
      key: 'approverName',
      dataIndex: 'approverName',
    },
    {
      title: 'Authorizer',
      key: 'authorizerName',
      dataIndex: 'authorizerName',
    },
    {
      title: 'Good Receive Note',
      key: 'isApproverForGRN',
      dataIndex: 'isApproverForGRN',
    },
    {
      title: 'Store Issue Voucher',
      key: 'isApproverForSIV',
      dataIndex: 'isApproverForSIV',
    },
    {
      title: 'Delivery Order',
      key: 'isApproverForDelivaryOrder',
      dataIndex: 'isApproverForDelivaryOrder',
    },
    {
      title: 'Performa Invoice',
      key: 'isApproverForPerforma',
      dataIndex: 'isApproverForPerforma',
    },
    {
      title: 'Warehouse Requisition Voucher',
      key: 'isApproverForWarehouseRequisition',
      dataIndex: 'isApproverForWarehouseRequisition',
    },
    {
      title: 'Store Return ',
      key: 'isApproverForStoreReturn',
      dataIndex: 'isApproverForStoreReturn',
    },
    {
      title: 'Fixed Item',
      key: 'isApproverForFixedItem',
      dataIndex: 'isApproverForFixedItem',
    },
    {
      title: 'Purchase Requisition',
      key: 'isPurchaseRequisition',
      dataIndex: 'isPurchaseRequisition',
    },
    {
      title: 'Project ',
      key: 'isApproverForProject',
      dataIndex: 'isApproverForProject',
    },
    {
      title: 'Cosignor Request',
      key: 'isApproverForConsignor',
      dataIndex: 'isApproverForConsignor',
    },
  ]

  const exportAll = () => {
    const visibleColumn = [
      {
        name: 'Approver Name',
        key: 'approverName',
      },
      {
        name: 'Authorizer',
        key: 'authorizerName',
      },
      {
        name: 'Good Receive Note',
        key: 'isApproverForGRN',
      },
      {
        name: 'Store Issue Voucher',
        key: 'isApproverForSIV',
      },
      {
        name: 'Delivery Order',
        key: 'isApproverForDelivaryOrder',
      },
      {
        name: 'Performa Invoice',
        key: 'isApproverForPerforma',
      },
      {
        name: 'Warehouse Requisition Voucher',
        key: 'isApproverForWarehouseRequisition',
      },
      {
        name: 'Store Return',
        key: 'isApproverForStoreReturn',
      },
      {
        name: 'Fixed Item',
        key: 'isApproverForFixedItem',
      },
      {
        name: 'Purchase Requisition',
        key: 'isPurchaseRequisition',
      },
      {
        name: 'Project ',
        key: 'isApproverForProject',
      },
      {
        name: 'Cosignor Request',
        key: 'isApproverForConsignor',
      },
    ]
    const pdfConfig: PDF = {
      fileName: 'Approver Level',
      size: 'A4',
      title: 'List of Approver Level',
      orientation: 'portrait',
      unit: 'pt',
    }
    exportPDF({
      items: props.approverlevelstate,
      visibleColumn: visibleColumn,
      pdfConfig: pdfConfig,
    })
  }

  const execl = props.approverlevelstate
  const Execlheaders = [
    {
      label: 'Approver',
      key: 'approverName',
    },
    {
      label: 'Authorizer',
      key: 'authorizerName',
    },
    {
      label: 'Good Receive Note',
      key: 'isApproverForGRN',
    },
    {
      label: 'Store Issue Voucher',
      key: 'isApproverForSIV',
    },
    {
      label: 'Delivery Order',
      key: 'isApproverForDelivaryOrder',
    },
    {
      label: 'Performa Invoice',
      key: 'isApproverForPerforma',
    },
    {
      label: 'Warehouse Requisition Voucher',
      key: 'isApproverForWarehouseRequisition',
    },
    {
      label: 'Store Return',
      key: 'isApproverForStoreReturn',
    },
    {
      label: 'Fixed Item',
      key: 'isApproverForFixedItem',
    },
    {
      label: 'Purchase Requisition',
      key: 'isPurchaseRequisition',
    },
    {
      label: 'Project ',
      key: 'isApproverForProject',
    },
    {
      label: 'Cosignor Request',
      key: 'isApproverForConsignor',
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
              filename="Approver Level"
              title="List of Approver Level"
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
      {userStorageService.currentUserPermission('View Approver Level') ===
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
                        'Create Approver Level'
                      ) &&
                        userStorageService.currentRole('Super Admin') && (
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
                                    onClick={ApproverLevelPrintAction}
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

              {viewMode === 'new' && (
                <div style={{ width: '100%' }}>
                  <CreateApproverLevel
                    //@ts-ignore
                    closeedit={() => setViewMode('list')}
                    viewMode={viewMode}
                    selectedApproverLevel={initialFieldValues}
                  />
                </div>
              )}
              {viewMode === 'edit' && (
                <div style={{ width: '100%' }}>
                  <CreateApproverLevel
                    //@ts-ignore
                    closeedit={() => setViewMode('list')}
                    viewMode={viewMode}
                    selectedApproverLevel={selectedApproverLevel}
                  />
                </div>
              )}
              {viewMode === 'detail' && (
                <div style={{ width: '100%' }}>
                  <DetailApproverLevel
                    //@ts-ignore
                    closeedit={() => setViewMode('list')}
                    viewMode={viewMode}
                    selectedApproverLevel={selectedApproverLevel}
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
  approverlevelstate: state.APPROVERLEVEL_REDUCER.approverlevelstate,
  total: state.APPROVERLEVEL_REDUCER.total,
})

const mapActionsToProps = {
  deleteApproverLevel: actionCreators.Delete,
  fetchAllApproverLevel: actionCreators.fetchAll,
}
export default connect(mapStateToProps, mapActionsToProps)(ApproverLevel as any)
