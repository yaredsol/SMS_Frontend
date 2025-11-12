import React, { useEffect, useState, useRef } from 'react'
import { connect } from 'react-redux'
import * as actionCreators from '../../../../state/actionCreators/permissionActions'
import CreatePermission from '../Create'
import Recevory from '../Recevory'
import DetailPermission from '../Detail'
import { Grid, IconButton, Paper, Tooltip } from '@mui/material'
import IconDashboard from '@mui/icons-material/Dashboard'
import { BreadCrumb } from '../../../../uicontrols/BreadCrumb'
import { Typographyh6 } from '../../../../uicontrols/Typography'
import Button from '@mui/material/Button'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faInfo, faEdit } from '@fortawesome/free-solid-svg-icons'
import Notification from '../../../../uicontrols/Notification'
import Controls from '../../../../uicontrols/commonFormControls/Controls'
import { Card, Dropdown, Input, Menu, Space, Table, Tag } from 'antd'
import { DownOutlined } from '@ant-design/icons'
import { CollectionQuery } from '../../../../shared/collection-query/collection.model'
import { userStorageService } from '../../../../shared/service/user-storage-services'
import { CSVLink } from 'react-csv'
import exportPDF from '../../../../shared/service/importPdf'
import { PDF } from '../../../../shared/service/model/pdf'
import { useNavigate } from 'react-router-dom'
import SettingsSuggestIcon from '@mui/icons-material/SettingsSuggest'
import { useReactToPrint } from 'react-to-print'
import Backdrop from '@mui/material/Backdrop'
import Box from '@mui/material/Box'
import Modal from '@mui/material/Modal'
import Fade from '@mui/material/Fade'
import Typography from '@mui/material/Typography'
import MailOutlineIcon from '@mui/icons-material/MailOutline'
import PhoneInTalkIcon from '@mui/icons-material/PhoneInTalk'
import OpenInBrowserIcon from '@mui/icons-material/OpenInBrowser'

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
  permissionTitle: string
  permissionCategoryNameId: any
  controllersActionId: any
  isMenu: any
}

const initialFieldValues: CONTROL_STATE = {
  permissionTitle: '',
  permissionCategoryNameId: null,
  controllersActionId: null,
  isMenu: false,
}
const typographydata = {
  data: 'Permission',
}
const Permission = ({ ...props }) => {
  const [pageSize, setPageSize] = useState(10)
  const [pageNumber, setPageNumber] = useState(5)
  const [isLoading, setIsLoading] = useState(false)
  const [viewMode, setViewMode] = useState('list')
  const [selectedPermission, setselectedPermission] = useState()
  const navigate = useNavigate()

  const [request, setRequest] = useState<CollectionQuery>({
    pageNumber: 1,
    pageSize: 5,
    filters: [],
  })

  const [open, setOpen] = React.useState(false)
  const handleOpen = () => setOpen(true)
  const handleClose = () => setOpen(false)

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
    props.fetchAllPermissions(onFetchAllSuccess, onFetchAllError, request)
  }, [request])

  const PermissionPrintAction = () => {
    PermissionPrint()
  }

  const componentRef = useRef<HTMLTableElement>(null)
  const PermissionPrint = useReactToPrint({
    content: () => componentRef.current,
    documentTitle: 'Permissions of KDH Engineering PLC',
  })

  const dataSource: any[] = props.permissionstate //mockData
  const columnsList: any = [
    {
      title: 'Permission',
      key: 'permissionTitle',
      dataIndex: 'permissionTitle',
      sortDirections: ['descend', 'ascend'],
      sorter: (a: any, b: any) =>
        a.permissionTitle.localeCompare(b.permissionTitle),
    },

    {
      title: 'Permission Catagory',
      dataIndex: 'permissionCategoryName',
      key: 'permissionCategoryName',
      sortDirections: ['descend', 'ascend'],
      sorter: (a: any, b: any) =>
        a.permissionCategoryName.localeCompare(b.permissionCategoryName),
    },
    {
      title: 'Action',
      key: 'action',
      render: (record: any) => {
        return (
          <Space size="large">
            {/* <Tooltip title="Edit">
              <IconButton
                onClick={() => {
                  setselectedPermission(record);
                  setViewMode("edit");
                }}
                aria-label="edit"
                color="primary"
              >
                <FontAwesomeIcon icon={faEdit} fontSize="small" />
              </IconButton>
            </Tooltip> */}
            {userStorageService.currentUserPermission('View Permission') && (
              <Tooltip title="Detail">
                <IconButton
                  onClick={() => {
                    setselectedPermission(record)
                    setViewMode('detail')
                  }}
                  aria-label="detail"
                  color="secondary"
                >
                  <FontAwesomeIcon icon={faInfo} fontSize="small" />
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
      title: 'Permission',
      key: 'permissionTitle',
      dataIndex: 'permissionTitle',
    },

    {
      title: 'Permission Catagory',
      dataIndex: 'permissionCategoryName',
      key: 'permissionCategoryName',
    },
    {
      key: 'routingController',
      title: 'Controller',
      dataIndex: 'routingController',
    },
    {
      key: 'actionName',
      title: 'Action',
      dataIndex: 'actionName',
    },
  ]
  const exportAll = () => {
    const visibleColumn = [
      {
        key: 'permissionTitle',
        name: 'Permission',
      },
      {
        key: 'permissionCategoryName',
        name: 'Permission Category',
      },
      {
        key: 'routingController',
        name: 'Controller',
      },
      {
        key: 'actionName',
        name: 'Action',
      },
    ]
    const pdfConfig: PDF = {
      fileName: 'KDH Engineering PLC of Permission',
      size: 'A4',
      title: 'List of Permission',
      orientation: 'landscape',
      unit: 'pt',
    }
    exportPDF({
      items: props.permissionstate,
      visibleColumn: visibleColumn,
      pdfConfig: pdfConfig,
    })
  }

  const execl = props.permissionstate
  const Execlheaders = [
    {
      label: 'Permission',
      key: 'permissionTitle',
    },
    {
      label: 'Permission Category',
      key: 'permissionCategoryName',
    },
    {
      label: 'Controller',
      key: 'routingController',
    },
    {
      label: 'Action',
      key: 'actionName',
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
              filename="KDH Engineering PLC of Permission"
              title="List of Permission"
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
      {userStorageService.currentUserPermission('View Permission') === true && (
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

              {/* {viewMode == "list" && (
                <>
                  <div className="pull-right viewbut">
                    <Button
                      variant="contained"
                      onClick={() => {
                        setViewMode("new");
                      }}
                    >
                      Create
                    </Button>
                  </div>
                </>
              )} */}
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
                            <div className="font-medium">Export Dashboard</div>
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
                                  onClick={PermissionPrintAction}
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
                              <Typography
                                id="transition-modal-description"
                                sx={{ mt: 2 }}
                              >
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
                                                  <b> KDH </b>
                                                </h1>{' '}
                                                <OpenInBrowserIcon />{' '}
                                                <b> kdh-eng.com</b>
                                                ENGINEERING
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
                              </Typography>
                            </Box>
                          </Fade>
                        </Modal>
                      </div>

                      {/* search and filter  */}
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
                        onChange: (pageNumber, pageSize) => {
                          setPageNumber(pageNumber)
                          setPageSize(pageSize)
                        },
                        defaultPageSize: 5,
                      }}
                    />
                  </div>
                </Card>
              )}

              {viewMode === 'new' && (
                <div style={{ width: '100%' }}>
                  <CreatePermission
                    //@ts-ignore
                    closeedit={() => setViewMode('list')}
                    viewMode={viewMode}
                    selectedPermission={initialFieldValues}
                  />
                </div>
              )}
              {viewMode === 'edit' && (
                <div style={{ width: '100%' }}>
                  <CreatePermission
                    //@ts-ignore
                    closeedit={() => setViewMode('list')}
                    viewMode={viewMode}
                    selectedPermission={selectedPermission}
                  />
                </div>
              )}
              {viewMode === 'detail' && (
                <div style={{ width: '100%' }}>
                  <DetailPermission
                    //@ts-ignore
                    closeedit={() => setViewMode('list')}
                    viewMode={viewMode}
                    selectedPermission={selectedPermission}
                  />
                </div>
              )}
            </div>
            <Notification notify={notify} setNotify={setNotify} />

            <Controls.ConfirmationDialog
              confirmDialog={confirmDialog}
              setConfirmDialog={setConfirmDialog}
            />
          </Grid>
        </Grid>
      )}

      {/* {userStorageService.currentUserPermission("View Permission") === false &&
        navigate("/unauthorizedPrivilege")} */}
    </div>
  )
}

const mapStateToProps = (state: any) => ({
  permissionstate: state.PERMISSION_REDUCER.permissionstate,
  loading: state.PERMISSION_REDUCER.loading,
  total: state.PERMISSION_REDUCER.total,
})

const mapActionsToProps = {
  deletePermission: actionCreators.Delete,
  fetchAllPermissions: actionCreators.fetchAll,
}
export default connect(mapStateToProps, mapActionsToProps)(Permission as any)
