import React, { useEffect, useRef, useState } from 'react'
import { connect } from 'react-redux'
import * as actionCreators from '../../../../state/actionCreators/taskAction_Actions'
import CreateTaskAction from '../Create'
import DetailTaskAction from '../Detail'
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
import { Card, Dropdown, Input, Menu, Space, Table } from 'antd'
import { CollectionQuery } from '../../../../shared/collection-query/collection.model'
import { userStorageService } from '../../../../shared/service/user-storage-services'
import { DownOutlined } from '@ant-design/icons'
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
  actionName: string
  actionDesciption: string
}

const initialFieldValues: CONTROL_STATE = {
  actionName: '',
  actionDesciption: '',
}

const typographydata = {
  data: 'Action',
}
const TaskAction = ({ ...props }) => {
  const [isLoading, setIsLoading] = useState(false)
  const [viewMode, setViewMode] = useState('list')
  const [selectedTaskAction, setselectedTaskAction] = useState()
  const [pageSize, setPageSize] = useState(10)
  const [pageNumber, setPageNumber] = useState(5)
  const [request, setRequest] = useState<CollectionQuery>({
    pageNumber: 1,
    pageSize: 5,
    filters: [],
  })
  useEffect(() => {
    if (userStorageService.currentUserPermission('View Action') === false) {
      navigate('/unauthorizedPrivilege')
    }
  }, [])
  const navigate = useNavigate()
  const [open, setOpen] = React.useState(false)
  const handleOpen = () => setOpen(true)
  const handleClose = () => setOpen(false)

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
      message: 'Success Alert:- Action is successfully Deleted.',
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
    props.deleteTaskAction(fieldid, DeleteSuccess, DeleteError)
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
    props.fetchAllTaskAction(onFetchAllSuccess, onFetchAllError, request)
  }, [request])

  const TaskActionPrintAction = () => {
    TaskActionPrint()
  }

  const componentRef = useRef<HTMLTableElement>(null)
  const TaskActionPrint = useReactToPrint({
    content: () => componentRef.current,
    documentTitle: 'Actions of KDH Engineering PLC',
  })

  const dataSource: any[] = props.taskactionstate
  const columnsList: any = [
    {
      title: 'Action',
      key: 'actionName',
      dataIndex: 'actionName',
      sortDirections: ['descend', 'ascend'],
      sorter: (a: any, b: any) => a.actionName.localeCompare(b.actionName),
    },
  ]
  const columnsListForPrint: any = [
    {
      title: 'Action',
      key: 'actionName',
      dataIndex: 'actionName',
    },
  ]

  const exportAll = () => {
    const visibleColumn = [
      {
        key: 'actionName',
        name: 'Action',
      },
    ]
    const pdfConfig: PDF = {
      fileName: 'Actions of KDH Engineering PLC',
      size: 'A4',
      title: 'List of Action',
      orientation: 'portrait',
      unit: 'pt',
    }
    exportPDF({
      items: props.taskactionstate,
      visibleColumn: visibleColumn,
      pdfConfig: pdfConfig,
    })
  }

  const execl = props.taskactionstate
  const Execlheaders = [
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
              filename="Actions of KDH Engineering PLC"
              title="List of Action"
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

    props.MultiSoftDeleteTaskAction(selectedRowKeys, DeleteSuccess, DeleteError)
  }

  return (
    <div className="appcontainer">
      {userStorageService.currentUserPermission('View Action') === true && (
        <Grid container spacing={0}>
          <div className="row">
            <div className="pull-right"></div>
          </div>

          {/*********** Code Started For:- View Employee component ***********/}
          <Grid item xs={12} sm={12}>
            <div className="row">
              <div className="pull-left viewdesc">
                {viewMode === 'list' ? (
                  <Typographyh6 data={typographydata.data} />
                ) : (
                  ''
                )}
              </div>
            </div>

            <div
              className="ag-theme-alpine flex"
              style={{ height: '500px', width: '100%' }}
            >
              {viewMode === 'list' && (
                <Card className="w-full">
                  <div>
                    <div className="flex">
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
                                  onClick={TaskActionPrintAction}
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
              {viewMode === 'new' && (
                <div style={{ width: '100%' }}>
                  <CreateTaskAction
                    //@ts-ignore
                    closeedit={() => setViewMode('list')}
                    viewMode={viewMode}
                    selectedTaskAction={initialFieldValues}
                  />
                </div>
              )}

              {viewMode === 'edit' && (
                <div style={{ width: '100%' }}>
                  <CreateTaskAction
                    //@ts-ignore
                    closeedit={() => setViewMode('list')}
                    viewMode={viewMode}
                    selectedTaskAction={selectedTaskAction}
                  />
                </div>
              )}

              {viewMode === 'detail' && (
                <div style={{ width: '100%' }}>
                  <DetailTaskAction
                    //@ts-ignore
                    closeedit={() => setViewMode('list')}
                    viewMode={viewMode}
                    selectedTaskAction={selectedTaskAction}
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
  taskactionstate: state.TASKACTION_REDUCER.taskactionstate,
  loading: state.TASKACTION_REDUCER.loading,
  total: state.TASKACTION_REDUCER.total,
})

const mapActionsToProps = {
  deleteTaskAction: actionCreators.Delete,
  fetchAllTaskAction: actionCreators.fetchAll,
  MultiSoftDeleteTaskAction: actionCreators.multiSoftDelete,
}
export default connect(mapStateToProps, mapActionsToProps)(TaskAction as any)
