import React, { useEffect, useRef, useState } from 'react'
import { connect } from 'react-redux'
import * as actionCreators from '../../../state/actionCreators/employeeAction'
import CreateEmployee from '../Create'
import EditEmployee from '../Edit'
import DetailEmployee from '../../Employee/Detail'
import RoleList from '../RoleAssign'
import { Grid, IconButton, Paper, Tooltip } from '@mui/material'
import IconDashboard from '@mui/icons-material/Dashboard'
import { BreadCrumb } from '../../../uicontrols/BreadCrumb'
import { Typographyh6 } from '../../../uicontrols/Typography'
import Button from '@mui/material/Button'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import {
  faInfo,
  faEdit,
  faLock,
  faArchive,
} from '@fortawesome/free-solid-svg-icons'
import Notification from '../../../uicontrols/Notification'
import Controls from '../../../uicontrols/commonFormControls/Controls'
import { Card, Checkbox, Dropdown, Input, Menu, Space, Table } from 'antd'
import { DownOutlined } from '@ant-design/icons'
import { CollectionQuery } from '../../../shared/collection-query/collection.model'
import { CSVLink } from 'react-csv'
import exportPDF from '../../../shared/service/importPdf'
import { PDF } from '../../../shared/service/model/pdf'
import { userStorageService } from '../../../shared/service/user-storage-services'
import { useNavigate } from 'react-router-dom'
import EngineeringIcon from '@mui/icons-material/Engineering'
import { useReactToPrint } from 'react-to-print'
import Backdrop from '@mui/material/Backdrop'
import Box from '@mui/material/Box'
import Modal from '@mui/material/Modal'
import Fade from '@mui/material/Fade'
import Typography from '@mui/material/Typography'
import AddIcon from '@mui/icons-material/AddTask'
import MailOutlineIcon from '@mui/icons-material/MailOutline'
import PhoneInTalkIcon from '@mui/icons-material/PhoneInTalk'
import ManageAccountsIcon from '@mui/icons-material/ManageAccounts'
import { makeStyles } from 'tss-react/mui'
import EmployeeResetPassword from '../EmployeeResetPassword'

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
  firstName: string
  middleName: string
  lastName: string
  nationality: any
  dateofBirth: string
  sex: string
  maritalStatus: string
  departmentId: any
  address: string
  city: string
  email: string
  mobilePhone: string
  roleId: any
  employeeNationalIdentification: any
}

const initialFieldValues: CONTROL_STATE = {
  firstName: '',
  middleName: '',
  lastName: '',
  dateofBirth: '',
  nationality: '',
  departmentId: '',
  email: '',
  mobilePhone: '',
  sex: '',
  maritalStatus: '',
  roleId: '',
  address: '',
  city: '',
  employeeNationalIdentification: '',
}

const breadcrumpdata = [
  {
    urllink: '/home',
    icon: <IconDashboard />,
    label: 'Home',
  },
  {
    icon: <EngineeringIcon />,
    label: 'User Management',
  },
  {
    icon: '',
    label: 'Employee',
  },
]

const typographydata = {
  data: 'Employee',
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

const Employee = ({ ...props }) => {
  const [pageSize, setPageSize] = useState(10) // UseState React Hook PageSize for Data Grid or table to control pages by given intial value 5.
  const [pageNumber, setPageNumber] = useState(5) // UseState React Hook PageSize for Data Grid or table to control pages by given intial value 5.
  const [isLoading, setIsLoading] = useState(false)
  const [viewMode, setViewMode] = useState('list')
  const [selectedEmployee, setselectedEmployee] = useState()
  const [request, setRequest] = useState<CollectionQuery>({
    pageNumber: 1,
    pageSize: 5,
    filters: [],
  })
  useEffect(() => {
    if (userStorageService.currentUserPermission('View Users') === false) {
      navigate('/unauthorizedPrivilege')
    }
  }, [])
  const [open, setOpen] = React.useState(false)
  const handleOpen = () => setOpen(true)
  const handleClose = () => setOpen(false)
  const navigate = useNavigate()
  const [selectedItem, setSelectedItem] = useState()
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
      message: 'Success Alert:- Employee is Deleted Successfully !',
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
  const onDelete = (fieldid) => {
    setConfirmDialog({
      ...confirmDialog,
      isOpen: false,
    })
    props.deleteEmployee(fieldid, DeleteSuccess, DeleteError)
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
    props.fetchAllEmployeees(onFetchAllSuccess, onFetchAllError, request)
  }, [request])

  const componentRef = useRef<HTMLTableElement>(null)
  const EmployeePrint = useReactToPrint({
    content: () => componentRef.current,
    documentTitle: 'Employee of KDH Engineering PLC',
  })

  const EmployeePrintAction = () => {
    EmployeePrint()
  }
  const dataSource: any[] = props.employeestate
  const columnsList: any = [
    {
      title: 'Full Name',
      key: 'fullName',
      dataIndex: 'fullName',
      sorter: (record1: any, record2: any) => {
        return record1.title > record2.title
      },
    },
    {
      title: 'Email Address',
      dataIndex: 'email',
      key: 'email',
      sorter: (record1: any, record2: any) => {
        return record1.email > record2.email
      },
    },

    {
      title: 'Mobile Number',
      dataIndex: 'mobilePhone',
      key: 'mobilePhone',
      sorter: (record1: any, record2: any) => {
        return record1.mobilePhone > record2.mobilePhone
      },
    },
    {
      title: 'Sex',
      dataIndex: 'sex',
      key: 'sex',
      render: (text: any) => String(text),
    },
    {
      title: 'Role Assign',
      key: 'action',
      render: (record: any) => {
        return (
          <Space size="small">
            {userStorageService.currentUserPermission('Create Users') && (
              <Tooltip title="Role Assign">
                <IconButton
                  onClick={() => {
                    setSelectedItem(record)
                    setViewMode('role')
                  }}
                  aria-label="edit"
                  color="primary"
                >
                  <ManageAccountsIcon />
                </IconButton>
              </Tooltip>
            )}
          </Space>
        )
      },
    },
    {
      title: 'Action',
      key: 'action',
      render: (record: any) => {
        return (
          <Space size="large">
            <Tooltip title="Reset Password">
              <IconButton
                onClick={() => {
                  setselectedEmployee(record)
                  setViewMode('resetPassword')
                }}
                aria-label="resetPassword"
                color="primary"
              >
                <FontAwesomeIcon icon={faLock} fontSize="small" />
              </IconButton>
            </Tooltip>
            {userStorageService.currentUserPermission('Update Users') && (
              <Tooltip title="Edit">
                <IconButton
                  onClick={() => {
                    setselectedEmployee(record)
                    setViewMode('edit')
                  }}
                  aria-label="edit"
                  color="primary"
                >
                  <FontAwesomeIcon icon={faEdit} fontSize="small" />
                </IconButton>
              </Tooltip>
            )}
            {userStorageService.currentUserPermission('Delete Users') && (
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
            {userStorageService.currentUserPermission('View Users') && (
              <Tooltip title="Detail">
                <IconButton
                  onClick={() => {
                    setselectedEmployee(record)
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
  ].filter((item: any) => !item.hidden)

  const columnsListForPrint: any = [
    {
      title: 'User Name',
      key: 'userName',
      dataIndex: 'userName',
    },

    {
      title: 'Employee Full Name',
      dataIndex: 'fullName',
      key: 'fullName',
    },
    {
      title: 'Employee Phone Number',
      dataIndex: 'mobilePhone',
      key: 'mobilePhone',
    },
    {
      title: 'Sex',
      dataIndex: 'sex',
      key: 'sex',
    },
    {
      title: 'Martial Status',
      dataIndex: 'maritalStatus',
      key: 'maritalStatus',
    },

    {
      title: 'Employee Nationality',
      dataIndex: 'employeeNationalityName',
      key: 'employeeNationalityName',
    },
  ]

  const exportAll = () => {
    const visibleColumn = [
      {
        key: 'fullName',
        name: 'Employee Full Name',
      },
      {
        key: 'employeeEmail',
        name: 'Email Address',
      },
      {
        key: 'departmentName',
        name: 'Department',
      },
      {
        key: 'dateofBirth',
        name: 'Birth Date',
      },

      {
        key: 'sex',
        name: 'Sex',
      },
      {
        key: 'maritalStatus',
        name: 'Martial Status',
      },

      {
        key: 'address',
        name: 'Employee Address',
      },

      {
        key: 'mobilePhone',
        name: 'Employee Phone Number',
      },
    ]
    const pdfConfig: PDF = {
      fileName: 'Employee ',
      size: 'A2',
      title: 'List of Employees',
      orientation: 'landscape',
      unit: 'pt',
    }
    exportPDF({
      items: props.employeestate,
      visibleColumn: visibleColumn,
      pdfConfig: pdfConfig,
    })
  }

  const execl = props.employeestate
  const Execlheaders = [
    {
      label: 'Employee Full Name',
      key: 'fullName',
    },
    {
      key: 'employeeEmail',
      label: 'Email Address',
    },

    {
      label: 'BirthDate',
      key: 'dateofBirth',
    },

    {
      label: 'Sex',
      key: 'sex',
    },
    {
      label: 'Martial Status',
      key: 'maritalStatus',
    },

    {
      label: 'Employee Address',
      key: 'address',
    },

    {
      label: 'Employee Nationality',
      key: 'nationality',
    },

    {
      label: 'Employee Phone Number',
      key: 'mobilePhone',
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
              filename="Employee "
              title="List of Employee"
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
    selections: [Table.SELECTION_ALL, Table.SELECTION_NONE],
  }

  const onTrashDelete = () => {
    setConfirmDialog({
      ...confirmDialog,
      isOpen: false,
    })
    props.MultiSoftDeleteEmployee(selectedRowKeys, DeleteSuccess, DeleteError)
  }

  return (
    <div className="appcontainer">
      {userStorageService.currentUserPermission('View Users') == true && (
        <Grid container spacing={0}>
          <div className="row">
            <div className="pull-right">
              {/* BreadCrumpdata */}
              <Paper elevation={8} className="breadcrump">
                <BreadCrumb data={breadcrumpdata} />
              </Paper>
            </div>
          </div>

          <Grid container spacing={3} sm={12}>
            <Grid item xs={12}>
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
                          'Create Users'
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
                                  Export Dashboard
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
                                      onClick={EmployeePrintAction}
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
                                                    <b>
                                                      KDH Manufacturing &
                                                      Trading PLC
                                                    </b>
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
                            onChange: (pageNumber, pageSize) => {
                              setPageNumber(pageNumber)
                              setPageSize(pageSize)
                            },
                            defaultPageSize: 10,
                          }}
                        />
                      </div>
                    </Card>
                  )}
                  {viewMode === 'new' && (
                    <div style={{ width: '100%' }}>
                      <CreateEmployee
                        //@ts-ignore
                        closeedit={() => setViewMode('list')}
                        viewMode={viewMode}
                        selectedEmployee={initialFieldValues}
                      />
                    </div>
                  )}

                  {viewMode === 'edit' && (
                    <div style={{ width: '100%' }}>
                      <EditEmployee
                        //@ts-ignore
                        closeedit={() => setViewMode('list')}
                        viewMode={viewMode}
                        selectedEmployee={selectedEmployee}
                      />
                    </div>
                  )}
                  {viewMode === 'detail' && (
                    <DetailEmployee
                      //@ts-ignore
                      closeedit={() => setViewMode('list')}
                      viewMode={viewMode}
                      selectedEmployee={selectedEmployee}
                    />
                  )}
                  {viewMode === 'resetPassword' && (
                    <EmployeeResetPassword
                      //@ts-ignore
                      closeedit={() => setViewMode('list')}
                      viewMode={viewMode}
                      selectedEmployee={selectedEmployee}
                    />
                  )}

                  {viewMode === 'role' && (
                    <div style={{ width: '100%' }}>
                      <RoleList
                        //@ts-ignore
                        selectedAccount={selectedItem}
                        closeedit={() => setViewMode('list')}
                      />
                    </div>
                  )}
                </div>
              </Paper>

              <Notification notify={notify} setNotify={setNotify} />

              <Controls.ConfirmationDialog
                confirmDialog={confirmDialog}
                setConfirmDialog={setConfirmDialog}
              />
            </Grid>
          </Grid>
          {/*********** Code Ended For:- View Field of study component ***********/}
        </Grid>
      )}
    </div>
  )
}

const mapStateToProps = (state: any) => ({
  employeestate: state.EMPLOYEE_REDUCER.employeestate,
  loading: state.EMPLOYEE_REDUCER.loading,
  total: state.EMPLOYEE_REDUCER.total,
})

const mapActionsToProps = {
  deleteEmployee: actionCreators.Delete,
  MultiSoftDeleteEmployee: actionCreators.multiSoftDelete,
  fetchAllEmployeees: actionCreators.fetchAll,
}

export default connect(mapStateToProps, mapActionsToProps)(Employee as any)
