import React, { useEffect, useRef, useState } from 'react'
import { connect } from 'react-redux'
import * as actionCreators from '../../../state/actionCreators/companyAction'
import CreateCompany from '../Edit'
import DetailCompany from '../Detail'
import { Grid, IconButton, Paper, Tooltip } from '@mui/material'
import { Typographyh6 } from '../../../uicontrols/Typography'
import Button from '@mui/material/Button'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faInfo, faEdit, faArchive } from '@fortawesome/free-solid-svg-icons'
import Notification from '../../../uicontrols/Notification'
import Controls from '../../../uicontrols/commonFormControls/Controls'
import { Card, Dropdown, Input, Menu, Space, Table } from 'antd'
import { DownOutlined } from '@ant-design/icons'
import { CollectionQuery } from '../../../shared/collection-query/collection.model'
import { userStorageService } from '../../../shared/service/user-storage-services'
import { CSVLink } from 'react-csv'
import exportPDF from '../../../shared/service/importPdf'
import { PDF } from '../../../shared/service/model/pdf'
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
import AccountBalanceIcon from '@mui/icons-material/AccountBalance'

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
  address: string
}

const initialFieldValues: CONTROL_STATE = {
  name: '',
  description: '',
  address: '',
}

const typographydata = {
  data: 'Company',
}
const Company = ({ ...props }) => {
  const [pageSize, setPageSize] = useState(10)
  const [pageNumber, setPageNumber] = useState(5)
  const [isLoading, setIsLoading] = useState(false)
  const [viewMode, setViewMode] = useState('list')
  const [selectedCompany, setselectedCompany] = useState()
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
    if (userStorageService.currentUserPermission('View Company') === false) {
      navigate('/unauthorizedPrivilege')
    }
  }, [])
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

  const onFetchAllSuccess = () => {
    setIsLoading(false)
  }

  const onFetchAllError = () => {
    setIsLoading(false)
  }
  useEffect(() => {
    setIsLoading(true)
    props.fetchAllCompany(onFetchAllSuccess, onFetchAllError, request)
  }, [request])

  const componentRef = useRef<HTMLTableElement>(null)
  const CompanyPrint = useReactToPrint({
    content: () => componentRef.current,
    documentTitle: 'Company',
  })

  const CompanyPrintAction = () => {
    CompanyPrint()
  }

  const dataSource: any[] = props.companystate
  const columnsList: any = [
    {
      title: 'Company Name',
      key: 'name',
      dataIndex: 'name',
      sortDirections: ['descend', 'ascend'],
      sorter: (a: any, b: any) => a.name.localeCompare(b.name),
    },
    {
      title: 'Description',
      dataIndex: 'description',
      key: 'description',
    },
    {
      title: 'Company Address',
      dataIndex: 'address',
      key: 'address',
    },
    {
      title: 'Action',
      key: 'action',
      render: (record: any) => {
        return (
          <Space size="large">
            {userStorageService.currentUserPermission('Update Company') && (
              <Tooltip title="Edit">
                <IconButton
                  onClick={() => {
                    setselectedCompany(record)
                    setViewMode('edit')
                  }}
                  aria-label="edit"
                  color="primary"
                >
                  <FontAwesomeIcon icon={faEdit} fontSize="small" />
                </IconButton>
              </Tooltip>
            )}
            {userStorageService.currentUserPermission('View Company') && (
              <Tooltip title="Detail">
                <IconButton
                  onClick={() => {
                    setselectedCompany(record)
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
      title: 'Company Name',
      key: 'name',
      dataIndex: 'name',
    },
    {
      title: 'Description',
      dataIndex: 'description',
      key: 'description',
    },
    {
      title: 'Company Address',
      dataIndex: 'address',
      key: 'address',
    },
  ]

  const exportAll = () => {
    const visibleColumn = [
      {
        key: 'name',
        name: 'Company Name',
      },
      {
        key: 'address',
        name: 'Company Address',
      },
      {
        key: 'description',
        name: 'Description',
      },
    ]
    const pdfConfig: PDF = {
      fileName: 'Company',
      size: 'A4',
      title: 'List of Company',
      orientation: 'portrait',
      unit: 'pt',
    }
    exportPDF({
      items: props.companystate,
      visibleColumn: visibleColumn,
      pdfConfig: pdfConfig,
    })
  }

  const execl = props.companystate
  const Execlheaders = [
    {
      label: 'Company Name',
      key: 'name',
    },
    {
      label: 'Description',
      key: 'description',
    },
    {
      label: 'Company Address',
      key: 'address',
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
              filename="Company"
              title="List of Company"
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
      {userStorageService.currentUserPermission('View Company') === true && (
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
                                  onClick={CompanyPrintAction}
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
                      rowSelection={rowSelection}
                    />
                  </div>
                </Card>
              )}
            </div>

            {viewMode === 'edit' && (
              <div style={{ width: '100%' }}>
                <CreateCompany
                  //@ts-ignore
                  closeedit={() => setViewMode('list')}
                  viewMode={viewMode}
                  selectedCompany={selectedCompany}
                />
              </div>
            )}
            {viewMode === 'detail' && (
              <div style={{ width: '100%' }}>
                <DetailCompany
                  //@ts-ignore
                  closeedit={() => setViewMode('list')}
                  viewMode={viewMode}
                  selectedCompany={selectedCompany}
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
  companystate: state.COMPANY_REDUCER.companystate,
  loading: state.COMPANY_REDUCER.loading,
  total: state.COMPANY_REDUCER.total,
})

const mapActionsToProps = {
  fetchAllCompany: actionCreators.fetchAll,
}
export default connect(mapStateToProps, mapActionsToProps)(Company as any)
