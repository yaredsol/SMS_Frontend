import React, { useState, useEffect } from 'react'
import {
  Grid,
  Button,
  FormControl,
  MenuItem,
  IconButton,
  Tooltip,
} from '@mui/material'
import { Form } from '../../../uicontrols/commonFormControls/Form'
import { makeStyles } from 'tss-react/mui'
import { connect } from 'react-redux'
import Controls from '../../../uicontrols/commonFormControls/Controls'
import {
  Card,
  Space,
  Table,
  Col,
  Row,
  DatePicker,
  Upload,
  Button as ButtonAnt,
} from 'antd'
import { CloseCircleOutlined, UploadOutlined } from '@ant-design/icons'
import { useFormik } from 'formik'
import * as Yup from 'yup'
import Notification from '../../../uicontrols/Notification'
import * as actionCreators from '../../../state/actionCreators/projectAction'
import * as actionCreatorItem from '../../../state/actionCreators/projectItemAction'
import * as actionClient from '../../../state/actionCreators/clientAction'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faArchive, faEdit, faInfo } from '@fortawesome/free-solid-svg-icons'
import { userStorageService } from '../../../shared/service/user-storage-services'
import { CollectionQuery } from '../../../shared/collection-query/collection.model'
import dayjs from 'dayjs'
import { appUrl } from '../../../AppURI'
import AddItemsList from '../AddItemsList'
import DetailItem from '../DetailItem'

interface CONTROL_STATE {
  clientId: any
  name: string
  description: string
  amount: string
  file: any
  startDate: any
  endDate: any
  status: any
  // comment: any
  // checkedById: any
}

const initialFieldValues: CONTROL_STATE = {
  clientId: '',
  name: '',
  description: '',
  amount: '',
  file: '',
  startDate: '',
  endDate: '',
  status: '',
  // comment: '',
  // checkedById: '',
}
// *********** Code For:- The CSS code using useStyle***********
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

const EditProject = ({ ...props }) => {
  const [viewMode, setViewMode] = useState('edit')
  const [viewModeList, setViewModeList] = useState('list')
  const [selectedProject, setselectedProject] = useState<any>(
    props.selectedProject
  )
  const [resetKey, setResetKey] = React.useState(0)
  const [selectedProjectList, setselectedProjectList] = useState()
  const [isLoading, setIsLoading] = useState(false)
  const [isUpdating, setIsUpdating] = useState(false)
  const { classes, cx } = useStyles({})
  const { className } = props
  const [fileList, setFileList] = useState<any[]>([])
  const [validFileFormat, setValidFileFormat] = useState(false)
  const [fileRequired, setFileRequired] = useState(false)
  const [pageSize, setPageSize] = useState(10)
  const [pageNumber, setPageNumber] = useState(5)
  const [request, setRequest] = useState<CollectionQuery>({
    pageNumber: 1,
    pageSize: 5,
    filters: [],
  })
  useEffect(() => {
    setViewMode(props.viewMode)
    setselectedProject(props.selectedProject)
    if (props.viewMode === 'new') {
      formik.resetForm({
        values: initialFieldValues,
      })
    }
  }, [props.viewMode, props.selectedProject])

  const clientOptions = props.clientnamestate.map((item: any) => ({
    id: item.id,
    name: item.name,
  }))
  const getSelectedClient = (value: string) =>
    clientOptions.find((option: { name: string }) => option.name === value)

  const onFetchAllSuccess = () => {
    setIsLoading(false)
  }

  const onFetchAllError = () => {
    setIsLoading(false)
  }
  useEffect(() => {
    setIsLoading(true)
    props.fetchProjectItem(
      onFetchAllSuccess,
      onFetchAllError,
      selectedProject.id
    )
  }, [])
  useEffect(() => {
    props.fetchClient()
  }, [])
  const [notify, setNotify] = useState({
    isOpen: false,
    message: '',
    type: '',
  })

  const beforeUpload = (file: any): boolean => {
    setFileList([])
    if (
      file.type ===
        'application/vnd.openxmlformats-officedocument.wordprocessingml.document' ||
      file.type === 'application/vnd.ms-excel' ||
      file.type === 'application/msword' ||
      file.type === 'application/pdf' ||
      file.type === 'image/jpeg' ||
      file.type === 'image/png' ||
      file.type === 'image/svg+xml' ||
      file.type ===
        'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' || // .xlsx
      file.type === 'application/vnd.ms-excel' || // .xls
      file.type === 'text/csv' // .csv
    ) {
      setFileList((prev) => {
        return [...prev, file]
      })
      setValidFileFormat(false)
      return false
    } else {
      setValidFileFormat(true)
      return true
    }
  }
  const [confirmDialog, setConfirmDialog] = useState({
    isOpen: false,
    title: '',
    subTitle: '',
  })
  const DeleteSuccess = () => {
    setIsLoading(false)

    setNotify({
      isOpen: true,
      message: 'Success Alert:- Project Item is successfully Deleted.',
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
    props.deleteProjectItem(id, DeleteSuccess, DeleteError)
  }

  const dataSource: any[] = props.projectitemstate
  const columnsList: any = [
    {
      title: 'Item Description',
      key: 'itemName',
      dataIndex: 'itemName',
    },
    {
      title: 'Quantity',
      dataIndex: 'itemQuantity',
      key: 'itemQuantity',
    },
    {
      title: 'Unit Price',
      dataIndex: 'price',
      key: 'price',
    },
    {
      title: 'Unit',
      dataIndex: 'unitName',
      key: 'unitName',
    },
    {
      title: 'Status',
      dataIndex: 'projectStatus',
      key: 'projectStatus',
    },
    {
      title: 'Action',
      key: 'action',
      render: (record: any) => {
        return (
          <Space size="large">
            {userStorageService.currentUserPermission('Update Project') && (
              <Tooltip title="Edit">
                <IconButton
                  onClick={() => {
                    setselectedProjectList(record)
                    setViewModeList('edit')
                  }}
                  aria-label="edit"
                  color="primary"
                >
                  <FontAwesomeIcon icon={faEdit} fontSize="small" />
                </IconButton>
              </Tooltip>
            )}
            {/* {userStorageService.currentUserPermission('Delete Project') && (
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
            )} */}
            <Tooltip title="Detail">
              <IconButton
                onClick={() => {
                  setselectedProjectList(record)
                  setViewModeList('detail')
                }}
                aria-label="detail"
                color="secondary"
              >
                <FontAwesomeIcon icon={faInfo} fontSize="small" />
              </IconButton>
            </Tooltip>
          </Space>
        )
      },
    },
  ]
  const onUpdateSuccess = () => {
    setNotify({
      isOpen: true,
      message: 'Success Alert:- Project is Updated successfully !',
      type: 'primary',
    })
    setTimeout(() => {
      setIsUpdating(false)
      props.closeedit()
    }, 2000)
  }

  const onUpdateError = (action: any) => {
    setNotify({
      isOpen: true,
      message: action,
      type: 'error',
    })
    setTimeout(() => {
      setIsUpdating(false)
    }, 2000)
  }
  const numberRegExp = /^\d+(\.\d{0,2})?$/
  const validationSchema = Yup.object().shape({
    name: Yup.string().required('Project is required !'),
    clientId: Yup.string().required('Client is required !'),
    startDate: Yup.string().required('Start date is required !'),
    endDate: Yup.string().required('End date is required !'),
    amount: Yup.string()
      .required('Amount is required !')
      .matches(numberRegExp, 'Please Insert The Correct Input '),
  })

  const formik = useFormik({
    initialValues: selectedProject,
    onSubmit: (values) => {
      setIsUpdating(true)
      const formData = new FormData()
      fileList.forEach((file: any) => {
        formData.append('fileAttachement', file)
      })
      formData.append('clientId', values.clientId)
      formData.append('name', values.name)
      formData.append('description', values.description)
      formData.append('amount', values.amount)
      formData.append('startDate', values.startDate)
      formData.append('endDate', values.endDate)
      formData.append('status', values.status)
      // formData.append('comment', values.comment)
      // formData.append('checkedById', values.checkedById)

      props.updateProject(
        selectedProject.id,
        formData,
        onUpdateSuccess,
        onUpdateError
      )
    },
    validationSchema: validationSchema,
  })

  const onReset = () => {
    formik.resetForm({
      values: initialFieldValues,
    })
    setResetKey((prevKey) => prevKey + 1)
  }

  return (
    <div className="insidefrontcontainer">
      <Card
        title={'Update Project'}
        extra={
          <a onClick={props.closeedit}>
            <CloseCircleOutlined translate={undefined} />
          </a>
        }
      >
        <Grid alignItems="left">
          <Form
            autoComplete="off"
            noValidate
            className={cx(classes.root, className)}
            onSubmit={formik.handleSubmit}
          >
            <Grid container>
              <Grid item xs={12}>
                <Row gutter={[16, 16]} justify="start">
                  <Controls.Input
                    variant="outlined"
                    label="Project Name"
                    required
                    {...formik.getFieldProps('name')}
                    error={
                      formik.touched.name && formik.errors.name
                        ? formik.errors.name
                        : ''
                    }
                  ></Controls.Input>

                  <Col span={8}>
                    <Controls.AutocompleteComponent
                      key={resetKey}
                      name="clientId"
                      label="ClientId"
                      value={formik.values.clientName}
                      onChange={(value: string) => {
                        const selectedOption = getSelectedClient(value)
                        formik.setFieldValue(
                          'clientId',
                          selectedOption?.id || ''
                        )
                        formik.setFieldValue(
                          'clientName',
                          selectedOption?.name || ''
                        )
                      }}
                      error={
                        formik.touched.clientId && formik.errors.clientId
                          ? formik.errors.clientId
                          : null
                      }
                      options={clientOptions}
                    />
                  </Col>
                  <Controls.Input
                    variant="outlined"
                    label="Amount"
                    multiline
                    {...formik.getFieldProps('amount')}
                    error={
                      formik.touched.amount && formik.errors.amount
                        ? formik.errors.amount
                        : ''
                    }
                  ></Controls.Input>
                </Row>
                <Row gutter={[16, 16]} justify="start">
                  <Col xs={24} sm={12} md={8}>
                    <DatePicker
                      format="YYYY-MM-DD"
                      required
                      placeholder="Start Date"
                      value={
                        formik.values.startDate
                          ? dayjs(formik.values.startDate, 'YYYY-MM-DD')
                          : null
                      }
                      onChange={(date) =>
                        formik.setFieldValue(
                          'startDate',
                          date ? date.format('YYYY-MM-DD') : ''
                        )
                      }
                      onBlur={formik.handleBlur}
                      style={{
                        width: '99%', // Full width for responsiveness
                        height: '52px',
                        margin: ' 7px 0px',
                      }}
                    />
                    {formik.touched.startDate && formik.errors.startDate && (
                      <div style={{ color: 'red' }}>
                        {typeof formik.errors.startDate === 'string'
                          ? formik.errors.startDate
                          : 'Invalid input'}
                      </div>
                    )}
                  </Col>
                  <Col xs={24} sm={12} md={8}>
                    <DatePicker
                      format="YYYY-MM-DD"
                      required
                      placeholder="End Date"
                      value={
                        formik.values.endDate
                          ? dayjs(formik.values.endDate, 'YYYY-MM-DD')
                          : null
                      }
                      onChange={(date) =>
                        formik.setFieldValue(
                          'endDate',
                          date ? date.format('YYYY-MM-DD') : ''
                        )
                      }
                      onBlur={formik.handleBlur}
                      style={{
                        width: '100%', // Full width for responsiveness
                        height: '52px',
                        margin: ' 7px 0px',
                      }}
                    />
                    {formik.touched.endDate && formik.errors.endDate && (
                      <div style={{ color: 'red' }}>
                        {typeof formik.errors.endDate === 'string'
                          ? formik.errors.endDate
                          : 'Invalid input'}
                      </div>
                    )}
                  </Col>

                  <Controls.Input
                    variant="outlined"
                    label="Description"
                    multiline
                    {...formik.getFieldProps('description')}
                    error={
                      formik.touched.description && formik.errors.description
                        ? formik.errors.description
                        : ''
                    }
                  ></Controls.Input>
                  <Controls.Input
                    disabled
                    variant="outlined"
                    label="Comment"
                    value={selectedProject.comment}
                  ></Controls.Input>
                </Row>
              </Grid>
            </Grid>
            <Grid>
              <Upload
                defaultFileList={[...fileList]}
                beforeUpload={beforeUpload}
                className="upload-list-inline"
                maxCount={1}
              >
                <ButtonAnt icon={<UploadOutlined translate={undefined} />}>
                  Project File
                </ButtonAnt>
                <br />
                {fileRequired ? (
                  <span className="text-danger"> Project File is Required</span>
                ) : null}

                {validFileFormat ? (
                  <span className="text-danger">
                    Invalid file format, Only csv, xls and xlsx files are
                    allowed! Invalid file format, Please upload a valid file in
                    PDF, DOC, DOCX, csv, xls, xlsx, JPG or PNG format only!
                  </span>
                ) : null}
              </Upload>
            </Grid>
            <br></br>
            <Card>
              <Grid container spacing={2}>
                {selectedProject.file && selectedProject.file.filePath && (
                  <Col xs={24} sm={12} md={8} lg={6}>
                    {' '}
                    {/* Responsive column */}
                    <Button
                      variant="outlined"
                      target="_blank"
                      href={
                        appUrl +
                        `Projects/download-file?filePath=${selectedProject.file.filePath}`
                      }
                    >
                      View File
                    </Button>
                  </Col>
                )}
              </Grid>
            </Card>
            <Grid item xs={6} className="buttonholderform">
              <>
                <Button
                  variant="contained"
                  color="primary"
                  type="submit"
                  className={classes.smMargin}
                  disabled={isUpdating}
                >
                  {isUpdating ? 'Updating...' : 'Update'}
                </Button>

                <Button
                  variant="contained"
                  color="error"
                  className={classes.smMargin}
                  onClick={() => onReset()}
                >
                  Reset
                </Button>
              </>
            </Grid>
          </Form>
        </Grid>

        {viewModeList === 'new' && (
          <div style={{ width: '100%' }}>
            <AddItemsList
              //@ts-ignore
              closeedit={() => setViewModeList('list')}
              viewModeList={viewModeList}
              selectedProject={selectedProject}
              selectedProjectList={initialFieldValues}
            />
          </div>
        )}
        {viewModeList === 'edit' && (
          <div style={{ width: '100%' }}>
            <AddItemsList
              //@ts-ignore
              closeedit={() => setViewModeList('list')}
              viewModeList={viewModeList}
              selectedProjectList={selectedProjectList}
              selectedProject={selectedProject}
            />
          </div>
        )}
        {viewModeList === 'detail' && (
          <div style={{ width: '100%' }}>
            <DetailItem
              //@ts-ignore
              closeedit={() => setViewModeList('list')}
              viewModeList={viewModeList}
              selectedProjectList={selectedProjectList}
              selectedProject={selectedProject}
            />
          </div>
        )}
      </Card>
      {viewModeList === 'list' && (
        <Grid item xs={12} className="dcholder">
          <Card title="Project Item Lists">
            <div>
              <Button
                variant="contained"
                onClick={() => {
                  setViewModeList('new')
                }}
              >
                Add Items
              </Button>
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
        </Grid>
      )}
      <Notification notify={notify} setNotify={setNotify} />
      <Controls.ConfirmationDialog
        confirmDialog={confirmDialog}
        setConfirmDialog={setConfirmDialog}
      />
    </div>
  )
}

const mapStateToProps = (state: any) => ({
  projectstate: state.PROJECT_REDUCER.projectstate,
  projectitemstate: state.PROJECT_ITEMS_REDUCER.projectitemstate,
  clientnamestate: state.CLIENT_REDUCER.clientnamestate,
  total: state.PROJECT_ITEMS_REDUCER.total,
})

const mapActionsToProps = {
  updateProject: actionCreators.update,
  deleteProjectItem: actionCreatorItem.Delete,
  fetchProjectItem: actionCreatorItem.fetchAll,
  fetchClient: actionClient.fetchClient,
}

export default connect(mapStateToProps, mapActionsToProps)(EditProject as any)
