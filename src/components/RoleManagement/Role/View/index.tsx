import React, { useEffect, useRef, useState } from 'react'
import { connect } from 'react-redux'
import * as actionCreators from '../../../../state/actionCreators/roleActions'
import CreateRole from '../Create'
import Recevory from '../Recevory'
import DetailRole from '../Detail'
import UpdateRole from '../Edit'
import { Grid, IconButton, Paper, Tooltip } from '@mui/material'
import IconDashboard from '@mui/icons-material/Dashboard'
import { BreadCrumb } from '../../../../uicontrols/BreadCrumb'
import { Typographyh6 } from '../../../../uicontrols/Typography'
import Button from '@mui/material/Button'
import AddIcon from '@mui/icons-material/AddTask'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faInfo, faEdit, faArchive } from '@fortawesome/free-solid-svg-icons'
import Notification from '../../../../uicontrols/Notification'
import Controls from '../../../../uicontrols/commonFormControls/Controls'
import { Card, Dropdown, Input, Menu, Space, Table, Tag } from 'antd'
import { DownOutlined } from '@ant-design/icons'
import { CollectionQuery } from '../../../../shared/collection-query/collection.model'
import { userStorageService } from '../../../../shared/service/user-storage-services'
import PeopleOutlineIcon from '@mui/icons-material/PeopleOutline'
import { CSVLink } from 'react-csv'
import exportPDF from '../../../../shared/service/importPdf'
import { PDF } from '../../../../shared/service/model/pdf'
import { useNavigate } from 'react-router-dom'
import { useReactToPrint } from 'react-to-print'
import Backdrop from '@mui/material/Backdrop'
import Box from '@mui/material/Box'
import Modal from '@mui/material/Modal'
import Fade from '@mui/material/Fade'
import Typography from '@mui/material/Typography'
import MailOutlineIcon from '@mui/icons-material/MailOutline'
import PhoneInTalkIcon from '@mui/icons-material/PhoneInTalk'
import OpenInBrowserIcon from '@mui/icons-material/OpenInBrowser'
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
  roleName: string
  roleDescription: any
  permissionIds: any
}

const initialFieldValues: CONTROL_STATE = {
  roleName: '',
  roleDescription: '',
  permissionIds: '',
}

const typographydata = {
  data: 'Role',
}
const Role = ({ ...props }) => {
  const [pageSize, setPageSize] = useState(10)
  const [pageNumber, setPageNumber] = useState(5)
  const [isLoading, setIsLoading] = useState(false)
  const [viewMode, setViewMode] = useState('list')
  const [selectedRole, setselectedRole] = useState()
  const [request, setRequest] = useState<CollectionQuery>({
    pageNumber: 1,
    pageSize: 5,
    filters: [],
  })
  useEffect(() => {
    if (userStorageService.currentUserPermission('View Role') === false) {
      navigate('/unauthorizedPrivilege')
    }
  }, [])
  const [open, setOpen] = React.useState(false)
  const handleOpen = () => setOpen(true)
  const handleClose = () => setOpen(false)
  const navigate = useNavigate()

  const onSearch = (query: string) => {
    setRequest((prev) => {
      return { ...prev, search: query }
    })
  }

  // *********** Code Started For:- Notification and Confirmation Dialog UseState is define here.***********
  const [notify, setNotify] = useState({
    isOpen: false,
    message: '',
    type: '',
  })
  const DeleteSuccess = () => {
    setSelectedRowKeys([])
    setIsLoading(false)
    setNotify({
      isOpen: true,
      message: 'Success Alert:- Role is successfully Deleted.',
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
  const [confirmDialog, setConfirmDialog] = useState({
    isOpen: false,
    title: '',
    subTitle: '',
  })
  // *********** Code Started For:- Notification and Confirmation Dialog UseState is define here.***********

  // ***********Code Started For:- Delete Pupup called by edit icon button clicked***********
  //@ts-ignore
  const onDelete = (fieldid: any) => {
    setConfirmDialog({
      ...confirmDialog,
      isOpen: false,
    })
    props.deleteRole(fieldid, DeleteSuccess, DeleteError)
  }
  // ***********Code Started For:- Delete Pupup called by edit icon button clicked***********

  const onFetchAllSuccess = () => {
    setIsLoading(false)
  }

  const onFetchAllError = () => {
    setIsLoading(false)
  }
  useEffect(() => {
    setIsLoading(true)
    props.fetchAllRoles(onFetchAllSuccess, onFetchAllError, request)
  }, [request])

  const componentRef = useRef<HTMLTableElement>(null)
  const RolePrint = useReactToPrint({
    content: () => componentRef.current,
    documentTitle: 'KDH Engineering PLC of Role',
  })

  const RolePrintAction = () => {
    RolePrint()
  }

  const dataSource: any = props.rolestate
  const columnsList: any = [
    {
      title: 'Role',
      key: 'roleName',
      dataIndex: 'roleName',
      sortDirections: ['descend', 'ascend'],
      sorter: (a: any, b: any) => a.roleName.localeCompare(b.roleName),
    },
    {
      title: 'Description',
      dataIndex: 'roleDescription',
      key: 'roleDescription',
      sortDirections: ['descend', 'ascend'],
      sorter: (a: any, b: any) =>
        a.roleDescription.localeCompare(b.roleDescription),
    },
    {
      title: 'Action',
      key: 'action',
      render: (record: any) => {
        return (
          <Space size="large">
            {userStorageService.currentUserPermission('Update Role') &&
              record.editable == true && (
                <Tooltip title="Edit">
                  <IconButton
                    onClick={() => {
                      setselectedRole(record)
                      setViewMode('edit')
                    }}
                    aria-label="edit"
                    color="primary"
                  >
                    <FontAwesomeIcon icon={faEdit} fontSize="small" />
                  </IconButton>
                </Tooltip>
              )}
            {userStorageService.currentUserPermission('Update Role') &&
              record.roleName == 'Instructor' && (
                <Tooltip title="Update Total number of Credit Hour">
                  <IconButton
                    onClick={() => {
                      setselectedRole(record)
                      setViewMode('instructor')
                    }}
                    aria-label="edit"
                    color="primary"
                  >
                    <FontAwesomeIcon icon={faEdit} fontSize="small" />
                  </IconButton>
                </Tooltip>
              )}
            {userStorageService.currentUserPermission('View Role') && (
              <Tooltip title="Detail">
                <IconButton
                  onClick={() => {
                    setselectedRole(record)
                    setViewMode('detail')
                  }}
                  aria-label="detail"
                  color="secondary"
                >
                  <FontAwesomeIcon icon={faInfo} fontSize="small" />
                </IconButton>
              </Tooltip>
            )}
            {userStorageService.currentUserPermission('Delete Role') &&
              record.editable == true && (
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
      title: 'Role',
      key: 'roleName',
      dataIndex: 'roleName',
    },
    {
      title: 'Description',
      dataIndex: 'roleDescription',
      key: 'roleDescription',
    },
  ]

  const exportAll = () => {
    const visibleColumn = [
      {
        key: 'roleName',
        name: 'Role',
      },
      {
        key: 'roleDescription',
        name: 'Description',
      },
    ]
    const pdfConfig: PDF = {
      fileName: 'KDH Engineering PLC of Role',
      size: 'A4',
      title: 'List of Role',
      orientation: 'portrait',
      unit: 'pt',
    }
    exportPDF({
      items: props.rolestate,
      visibleColumn: visibleColumn,
      pdfConfig: pdfConfig,
    })
  }

  const execl = props.rolestate
  const Execlheaders = [
    {
      label: 'Role',
      key: 'roleName',
    },
    {
      label: 'Description',
      key: 'roleDescription',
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
              filename="KDH Engineering PLC of Role"
              title="List of Role"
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

  const onTrashDelete = () => {
    setConfirmDialog({
      ...confirmDialog,
      isOpen: false,
    })
    props.MultiSoftDeleteRoles(selectedRowKeys, DeleteSuccess, DeleteError)
  }

  return (
    <div className="appcontainer">
      {userStorageService.currentUserPermission('View Role') === true && (
        <Grid container spacing={0}>
          <Grid item xs={12} sm={12}>
            <div className="row">
              {viewMode === 'list' && (
                <>
                  <div className="pull-left viewdesc">
                    <Typographyh6 data={typographydata.data} />
                  </div>
                </>
              )}

              {viewMode == 'list' && (
                <>
                  <div className="pull-right viewbut">
                    {userStorageService.currentUserPermission(
                      'Create Role'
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
                                  onClick={RolePrintAction}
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
                                              ></Grid>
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
                      loading={isLoading}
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
              {viewMode === 'new' && (
                <div style={{ width: '100%' }}>
                  <CreateRole
                    //@ts-ignore
                    closeedit={() => setViewMode('list')}
                    viewMode={viewMode}
                    selectedRole={initialFieldValues}
                  />
                </div>
              )}

              {viewMode === 'edit' && (
                <div style={{ width: '100%' }}>
                  <CreateRole
                    //@ts-ignore
                    closeedit={() => setViewMode('list')}
                    viewMode={viewMode}
                    selectedRole={selectedRole}
                  />
                </div>
              )}

              {viewMode === 'instructor' && (
                <div style={{ width: '100%' }}>
                  <UpdateRole
                    //@ts-ignore
                    closeedit={() => setViewMode('list')}
                    viewMode={viewMode}
                    selectedRole={selectedRole}
                  />
                </div>
              )}

              {viewMode === 'detail' && (
                <div style={{ width: '100%' }}>
                  <DetailRole
                    //@ts-ignore
                    closeedit={() => setViewMode('list')}
                    viewMode={viewMode}
                    selectedRole={selectedRole}
                  />
                </div>
              )}

              {viewMode === 'recover' && (
                <div style={{ width: '100%' }}>
                  <Recevory
                    //@ts-ignore
                    closeedit={() => setViewMode('list')}
                    viewMode="recover"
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
    </div>
  )
}

const mapStateToProps = (state: any) => ({
  rolestate: state.ROLE_REDUCER.rolestate,
})

const mapActionsToProps = {
  deleteRole: actionCreators.Delete,
  MultiSoftDeleteRoles: actionCreators.multiSoftDelete,
  fetchAllRoles: actionCreators.fetchAll,
}
export default connect(mapStateToProps, mapActionsToProps)(Role as any)
