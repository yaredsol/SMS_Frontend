import React, { useState, useEffect } from 'react'
import { Grid, Button, FormControl, MenuItem } from '@mui/material'
import { Form } from '../../../uicontrols/commonFormControls/Form'
import { makeStyles } from 'tss-react/mui'
import { connect } from 'react-redux'
import Controls from '../../../uicontrols/commonFormControls/Controls'
import { Card, Col, Row, Table, Upload } from 'antd'
import { CloseCircleOutlined, UploadOutlined } from '@ant-design/icons'
import { useFormik } from 'formik'
import * as Yup from 'yup'
import Notification from '../../../uicontrols/Notification'
import * as actionCreators from '../../../state/actionCreators/deliveryOrderAction'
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
import { Button as ButtonAnt } from 'antd'
import { appUrl } from '../../../AppURI'
const EditDO = ({ ...props }) => {
  const [viewMode, setViewMode] = useState('new')
  const [selectedDO, setselectedDO] = useState<any>(props.selectedDO)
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
  const [validFileFormat, setValidFileFormat] = useState(false)
  const [fileRequired, setFileRequired] = useState(false)
  const [fileList, setFileList] = useState<any[]>([])

  useEffect(() => {
    setViewMode(props.viewMode)
    setselectedDO(props.selectedDO)
    if (props.viewMode === 'new') {
      formik.resetForm({
        values: initialFieldValues,
      })
    }
  }, [props.viewMode, props.selectedDO])
  const onFetchAllSuccess = () => {
    setIsLoading(false)
  }

  const onFetchAllError = () => {
    setIsLoading(false)
  }

  useEffect(() => {
    setIsLoading(true)
    props.fetchAllDeliveryItems(
      onFetchAllSuccess,
      onFetchAllError,
      selectedDO.id
    )
  }, [])

  const [notify, setNotify] = useState({
    isOpen: false,
    message: '',
    type: '',
  })

  const beforeUpload = (file: any): boolean => {
    setFileList([])
    if (
      file.type ==
        'application/vnd.openxmlformats-officedocument.wordprocessingml.document' ||
      file.type == 'application/msword' ||
      file.type == 'application/pdf' ||
      file.type === 'image/jpeg' ||
      file.type === 'image/png' ||
      file.type === 'image/svg+xml'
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
  const onValid = () => {
    if (fileList.length > 0) {
      setFileRequired(false)
    } else {
      setFileRequired(true)
    }
  }
  const dataSource: any[] = props.deliveryorderitemstate
  const columnsList: any = [
    {
      title: 'Item Description',
      key: 'deliveryOrderItemName',
      dataIndex: 'deliveryOrderItemName',
      sortDirections: ['descend', 'ascend'],
      sorter: (a: any, b: any) =>
        a.deliveryOrderItemName.localeCompare(b.deliveryOrderItemName),
    },
    {
      title: 'Quantity',
      dataIndex: 'deliveryOrderQuantity',
      key: 'deliveryOrderQuantity',
    },
    {
      title: 'Unit',
      dataIndex: 'deliveryOrderUnit',
      key: 'deliveryOrderUnit',
    },
  ]
  const onUpdateSuccess = () => {
    setNotify({
      isOpen: true,
      message: 'Success Alert:- Delivery Order is Updated successfully !',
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
      message: 'Success Alert:- Delivery Order is Created Successfully !',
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
  const validationSchema = Yup.object().shape({})

  const formik = useFormik({
    initialValues: selectedDO,
    onSubmit: (values) => {
      setIsUpdating(true)
      if (fileList.length === 0) {
        // Set error states if any file is missing or required
        if (fileList.length === 0) {
          setFileRequired(true) // Main file required
        } else {
          setFileRequired(false)
        }
      } else {
        setFileRequired(false)
        const formData = new FormData()
        fileList.forEach((file: any) => {
          formData.append('deliverFileAttachement', file)
        })
        formData.append('to', values.to)
        formData.append('preparedBy', values.preparedBy)
        formData.append('date', values.date)
        formData.append('storeKeeper', values.storeKeeper)
        formData.append('receivedBy', values.receivedBy)
        formData.append('status', values.status)

        props.updateDO(selectedDO.id, formData, onUpdateSuccess, onUpdateError)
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
        title={'Update Delivery Order Form'}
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
                    label="Delivery Order Req Date"
                    value={selectedDO.date}
                  ></Controls.Input>
                  <Controls.Input
                    disabled
                    variant="outlined"
                    label="Store Keeper"
                    value={selectedDO.storeKeeper}
                  ></Controls.Input>
                  <Controls.Input
                    disabled
                    variant="outlined"
                    label="Delivery Order Prepared By"
                    value={selectedDO.preparedBy}
                  ></Controls.Input>
                  <Controls.Input
                    disabled
                    variant="outlined"
                    label="Delivery Order Received By"
                    value={selectedDO.receivedBy}
                  ></Controls.Input>
                  {/* 
                                    <Controls.Input
                                        variant="outlined"
                                        label="Delivery Order Req Authorized By"
                                        {...formik.getFieldProps("authorizedBy")}
                                        error={
                                            formik.touched.authorizedBy && formik.errors.authorizedBy
                                                ? formik.errors.authorizedBy
                                                : ""
                                        }
                                    ></Controls.Input> */}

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
            <Grid>
              {' '}
              <Upload
                defaultFileList={[...fileList]}
                beforeUpload={beforeUpload}
                className="upload-list-inline"
                maxCount={1}
              >
                <ButtonAnt icon={<UploadOutlined translate={undefined} />}>
                  Delivery Order File
                </ButtonAnt>
                <br />
                {fileRequired ? (
                  <span className="text-danger">
                    Delivery Order is Required
                  </span>
                ) : null}

                {validFileFormat ? (
                  <span className="text-danger">
                    Invalid file format, Please upload a valid document in PDF,
                    DOC, DOCX format only!
                  </span>
                ) : null}
              </Upload>
            </Grid>
            <Grid item xs={6} className="buttonholderform">
              <>
                <Button
                  variant="contained"
                  color="primary"
                  type="submit"
                  className={classes.smMargin}
                  onClick={onValid}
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
        <Card title="Delivery Order Item Lists">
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
  deliveryorderstate: state.DELIVERYORDER_REDUCER.deliveryorderstate,
  deliveryorderitemstate: state.DELIVERYORDER_REDUCER.deliveryorderitemstate,
})

const mapActionsToProps = {
  updateDO: actionCreators.update,
  fetchAllDeliveryItems: actionCreators.fetchAllDeliveryItems,
}

export default connect(mapStateToProps, mapActionsToProps)(EditDO as any)
