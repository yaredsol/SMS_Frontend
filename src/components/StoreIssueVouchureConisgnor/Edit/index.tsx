import React, { useState, useEffect } from 'react'
import { Grid, Button, FormControl, MenuItem } from '@mui/material'
import { Form } from '../../../uicontrols/commonFormControls/Form'
import { makeStyles } from 'tss-react/mui'
import { connect } from 'react-redux'
import Controls from '../../../uicontrols/commonFormControls/Controls'
import { Card, Col, Row, Table } from 'antd'
import { CloseCircleOutlined } from '@ant-design/icons'
import { useFormik } from 'formik'
import * as Yup from 'yup'
import Notification from '../../../uicontrols/Notification'
import * as actionCreators from '../../../state/actionCreators/storeIssueVocAction'
import { CollectionQuery } from '../../../shared/collection-query/collection.model'

interface CONTROL_STATE {
  requestedBy: any
  authorizedBy: any
  preparedBy: any
  date: any
  status: any
  storeKeeper: any
  receivedBy: any
}

const initialFieldValues: CONTROL_STATE = {
  requestedBy: '',
  authorizedBy: '',
  preparedBy: '',
  date: '',
  status: '',
  storeKeeper: '',
  receivedBy: '',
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

const EditSIV = ({ ...props }) => {
  const [viewMode, setViewMode] = useState('new')
  const [selectedSIV, setselectedSIV] = useState<any>(props.selectedSIV)
  const { classes, cx } = useStyles({})
  const { className } = props
  const [isLoading, setIsLoading] = useState(false)
  const [isUpdating, setIsUpdating] = useState(false)
  const [pageSize, setPageSize] = useState(10)
  const [pageNumber, setPageNumber] = useState(5)
  const [request, setRequest] = useState<CollectionQuery>({
    pageNumber: 1,
    pageSize: 5,
    filters: [],
  })
  useEffect(() => {
    setViewMode(props.viewMode)
    setselectedSIV(props.selectedSIV)
    if (props.viewMode === 'new') {
      formik.resetForm({
        values: initialFieldValues,
      })
    }
  }, [props.viewMode, props.selectedSIV])
  const onFetchAllSuccess = () => {
    setIsLoading(false)
  }

  const onFetchAllError = () => {
    setIsLoading(false)
  }

  useEffect(() => {
    setIsLoading(true)
    props.fetchStoreIssueVocItems(
      onFetchAllSuccess,
      onFetchAllError,
      selectedSIV.id
    )
  }, [])

  const [notify, setNotify] = useState({
    isOpen: false,
    message: '',
    type: '',
  })

  const dataSource: any[] = props.storeissuevocitemstate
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
    },
    {
      title: 'Unit',
      dataIndex: 'unit',
      key: 'unit',
    },
    {
      title: 'Unit Price',
      dataIndex: 'unitPrice',
      key: 'unitPrice',
    },
  ]
  const onUpdateSuccess = () => {
    setNotify({
      isOpen: true,
      message: 'Success Alert:- SIV is Updated successfully !',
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
  const onCreateSuccess = () => {
    setNotify({
      isOpen: true,
      message: 'Success Alert:- SIV is Created Successfully !',
      type: 'primary',
    })
    setTimeout(() => {
      setIsLoading(false)
      props.closeedit()
    }, 2000)
  }

  const onCreateError = (action: any) => {
    setNotify({
      isOpen: true,
      message: action,
      type: 'error',
    })
  }
  const statusError = () => {
    setNotify({
      isOpen: true,
      message: 'Please insert the status!!',
      type: 'error',
    })
    setTimeout(() => {
      setIsLoading(false)
    }, 2000)
  }
  const stringRegExp = /^[a-z-A-Z-\_\,-\/\&\ ]*$/
  const numberRegExp = /^\d+(\.\d{0,2})?$/
  const validationSchema = Yup.object().shape({
    status: Yup.string().required('SIV Status is required !'),
  })

  const formik = useFormik({
    initialValues: selectedSIV,
    onSubmit: (values) => {
      setIsUpdating(true)
      if (values.status == 'Pending') {
        statusError()
      } else {
        props.updateSIV(selectedSIV.id, values, onUpdateSuccess, onUpdateError)
      }
    },
    validationSchema: validationSchema,
  })

  const onReset = () => {
    formik.resetForm({
      values: initialFieldValues,
    })
  }
  return (
    <div className="insidefrontcontainer">
      <Card
        title={'Update SIV Form'}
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
                  <Controls.Input
                    disabled
                    variant="outlined"
                    label="SIV Requested By"
                    value={selectedSIV.requestedBy}
                  ></Controls.Input>
                  <Controls.Input
                    disabled
                    variant="outlined"
                    label="SIV Req Date"
                    value={selectedSIV.date}
                  ></Controls.Input>
                  <Controls.Input
                    disabled
                    variant="outlined"
                    label="Store Keeper"
                    value={selectedSIV.storeKeeper}
                  ></Controls.Input>
                  <Controls.Input
                    disabled
                    variant="outlined"
                    label="SIV Prepared By"
                    value={selectedSIV.preparedBy}
                  ></Controls.Input>
                  <Controls.Input
                    disabled
                    variant="outlined"
                    label="SIV Received By"
                    value={selectedSIV.receivedBy}
                  ></Controls.Input>

                  <Controls.Input
                    variant="outlined"
                    label="SIV Req Authorized By"
                    {...formik.getFieldProps('authorizedBy')}
                    error={
                      formik.touched.authorizedBy && formik.errors.authorizedBy
                        ? formik.errors.authorizedBy
                        : ''
                    }
                  ></Controls.Input>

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
                </Row>
              </Grid>
            </Grid>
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
              </>
            </Grid>
          </Form>
        </Grid>
      </Card>
      <Grid item xs={12} className="dcholder">
        <Card title="SIV Requisition Item Lists">
          <div>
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
      <Notification notify={notify} setNotify={setNotify} />
    </div>
  )
}

const mapStateToProps = (state: any) => ({
  storeissueconsignerstate:
    state.STOREISSUEVOC_REDUCER.storeissueconsignerstate,
  storeissuevocitemstate: state.STOREISSUEVOC_REDUCER.storeissuevocitemstate,
})

const mapActionsToProps = {
  updateSIV: actionCreators.update,
  fetchStoreIssueVocItems: actionCreators.fetchStoreIssueVocItemsForConsinor,
}

export default connect(mapStateToProps, mapActionsToProps)(EditSIV as any)
