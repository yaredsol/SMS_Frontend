import React, { useEffect, useRef, useState } from 'react'
import { connect } from 'react-redux'
import * as actionCreators from '../../../state/actionCreators/departmentAction'
import CreateDepartment from '../Create'
import DetailDepartment from '../Detail'
import { Grid, IconButton, Paper, Tooltip } from '@mui/material'
import IconDashboard from '@mui/icons-material/Dashboard'
import { BreadCrumb } from '../../../uicontrols/BreadCrumb'
import { Typographyh6 } from '../../../uicontrols/Typography'
import Button from '@mui/material/Button'
import AddIcon from '@mui/icons-material/AddTask'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faInfo, faEdit, faArchive } from '@fortawesome/free-solid-svg-icons'
import Notification from '../../../uicontrols/Notification'
import Controls from '../../../uicontrols/commonFormControls/Controls'
import { Card, Dropdown, Input, Menu, Space, Table } from 'antd'
import { CollectionQuery } from '../../../shared/collection-query/collection.model'
import { userStorageService } from '../../../shared/service/user-storage-services'
import { useNavigate } from 'react-router-dom'
import AccountBalanceIcon from '@mui/icons-material/AccountBalance'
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
  head: string
}

const initialFieldValues: CONTROL_STATE = {
  name: '',
  description: '',
  head: '',
}

const typographydata = {
  data: 'Department',
}
const Department = ({ ...props }) => {
  const [pageSize, setPageSize] = useState(10)
  const [pageNumber, setPageNumber] = useState(5)
  const [isLoading, setIsLoading] = useState(false)
  const [viewMode, setViewMode] = useState('list')
  const [selectedDepartment, setselectedDepartment] = useState()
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
    if (userStorageService.currentUserPermission('View Department') === false) {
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
      message: 'Success Alert:- Department is successfully Deleted.',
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
    props.deleteDepartment(id, DeleteSuccess, DeleteError)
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
    props.fetchAllDepartment(onFetchAllSuccess, onFetchAllError, request)
  }, [request])

  const componentRef = useRef<HTMLTableElement>(null)
  const DepartmentPrint = useReactToPrint({
    content: () => componentRef.current,
    documentTitle: 'Department',
  })

  const DepartmentPrintAction = () => {
    DepartmentPrint()
  }
  const dataSource: any[] = props.departmentstate
  const columnsList: any = [
    {
      title: 'Name of Department',
      key: 'name',
      dataIndex: 'name',
    },
    {
      title: 'Department Manager',
      key: 'headName',
      dataIndex: 'headName',
    },
    {
      title: 'Action',
      key: 'action',
      render: (record: any) => {
        return (
          <Space size="large">
            {userStorageService.currentUserPermission('Update Department') && (
              <Tooltip title="Edit">
                <IconButton
                  onClick={() => {
                    setselectedDepartment(record)
                    setViewMode('edit')
                  }}
                  aria-label="edit"
                  color="primary"
                >
                  <FontAwesomeIcon icon={faEdit} fontSize="small" />
                </IconButton>
              </Tooltip>
            )}
            {userStorageService.currentUserPermission('View Department') && (
              <Tooltip title="Detail">
                <IconButton
                  onClick={() => {
                    setselectedDepartment(record)
                    setViewMode('detail')
                  }}
                  aria-label="detail"
                  color="secondary"
                >
                  <FontAwesomeIcon icon={faInfo} fontSize="small" />
                </IconButton>
              </Tooltip>
            )}
            {userStorageService.currentUserPermission('Delete Department') && (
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
      title: 'Department Name',
      key: 'name',
      dataIndex: 'name',
    },
    {
      title: 'Description',
      dataIndex: 'description',
      key: 'description',
    },
    {
      title: 'Department Manager',
      dataIndex: 'headName',
      key: 'headName',
    },
  ]

  const exportAll = () => {
    const visibleColumn = [
      {
        key: 'name',
        name: 'Department Name',
      },
      {
        key: 'headName',
        name: 'Department Manager',
      },
      {
        key: 'description',
        name: 'Description',
      },
    ]
    const pdfConfig: PDF = {
      fileName: 'Department',
      size: 'A4',
      title: 'List of Department',
      orientation: 'portrait',
      unit: 'pt',
    }
    exportPDF({
      items: props.departmentstate,
      visibleColumn: visibleColumn,
      pdfConfig: pdfConfig,
    })
  }

  const execl = props.departmentstate
  const Execlheaders = [
    {
      label: 'Department Name',
      key: 'name',
    },
    {
      label: 'Description',
      key: 'description',
    },
    {
      label: 'Department Manager',
      key: 'headName',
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
              filename="Department"
              title="List of Department"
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
      {userStorageService.currentUserPermission('View Department') === true && (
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
              {viewMode == 'list' && (
                <>
                  <div className="pull-right viewbut">
                    {userStorageService.currentUserPermission(
                      'Create Department'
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
                            <div className="font-medium">Export DASHBOARD</div>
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
                                  onClick={DepartmentPrintAction}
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
                <CreateDepartment
                  //@ts-ignore
                  closeedit={() => setViewMode('list')}
                  viewMode={viewMode}
                  selectedDepartment={initialFieldValues}
                />
              </div>
            )}
            {viewMode === 'edit' && (
              <div style={{ width: '100%' }}>
                <CreateDepartment
                  //@ts-ignore
                  closeedit={() => setViewMode('list')}
                  viewMode={viewMode}
                  selectedDepartment={selectedDepartment}
                />
              </div>
            )}
            {viewMode === 'detail' && (
              <div style={{ width: '100%' }}>
                <DetailDepartment
                  //@ts-ignore
                  closeedit={() => setViewMode('list')}
                  viewMode={viewMode}
                  selectedDepartment={selectedDepartment}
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
  departmentstate: state.DEPARTMENT_REDUCER.departmentstate,
  total: state.DEPARTMENT_REDUCER.total,
})

const mapActionsToProps = {
  deleteDepartment: actionCreators.Delete,
  fetchAllDepartment: actionCreators.fetchAll,
}
export default connect(mapStateToProps, mapActionsToProps)(Department as any)
