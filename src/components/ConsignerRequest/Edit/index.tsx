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
import * as actionCreators from '../../../state/actionCreators/consignerRequestAction'
import * as actionBincard from '../../../state/actionCreators/binCardAction'
import * as actionConsigner from '../../../state/actionCreators/consignorAction'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faArchive, faEdit, faInfo } from '@fortawesome/free-solid-svg-icons'
import { userStorageService } from '../../../shared/service/user-storage-services'
import { CollectionQuery } from '../../../shared/collection-query/collection.model'
import dayjs from 'dayjs'
import AddItemsList from '../AddItemList'
import DetailItem from '../DetailItem'

interface CONTROL_STATE {
  consignorId: any
  consignor: string
  date: any
  vatPercentage: any
}
const initialFieldValues: CONTROL_STATE = {
  consignorId: '',
  consignor: '',
  date: '',
  vatPercentage: '',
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

const EditConsignerRequest = ({ ...props }) => {
  const [viewMode, setViewMode] = useState('edit')
  const [viewModeList, setViewModeList] = useState('list')
  const [selectedConsignorRequest, setselectedConsignorRequest] = useState<any>(
    props.selectedConsignorRequest
  )
  const [selectedConsignorRequestList, setselectedConsignorRequestList] =
    useState()
  const [isLoading, setIsLoading] = useState(false)
  const [isUpdateLoading, setIsUpdateLoading] = useState(false)
  const { classes, cx } = useStyles({})
  const { className } = props
  const [pageSize, setPageSize] = useState(10)
  const [pageNumber, setPageNumber] = useState(5)

  useEffect(() => {
    setViewMode(props.viewMode)
    setselectedConsignorRequest(props.selectedConsignorRequest)
    if (props.viewMode === 'new') {
      formik.resetForm({
        values: initialFieldValues,
      })
    }
  }, [props.viewMode, props.selectedConsignorRequest])

  const onFetchAllSuccess = () => {
    setIsLoading(false)
  }

  const onFetchAllError = () => {
    setIsLoading(false)
  }
  useEffect(() => {
    setIsLoading(true)
    props.fetchAllConsignerRequestItems(
      onFetchAllSuccess,
      onFetchAllError,
      selectedConsignorRequest.id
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

  useEffect(() => {
    props.fetchConsigner()
  }, [])

  const consignerOptions = props.consignornamestate.map((item: any) => ({
    id: item.id,
    name: item.name,
  }))

  const getSelectedConsigner = (value: string) =>
    consignerOptions.find((option: { name: string }) => option.name === value)

  const dataSource: any[] = props.consignerrequestitemsstate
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
      title: 'Unit Price',
      dataIndex: 'unitPrice',
      key: 'unitPrice',
   
    },
    {
      title: 'Retail Unit Price',
      dataIndex: 'retailUnitPrice',
      key: 'retailUnitPrice',
    },
    {
      title: 'Action',
      key: 'action',
      render: (record: any) => {
        return (
          <Space size="large">
            <Tooltip title="Edit">
              <IconButton
                onClick={() => {
                  setselectedConsignorRequestList(record)
                  setViewModeList('edit')
                }}
                aria-label="edit"
                color="primary"
              >
                <FontAwesomeIcon icon={faEdit} fontSize="small" />
              </IconButton>
            </Tooltip>
            <Tooltip title="Detail">
              <IconButton
                onClick={() => {
                  setselectedConsignorRequestList(record)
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
      message: 'Success Alert:- Consignor Request is Updated successfully !',
      type: 'primary',
    })
    setTimeout(() => {
      props.closeedit()
    }, 2000)
    setIsUpdateLoading(false)
  }

  const onUpdateError = (action: any) => {
    setNotify({
      isOpen: true,
      message: action,
      type: 'error',
    })
    setTimeout(() => {
      setIsUpdateLoading(false)
    }, 2000)
  }

  const numberRegExp = /^\d+(\.\d{0,2})?$/
  const validationSchema = Yup.object().shape({
    consignorId: Yup.string().required('Consignor is required !'),
    date: Yup.string().required('Date  is required !'),
  })

  const formik = useFormik({
    initialValues: selectedConsignorRequest,
    onSubmit: (values) => {
      setIsUpdateLoading(true)
      props.updateConsignerRequest(
        selectedConsignorRequest.id,
        values,
        onUpdateSuccess,
        onUpdateError
      )
    },
    validationSchema: validationSchema,
  })

  return (
    <div className="insidefrontcontainer">
      <Card
        title={'Update ConsignerRequest '}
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
                <Row gutter={[16, 16]}>
                  <Col xs={24} sm={12} md={12} lg={8}>
                    <Controls.AutocompleteComponent
                      name="consignorId"
                      label="Consignor"
                      value={formik.values.consignor}
                      onChange={(value: string) => {
                        const selectedOption = getSelectedConsigner(value)
                        formik.setFieldValue(
                          'consignorId',
                          selectedOption?.id || ''
                        )
                      }}
                      error={
                        formik.touched.consignorId && formik.errors.consignorId
                          ? formik.errors.consignorId
                          : null
                      }
                      options={consignerOptions}
                    />
                  </Col>
                  <Controls.Input
                    disabled
                    variant="outlined"
                    label="VAT Percentage"
                    value={selectedConsignorRequest.vatPercentage}
                  ></Controls.Input>

                  <DatePicker
                    format="YYYY-MM-DD"
                    required
                    placeholder="Valid Date for Consignor Request "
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
                  <Controls.Input
                    disabled
                    variant="outlined"
                    label="Comment"
                    value={selectedConsignorRequest.comment}
                  ></Controls.Input>
                </Row>

                <Grid item xs={6} className="buttonholderform">
                  <>
                    <Button
                      variant="contained"
                      color="primary"
                      type="submit"
                      className={classes.smMargin}
                      disabled={isUpdateLoading}
                    >
                      {isUpdateLoading ? 'Updating...' : 'Update'}
                    </Button>
                  </>
                </Grid>
              </Grid>
            </Grid>
          </Form>
        </Grid>
        {viewModeList === 'list' && (
          <Grid item xs={12} className="dcholder">
            <Card title="Consignor Request Item Lists">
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
        {viewModeList === 'new' && (
          <div style={{ width: '100%' }}>
            <AddItemsList
              //@ts-ignore
              closeedit={() => setViewModeList('list')}
              viewModeList={viewModeList}
              selectedConsignorRequestList={initialFieldValues}
              selectedConsignorRequest={selectedConsignorRequest}
            />
          </div>
        )}
        {viewModeList === 'edit' && (
          <div style={{ width: '100%' }}>
            <AddItemsList
              //@ts-ignore
              closeedit={() => setViewModeList('list')}
              viewModeList={viewModeList}
              selectedConsignorRequestList={selectedConsignorRequestList}
              selectedConsignorRequest={selectedConsignorRequest}
            />
          </div>
        )}
        {viewModeList === 'detail' && (
          <div style={{ width: '100%' }}>
            <DetailItem
              //@ts-ignore
              closeedit={() => setViewModeList('list')}
              viewModeList={viewModeList}
              selectedConsignorRequestList={selectedConsignorRequestList}
              selectedConsignorRequest={selectedConsignorRequest}
            />
          </div>
        )}
      </Card>
      <Notification notify={notify} setNotify={setNotify} />
    </div>
  )
}

const mapStateToProps = (state: any) => ({
  consignerrequeststate: state.CONSIGNER_REQUEST_REDUCER.consignerrequeststate,
  consignerrequestitemsstate:
    state.CONSIGNER_REQUEST_REDUCER.consignerrequestitemsstate,
  total: state.CONSIGNER_REQUEST_REDUCER.total,
  consignornamestate: state.CONSIGNOR_REDUCER.consignornamestate,
})

const mapActionsToProps = {
  createConsignerRequest: actionCreators.create,
  fetchAllConsignerRequestItems: actionCreators.fetchAllConsignerRequestItems,
  updateConsignerRequest: actionCreators.update,
  fetchAllBincard: actionBincard.fetchBINCARDList,
  fetchConsigner: actionConsigner.fetchConsignor,
}

export default connect(
  mapStateToProps,
  mapActionsToProps
)(EditConsignerRequest as any)
