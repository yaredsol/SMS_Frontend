import React, { useEffect, useRef, useState } from 'react'
import { connect } from 'react-redux'
import * as actionCreators from '../../../state/actionCreators/storeIssueVocAction'
import * as actionDelivery from '../../../state/actionCreators/deliveryOrderAction'
import DetailSIV from '../Detail'
import { Grid, IconButton, Paper, Tooltip } from '@mui/material'
import { Typographyh6 } from '../../../uicontrols/Typography'
import Button from '@mui/material/Button'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faInfo, faPrint } from '@fortawesome/free-solid-svg-icons'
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
import AutoAwesomeMosaicIcon from '@mui/icons-material/AutoAwesomeMosaic'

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
}

const initialFieldValues: CONTROL_STATE = {
  name: '',
  address: '',
  requestedBy: '',
  authorizedBy: '',
}

const breadcrumpdata = [
  {
    urllink: '/home',
    icon: <IconDashboard />,
    label: 'Home',
  },
  {
    icon: <AutoAwesomeMosaicIcon />,

    label: 'Project',
  },
  {
    icon: '',
    label: 'Store Issue Voucher',
  },
]

const typographydata = {
  data: 'Store Issue Voucher',
}
const SIVProject = ({ ...props }) => {
  const [pageSize, setPageSize] = useState(10)
  const [pageNumber, setPageNumber] = useState(5)
  const [isLoading, setIsLoading] = useState(false)
  const [viewMode, setViewMode] = useState('list')
  const [selectedSIV, setselectedSIV] = useState()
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
      userStorageService.currentUserPermission('View Store Issue Voucher') ===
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
      message: 'Success Alert:- Warehouse is successfully Deleted.',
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

  const onFetchAllSuccess = () => {
    setIsLoading(false)
  }

  const onFetchAllError = () => {
    setIsLoading(false)
  }
  useEffect(() => {
    setIsLoading(true)
    props.fetchAllSIV(onFetchAllSuccess, onFetchAllError, request)
  }, [request])

  const componentRef = useRef<HTMLDivElement>(null)

  const WarehousePrint = useReactToPrint({
    content: () => componentRef.current, // Ensure this refers to the correct element
    documentTitle: 'Warehouse',
  })
  const onCreateSuccess = () => {
    setNotify({
      isOpen: true,
      message:
        'Success Alert:- Delivery Order Form is Submitted Successfully !',
      type: 'primary',
    })
    setTimeout(() => {
      setIsLoading(false)
      window.location.reload()
    }, 2000)
  }

  const onCreateError = (action: any) => {
    setNotify({
      isOpen: true,
      message: action,
      type: 'error',
    })
  }
  const dataSource: any[] = props.storeissueprojectstate
  const sendDO = (id: any) => {
    const selectedSIVReq = dataSource.find((item) => item.id === id)
    if (selectedSIVReq) {
      // Prepare the updated values
      const updatedValues = {
        ...selectedSIVReq,
        storeIssueVoucherId: selectedSIVReq.id,
        isProjectRequest: true,
      }
      props.createDO(updatedValues, onCreateSuccess, onCreateError)
    }
  }
  const columnsList: any = [
    {
      title: 'Client Name',
      key: 'clientName',
      dataIndex: 'clientName',
    },
    {
      title: 'SIV Store Keeper',
      key: 'storeKeeperName',
      dataIndex: 'storeKeeperName',
    },
    {
      title: 'SIV Req date',
      key: 'date',
      dataIndex: 'date',
    },
    {
      title: 'SIV Requested By',
      key: 'requestedByName',
      dataIndex: 'requestedByName',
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
            {record.status == 'Accepted' &&
              record.isSendDORequesttatus == false &&
              userStorageService.currentUserPermission(
                'Update Delivery Order'
              ) && (
                <Tooltip title="Send DO">
                  <Button
                    color="primary"
                    variant="outlined"
                    onClick={() => {
                      setselectedSIV(record)
                      sendDO(record.id)
                    }}
                  >
                    Send DO Req
                  </Button>
                </Tooltip>
              )}
            <Tooltip title="Print">
              <IconButton
                onClick={() => {
                  setselectedSIV(record)
                  setViewMode('detail')
                }}
                aria-label="detail"
                color="secondary"
              >
                <FontAwesomeIcon icon={faPrint} fontSize="small" />
              </IconButton>
            </Tooltip>
          </Space>
        )
      },
    },
  ]
  const columnsListForPrint: any = [
    {
      title: 'Client Name',
      key: 'clientName',
      dataIndex: 'clientName',
    },
    {
      title: 'SIV Store Keeper',
      key: 'storeKeeperName',
      dataIndex: 'storeKeeperName',
    },
    {
      title: 'SIV Req date',
      key: 'date',
      dataIndex: 'date',
    },
    {
      title: 'SIV Requested By',
      key: 'requestedByName',
      dataIndex: 'requestedByName',
    },

    {
      title: 'Status',
      key: 'status',
      dataIndex: 'status',
    },
  ]

  const exportAll = () => {
    const visibleColumn = [
      {
        name: 'Client Name',
        key: 'clientName',
      },
      {
        name: 'SIV Store Keeper',
        key: 'storeKeeperName',
      },
      {
        name: 'SIV Req date',
        key: 'date',
      },
      {
        name: 'SIV Requested By',
        key: 'requestedByName',
      },

      {
        name: 'Status',
        key: 'status',
      },
    ]
    const pdfConfig: PDF = {
      fileName: 'SIV',
      size: 'A4',
      title: 'List of SIV',
      orientation: 'portrait',
      unit: 'pt',
    }
    exportPDF({
      items: props.storeissueprojectstate,
      visibleColumn: visibleColumn,
      pdfConfig: pdfConfig,
    })
  }

  const execl = props.storeissueprojectstate
  const Execlheaders = [
    {
      label: 'Client Name',
      key: 'clientName',
    },
    {
      label: 'SIV Store Keeper',
      key: 'storeKeeperName',
    },
    {
      label: 'SIV Req date',
      key: 'date',
    },
    {
      label: 'SIV Requested By',
      key: 'requestedByName',
    },

    {
      label: 'Status',
      key: 'status',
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
              filename="SIV"
              title="List of SIV"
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
      {userStorageService.currentUserPermission('View Store Issue Voucher') ===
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
                  <DetailSIV
                    //@ts-ignore
                    closeedit={() => setViewMode('list')}
                    viewMode={viewMode}
                    selectedSIV={selectedSIV}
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
  storeissueprojectstate: state.STOREISSUEVOC_REDUCER.storeissueprojectstate,
  total: state.STOREISSUEVOC_REDUCER.total,
})

const mapActionsToProps = {
  createDO: actionDelivery.create,
  fetchAllSIV: actionCreators.fetchProject,
}
export default connect(mapStateToProps, mapActionsToProps)(SIVProject as any)
