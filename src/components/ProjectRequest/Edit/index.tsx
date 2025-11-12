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
import { Card, Space, Table, Col, Row, DatePicker } from 'antd'
import { CloseCircleOutlined } from '@ant-design/icons'
import { useFormik } from 'formik'
import * as Yup from 'yup'
import Notification from '../../../uicontrols/Notification'
import * as actionCreators from '../../../state/actionCreators/projectRequestAction'
import * as actionBincard from '../../../state/actionCreators/binCardAction'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faEdit, faInfo } from '@fortawesome/free-solid-svg-icons'
import { userStorageService } from '../../../shared/service/user-storage-services'
import { CollectionQuery } from '../../../shared/collection-query/collection.model'
import dayjs from 'dayjs'
// import AddItemsList from '../AddItemList'

interface CONTROL_STATE {
  projectId: any //
  projectName: string
  accountNumber: string
  address: string
  projectItemListRequest: any
  vatPercentage: any
  date: any
  status: any
}
const initialFieldValues: CONTROL_STATE = {
  projectId: '',
  projectName: '',
  address: '',
  accountNumber: '',
  projectItemListRequest: '',
  vatPercentage: 15,
  date: '',
  status: '',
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

const EditProjectRequest = ({ ...props }) => {
  const [viewMode, setViewMode] = useState('edit')
  const [viewModeList, setViewModeList] = useState('list')
  const [selectedProjectRequest, setselectedProjectRequest] = useState<any>(
    props.selectedProjectRequest
  )
  const [resetKey, setResetKey] = React.useState(0)
  const [selectedProjectRequestList, setselectedProjectRequestList] = useState()
  const [isLoading, setIsLoading] = useState(false)
  const [isUpdating, setIsUpdating] = useState(false)
  const { classes, cx } = useStyles({})
  const { className } = props
  const [pageSize, setPageSize] = useState(10)
  const [pageNumber, setPageNumber] = useState(5)
  const [request, setRequest] = useState<CollectionQuery>({
    pageNumber: 1,
    pageSize: 5,
    filters: [],
  })
  useEffect(() => {
    setViewMode(props.viewMode)
    setselectedProjectRequest(props.selectedProjectRequest)
    if (props.viewMode === 'new') {
      formik.resetForm({
        values: initialFieldValues,
      })
    }
  }, [props.viewMode, props.selectedProjectRequest])

  const onFetchAllSuccess = () => {
    setIsLoading(false)
  }

  const onFetchAllError = () => {
    setIsLoading(false)
  }
  useEffect(() => {
    setIsLoading(true)
    props.fetchAllProjectRequestItems(
      onFetchAllSuccess,
      onFetchAllError,
      selectedProjectRequest.id
    )
  }, [])
  useEffect(() => {
    props.fetchAllBincard()
  }, [])
  const [notify, setNotify] = useState({
    isOpen: false,
    message: '',
    type: '',
  })
  const projectOptions = props.consignornamestate.map((item: any) => ({
    id: item.id,
    name: item.name,
  }))

  const getSelectedProject = (value: string) =>
    projectOptions.find((option: { name: string }) => option.name === value)

  const dataSource: any[] = props.projectrequestitemsstate
  const columnsList: any = [
    {
      title: 'Item Description',
      key: 'itemName',
      dataIndex: 'itemName',
      sortDirections: ['descend', 'ascend'],
      sorter: (a: any, b: any) => a.itemName.localeCompare(b.itemName),
    },
    {
      title: 'Quantity',
      dataIndex: 'quantity',
      key: 'quantity',
      sortDirections: ['descend', 'ascend'],
      sorter: (a: any, b: any) => a.quantity.localeCompare(b.quantity),
    },
    {
      title: 'Unit Price',
      dataIndex: 'unitPrice',
      key: 'unitPrice',
      sortDirections: ['descend', 'ascend'],
      sorter: (a: any, b: any) => a.unitPrice.localeCompare(b.unitPrice),
    },
    {
      title: 'Action',
      key: 'action',
      render: (record: any) => {
        return (
          <Space size="large">
            {userStorageService.currentUserPermission(
              'Update Project Request'
            ) && (
              <Tooltip title="Edit">
                <IconButton
                  onClick={() => {
                    setselectedProjectRequestList(record)
                    setViewModeList('edit')
                  }}
                  aria-label="edit"
                  color="primary"
                >
                  <FontAwesomeIcon icon={faEdit} fontSize="small" />
                </IconButton>
              </Tooltip>
            )}
          </Space>
        )
      },
    },
  ]
  const onUpdateSuccess = () => {
    setNotify({
      isOpen: true,
      message: 'Success Alert:- Project Request is Updated successfully !',
      type: 'primary',
    })
    setTimeout(() => {
      props.closeedit()
    }, 2000)
  }

  const onUpdateError = (action: any) => {
    setNotify({
      isOpen: true,
      message: action,
      type: 'error',
    })
  }
  const validationSchema = Yup.object().shape({
    projectId: Yup.string().required('Project Request  To is required !'),
    address: Yup.string().required('Address  is required !'),
    date: Yup.string().required('Date  is required !'),
  })

  const formik = useFormik({
    initialValues: selectedProjectRequest,
    onSubmit: (values) => {
      setIsUpdating(true)
      props.updateProjectRequest(
        selectedProjectRequest.id,
        values,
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
        title={'Update Project Request '}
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
                <Col xs={24} sm={12} md={12} lg={8}>
                  <Controls.AutocompleteComponent
                    key={resetKey}
                    name="projectId"
                    label="Project"
                    value={formik.values.projectName || null}
                    onChange={(value: string) => {
                      const selectedOption = getSelectedProject(value)
                      formik.setFieldValue(
                        'projectId',
                        selectedOption?.id || ''
                      )
                      formik.setFieldValue(
                        'projectName',
                        selectedOption?.name || ''
                      )
                    }}
                    error={
                      formik.touched.projectId && formik.errors.projectId
                        ? formik.errors.projectId
                        : null
                    }
                    options={projectOptions}
                  />
                </Col>
                <Controls.Input
                  variant="outlined"
                  label="Subject"
                  {...formik.getFieldProps('subject')}
                  error={
                    formik.touched.subject && formik.errors.subject
                      ? formik.errors.subject
                      : ''
                  }
                ></Controls.Input>
                <Controls.Input
                  variant="outlined"
                  label="Address"
                  {...formik.getFieldProps('address')}
                  error={
                    formik.touched.address && formik.errors.address
                      ? formik.errors.address
                      : ''
                  }
                ></Controls.Input>
                <Controls.Input
                  variant="outlined"
                  label="Account Number"
                  {...formik.getFieldProps('accountNumber')}
                  error={
                    formik.touched.accountNumber && formik.errors.accountNumber
                      ? formik.errors.accountNumber
                      : ''
                  }
                ></Controls.Input>
                <Row gutter={[16, 16]}>
                  <DatePicker
                    format="YYYY-MM-DD"
                    required
                    placeholder="Date of Project Request "
                    value={
                      formik.values.date
                        ? dayjs(formik.values.date, 'YYYY-MM-DD')
                        : null
                    }
                    onChange={(date) =>
                      formik.setFieldValue(
                        'date',
                        date ? date.format('YYYY-MM-DD') : ''
                      )
                    }
                    onBlur={formik.handleBlur}
                    style={{
                      width: '290px',
                      height: '52px',
                      margin: ' 7px 10px',
                    }}
                    //top, right, bottom,left
                  />
                  {formik.touched.date && formik.errors.date && (
                    <div style={{ color: 'red' }}>
                      {typeof formik.errors.date === 'string'
                        ? formik.errors.date
                        : 'Invalid input'}
                    </div>
                  )}
                </Row>
                <FormControl
                  style={{ width: 200, marginTop: 5, marginLeft: 13 }}
                  variant="outlined"
                  className="selectbox"
                >
                  <Controls.Input
                    id="status"
                    label="Status"
                    select
                    {...formik.getFieldProps('status')}
                    error={
                      formik.touched.status && formik.errors.status
                        ? formik.errors.status
                        : ''
                    }
                  >
                    <MenuItem value="Accepted">Accept</MenuItem>
                    <MenuItem value="Rejected">Reject</MenuItem>
                  </Controls.Input>
                </FormControl>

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
              </Grid>
            </Grid>
          </Form>
        </Grid>
        {viewModeList === 'list' && (
          <Grid item xs={12} className="dcholder">
            <Card title="Project Request  Item Lists">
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
        {/* {viewModeList === 'new' && (
          <div style={{ width: '100%' }}>
            <AddItemsList
              //@ts-ignore
              closeedit={() => setViewModeList('list')}
              viewModeList={viewModeList}
              selectedProjectRequestList={selectedProjectRequestList}
              selectedProjectRequest={selectedProjectRequest}
            />
          </div>
        )}
        {viewModeList === 'edit' && (
          <div style={{ width: '100%' }}>
            <AddItemsList
              //@ts-ignore
              closeedit={() => setViewModeList('list')}
              viewModeList={viewModeList}
              selectedProjectRequestList={selectedProjectRequestList}
              selectedProjectRequest={selectedProjectRequest}
            />
          </div>
        )} */}
      </Card>
      <Notification notify={notify} setNotify={setNotify} />
    </div>
  )
}

const mapStateToProps = (state: any) => ({
  projectrequeststate: state.PROJECT_REQUEST_REDUCER.projectrequeststate,
  projectrequestitemsstate:
    state.PROJECT_REQUEST_REDUCER.projectrequestitemsstate,
  total: state.PROJECT_REQUEST_REDUCER.total,
})

const mapActionsToProps = {
  createProjectRequest: actionCreators.create,
  updateProjectRequest: actionCreators.update,
  fetchAllBincard: actionBincard.fetchBINCARDList,
}

export default connect(
  mapStateToProps,
  mapActionsToProps
)(EditProjectRequest as any)
