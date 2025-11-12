import React, { useEffect, useRef, useState } from 'react'
import { connect } from 'react-redux'
import * as actionCreators from '../../../../state/actionCreators/permissionCatagoryActions'
import CreatePermissionCatagory from '../Create'
import DetailPermissionCategory from '../Detail'
import { Grid, IconButton, Paper } from '@mui/material'
import { Typographyh6 } from '../../../../uicontrols/Typography'
import Button from '@mui/material/Button'
import Notification from '../../../../uicontrols/Notification'
import Controls from '../../../../uicontrols/commonFormControls/Controls'
import { Card, Dropdown, Input, Menu, Space, Table, Tooltip } from 'antd'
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
  categoryTitle: string
  categoryDescriprion: string
}

const initialFieldValues: CONTROL_STATE = {
  categoryTitle: '',
  categoryDescriprion: '',
}

const typographydata = {
  data: 'Permission Category',
}
const PermissionCatagory = ({ ...props }) => {
  const [pageSize, setPageSize] = useState(10)
  const [pageNumber, setPageNumber] = useState(5)
  const [isLoading, setIsLoading] = useState(false)
  const [viewMode, setViewMode] = useState('list')
  const [selectedPermissionCatagory, setselectedPermissionCatagory] = useState()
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
      userStorageService.currentUserPermission('View Permission Category') ===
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
    props.fetchAllPermissionCatagorys(
      onFetchAllSuccess,
      onFetchAllError,
      request
    )
  }, [request])

  const PermissionCategoryPrintAction = () => {
    PermissionCategoryPrint()
  }

  const componentRef = useRef<HTMLTableElement>(null)
  const PermissionCategoryPrint = useReactToPrint({
    content: () => componentRef.current,
    documentTitle: 'Permission Category of KDH Engineering PLC ',
  })

  const dataSource: any[] = props.permissioncategorystate
  const columnsList: any = [
    {
      title: 'Permission Category',
      key: 'categoryTitle',
      dataIndex: 'categoryTitle',
      sortDirections: ['descend', 'ascend'],
      sorter: (a: any, b: any) =>
        a.categoryTitle.localeCompare(b.categoryTitle),
    },
    // {
    //   title: "Action",
    //   key: "action",
    //   render: (record: any) => {
    //     return (
    //       <Space size="large">
    //         <Tooltip title="Edit">
    //           <IconButton
    //             onClick={() => {
    //               setselectedPermissionCatagory(record);
    //               setViewMode("edit");
    //             }}
    //             aria-label="edit"
    //             color="primary"
    //           >
    //             <FontAwesomeIcon icon={faEdit} fontSize="small" />
    //           </IconButton>
    //         </Tooltip>
    //       </Space>
    //     );
    //   },
    // },
  ]

  const columnsListForPrint: any = [
    {
      title: 'Permission Category',
      key: 'categoryTitle',
      dataIndex: 'categoryTitle',
    },
  ]

  const exportAll = () => {
    const visibleColumn = [
      {
        key: 'categoryTitle',
        name: 'Permission Category',
      },
    ]
    const pdfConfig: PDF = {
      fileName: 'Permission Category of KDH Engineering PLC ',
      size: 'A4',
      title: 'List of Permission Category',
      orientation: 'portrait',
      unit: 'pt',
    }
    exportPDF({
      items: props.permissioncategorystate,
      visibleColumn: visibleColumn,
      pdfConfig: pdfConfig,
    })
  }

  const execl = props.permissioncategorystate
  const Execlheaders = [
    {
      label: 'Permission Category',
      key: 'categoryTitle',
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
              filename="Permission Category of KDH Engineering PLC "
              title="List of Permission Category"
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
      {userStorageService.currentUserPermission('View Permission Category') ===
        true && (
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
                                  onClick={PermissionCategoryPrintAction}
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
                                                  <b>KDH Engineering PLC </b>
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
                  <CreatePermissionCatagory
                    //@ts-ignore
                    closeedit={() => setViewMode('list')}
                    viewMode={viewMode}
                    selectedPermissionCatagory={initialFieldValues}
                  />
                </div>
              )}

              {viewMode === 'edit' && (
                <div style={{ width: '100%' }}>
                  <CreatePermissionCatagory
                    //@ts-ignore
                    closeedit={() => setViewMode('list')}
                    viewMode={viewMode}
                    selectedPermissionCatagory={selectedPermissionCatagory}
                  />
                </div>
              )}
              {viewMode === 'detail' && (
                <div style={{ width: '100%' }}>
                  <DetailPermissionCategory
                    //@ts-ignore
                    closeedit={() => setViewMode('list')}
                    viewMode={viewMode}
                    selectedPermissionCatagory={selectedPermissionCatagory}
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
  permissioncategorystate:
    state.PERMISSIONCATEGORY_REDUCER.permissioncategorystate,
  loading: state.PERMISSION_REDUCER.loading,
  total: state.PERMISSION_REDUCER.total,
})

const mapActionsToProps = {
  fetchAllPermissionCatagorys: actionCreators.fetchAll,
}
export default connect(
  mapStateToProps,
  mapActionsToProps
)(PermissionCatagory as any)
