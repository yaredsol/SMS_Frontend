import React, { useState, useEffect } from 'react'
import { Grid, Button } from '@mui/material'
import { Form } from '../../../uicontrols/commonFormControls/Form'
import { makeStyles } from 'tss-react/mui'
import { connect } from 'react-redux'
import Controls from '../../../uicontrols/commonFormControls/Controls'
import { Card, Col, DatePicker, Row, Space, Table } from 'antd'
import { CloseCircleOutlined } from '@ant-design/icons'
import { useFormik } from 'formik'
import Notification from '../../../uicontrols/Notification'
import * as actionCreatorItem from '../../../state/actionCreators/projectItemAction'
import * as actionUser from '../../../state/actionCreators/roleManagementActions'
import * as actionWarehouse from '../../../state/actionCreators/warehouseReqAction'
import { CollectionQuery } from '../../../shared/collection-query/collection.model'
import { userStorageService } from '../../../shared/service/user-storage-services'

interface CONTROL_STATE {
  warehouseRequisitionFormLists: any
  purpose: any
  from: any
  isProjectRequest: any
  isSendWearHouseRquesition: any
  projectId: any
}

const initialFieldValues: CONTROL_STATE = {
  warehouseRequisitionFormLists: '',
  purpose: '',
  from: '',
  isProjectRequest: true,
  isSendWearHouseRquesition: true,
  projectId: '',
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

const SendWarehouseReq = ({ ...props }) => {
  const [viewMode, setViewMode] = useState('edit')
  const [viewModeList, setViewModeList] = useState('list')
  const [selectedProject, setselectedProject] = useState<any>(
    props.selectedProject
  )
  const [resetKey, setResetKey] = React.useState(0)
  const [selectedProjectList, setselectedProjectList] = useState()
  const [isLoading, setIsLoading] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)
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
    setselectedProject(props.selectedProject)
    if (props.viewMode === 'new') {
      formik.resetForm({
        values: initialFieldValues,
      })
    }
  }, [props.viewMode, props.selectedProject])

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

  const [notify, setNotify] = useState({
    isOpen: false,
    message: '',
    type: '',
  })

  const onCreateSuccess = () => {
    setNotify({
      isOpen: true,
      message:
        'Success Alert:- Warehouse Requisition is Created Successfully !',
      type: 'primary',
    })
    setTimeout(() => {
      setIsLoading(false)
      props.closeedit()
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

  const dataSource: any[] = props.projectitemstate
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
      dataIndex: 'itemQuantity',
      key: 'itemQuantity',
    },
    {
      title: 'Unit',
      dataIndex: 'unitName',
      key: 'unitName',
    },
  ]

  const [selectedRowKeys, setSelectedRowKeys] = useState<any[]>([])
  const [selectedRowData, setSelectedRowData] = useState<any[]>([])
  const [inputFields, setInputFields] = useState(
    dataSource.map((item) => ({
      projectItemId: item.id,
    }))
  )

  const onSelectChange = (newSelectedRowKeys: any[], selectedRows: any[]) => {
    setSelectedRowKeys(newSelectedRowKeys)
    setSelectedRowData(selectedRows)

    // Get the selected projectItemIds
    const selectedProjectItemIds = selectedRows.map((row) => row.id)

    // Update inputFields with only selected rows
    const updatedInputFields = dataSource
      .filter((item) => selectedProjectItemIds.includes(item.id)) // Filter for selected rows
      .map((item) => ({
        projectItemId: item.id, // Only include the projectItemId of selected rows
      }))

    setInputFields(updatedInputFields) // Update the inputFields
  }

  const rowSelection = {
    selectedRowKeys,
    onChange: onSelectChange,
    selections: [Table.SELECTION_ALL, Table.SELECTION_NONE],
  }

  const formik = useFormik({
    initialValues: selectedProject,
    onSubmit: (values) => {
      setIsSubmitting(true)
      values.isProjectRequest = true
      values.projectId = selectedProject.id
      values.purpose = 'For Poject'
      values.warehouseRequisitionFormLists = inputFields
      props.createWareHouse(values, onCreateSuccess, onCreateError)
    },
  })

  return (
    <div className="insidefrontcontainer">
      <Card
        title={'Send Warehouse Requisition'}
        extra={
          <a onClick={props.closeedit}>
            <CloseCircleOutlined translate={undefined} />
          </a>
        }
      >
        {viewModeList === 'list' && (
          <Grid item xs={12} className="dcholder">
            <Card title="Project Item Lists">
              <div>
                <p>Please select Project Items using Checkbox</p>
                {selectedRowKeys.length > 0 && (
                  <div className="delete-container">
                    <div>
                      <Button
                        size="large"
                        variant="outlined"
                        color="error"
                        onClick={(e) => {
                          // Prevent the default behavior if needed (form submission)
                          e.preventDefault()
                          // Trigger Formik submit
                          formik.handleSubmit()
                        }}
                      >
                        <div className="font-medium">Send</div>
                      </Button>
                    </div>
                  </div>
                )}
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
          </Grid>
        )}
      </Card>
      <Notification notify={notify} setNotify={setNotify} />
    </div>
  )
}

const mapStateToProps = (state: any) => ({
  projectstate: state.PROJECT_REDUCER.projectstate,
  projectitemstate: state.PROJECT_ITEMS_REDUCER.projectitemstate,
  userState: state.ROLE_MANAGEMENT_REDUCER.userState,
  total: state.PROJECT_REDUCER.total,
})

const mapActionsToProps = {
  createWareHouse: actionWarehouse.create,
  fetchProjectItem: actionCreatorItem.fetchNotDelivered,
  fetchAllUser: actionUser.GetAll,
}

export default connect(
  mapStateToProps,
  mapActionsToProps
)(SendWarehouseReq as any)
