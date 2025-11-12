import React, { useState, useEffect } from 'react'
import {
  Grid,
  Button,
  TextField,
  IconButton,
  MenuItem,
  Autocomplete,
  FormControl,
} from '@mui/material'
import { Form } from '../../../uicontrols/commonFormControls/Form'
import { makeStyles } from 'tss-react/mui'
import { connect } from 'react-redux'
import Controls from '../../../uicontrols/commonFormControls/Controls'
import { Card, Col, Dropdown, Menu, Row, Upload } from 'antd'
import {
  CloseCircleOutlined,
  DownOutlined,
  UploadOutlined,
} from '@ant-design/icons'
import { useFormik } from 'formik'
import * as Yup from 'yup'
import Notification from '../../../uicontrols/Notification'
import * as actionCreators from '../../../state/actionCreators/grnAction'
import * as actionSupplier from '../../../state/actionCreators/supplierAction'
import * as actionfetchPurchaseRequisition from '../../../state/actionCreators/purchaseReqAction'
import * as actionUser from '../../../state/actionCreators/roleManagementActions'
import RemoveIcon from '@material-ui/icons/Remove'
import AddIcon from '@material-ui/icons/Add'
import * as actionWarehouse from '../../../state/actionCreators/warehouseAction'
import { appUrl } from '../../../AppURI'
import axios from 'axios'
import { userService } from '../../../auth/user-services'
import { Button as ButtonAnt } from 'antd'
import { CSVLink } from 'react-csv'

interface CONTROL_STATE {
  receivedName: string
  receivedFromId: string
  purchaseRequisitionName: string
  purchaseRequisitionId: any
  warehouseId: any
  goodsReceivingLists: any
  warehouseName: string
  from: string
}

const initialFieldValues: CONTROL_STATE = {
  receivedFromId: '',
  purchaseRequisitionId: '',
  purchaseRequisitionName: '',
  receivedName: '',
  warehouseId: '',
  goodsReceivingLists: '',
  warehouseName: '',
  from: '',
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

const CreateGRN = ({ ...props }) => {
  const [viewMode, setViewMode] = useState('new')
  const [selectedGRN, setselectedGRN] = useState<any>(props.selectedGRN)
  const { classes, cx } = useStyles({})
  const { className } = props
  const [isLoading, setIsLoading] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [resetKey, setResetKey] = React.useState(0)
  const [fileRequired, setFileRequired] = useState(false)
  const [validFileFormat, setValidFileFormat] = useState(false)
  const [fileList, setFileList] = useState<any[]>([])

  // *********** Code Started For:- select user and supplier.***********

  const supplierOptions = props.suppliernamestate.map((item: any) => ({
    id: item.id,
    name: item.name,
  }))

  const getSelectedSupplier = (value: string) =>
    supplierOptions.find((option: { name: string }) => option.name === value)

  const purchasereqOptions = props.purchasereqnamestate.map((item: any) => ({
    id: item.id,
    name: item.name,
  }))

  const getSelectedPurchasereq = (value: string) =>
    purchasereqOptions.find((option: { name: string }) => option.name === value)

  // *********** Code End For:- select user and supplier.***********

  const onValidListError = () => {
    setNotify({
      isOpen: true,
      message: 'Please insert all fields to add another !',
      type: 'error',
    })
    setTimeout(() => {
      setIsSubmitting(false)
    }, 2000)
  }

  // Error callback for missing status field
  const fromError = () => {
    // Show error notification if status is not provided
    setNotify({
      isOpen: true,
      message: 'Failure Alert:-Please select supplier or purchase order !',
      type: 'error',
    })

    // Reset updating state
    setIsSubmitting(false)
  }

  const beforeUpload = (file: any): boolean => {
    setFileList([])
    if (
      file.type ==
        'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' ||
      'text/csv' ||
      file.type == 'application/vnd.ms-excel'
    ) {
      setValidFileFormat(false)
      setFileRequired(false)
      setFileList((prev) => {
        return [...prev, file]
      })
      return false
    } else {
      setValidFileFormat(true)
      return true
    }
  }

  const validationSchema = Yup.object().shape({
    from: Yup.string().required('From is required !'),
    warehouseId: Yup.string().required('wareHouse is required !'),
  })

  const formik = useFormik({
    initialValues: initialFieldValues,
    onSubmit: (values) => {
      setIsSubmitting(true)
      let isAllGRNListValid = true

      for (let index = 0; index < inputFields.length; index++) {
        if (
          inputFields[index].itemId == '' ||
          (inputFields[index].quantity == '' &&
            formik.values.purchaseRequisitionId == null) ||
          inputFields[index].unitPrice == ''
        ) {
          isAllGRNListValid = false
        }
      }
      if (isAllGRNListValid == false) {
        onValidGRNListError()
      }
      if (values.purchaseRequisitionId == '' && values.receivedFromId == '') {
        fromError()
      } else {
        const formData = new FormData()
        if (values.purchaseRequisitionId != '') {
          values.goodsReceivingLists = inputFields
          for (let i = 0; i < values.goodsReceivingLists.length; i++) {
            formData.append(
              `goodsReceivingLists[${i}].itemId`,
              values.goodsReceivingLists[i].itemId
            )
            formData.append(
              `goodsReceivingLists[${i}].quantity`,
              values.goodsReceivingLists[i].quantity
            )
            formData.append(
              `goodsReceivingLists[${i}].unitPrice`,
              values.goodsReceivingLists[i].unitPrice
            )
          }
        } else {
          if (!fileList.length) {
            alert('Please upload an Excel file.')
            setIsSubmitting(false)
            return
          }
          fileList.forEach((file: File) => {
            formData.append('file', file)
          })
        }

        formData.append('receivedFromId', values.receivedFromId)
        formData.append('purchaseRequisitionId', values.purchaseRequisitionId)
        formData.append('receivedName', values.receivedName)
        formData.append('warehouseId', values.warehouseId)
        props.createGRN(formData, onCreateSuccess, onCreateError)
      }
    },
    validationSchema: validationSchema,
  })
  // Get Items
  const [ItemOptions, setItemOptions] = useState([])
  useEffect(() => {
    const getItemOption = (url: string = appUrl + 'Items') => {
      axios
        .create({
          headers: {
            Authorization: `Bearer ${userService.token}`,
          },
        })
        .get(
          url +
            `/get-name-by-warehouseid-and-purchase-requestid?warehouseid=${formik.values.warehouseId}&purchaseRequestId=${formik.values.purchaseRequisitionId != undefined ? formik.values.purchaseRequisitionId : ''}`
        )
        .then((rowdata) => setItemOptions(rowdata.data))
        .catch((err) => console.log(err))
      return
    }
    getItemOption()
  }, [formik.values.warehouseId])

  const itemOptions = ItemOptions.map((item: any) => ({
    id: item.id,
    name: item.name,
  }))
  const warehouseOptions = props.warehousenamestate.map((item: any) => ({
    id: item.id,
    name: item.name,
  }))

  const getSelectedWarehouse = (value: string) =>
    warehouseOptions.find((option: { name: string }) => option.name === value)

  const getSelectedItem = (value: string) =>
    itemOptions.find((option: { name: string }) => option.name === value)

  const [inputFields, setInputFields] = useState([
    {
      itemId: '',
      quantity: '',
      unitPrice: '',
    },
  ])

  const onValidInputError = () => {
    setNotify({
      isOpen: true,
      message: 'Please use numbers only !',
      type: 'error',
    })
    setTimeout(() => {
      setIsLoading(false)
    }, 2000)
  }

  const numberRegExp = /^\d+(\.\d{0,2})?$/

  const onHandleChangeInput = (index: number, event: any, name?: any) => {
    let values = [...inputFields]
    const field: 'itemId' | 'quantity' | 'unitPrice' = name
    const value = event.target.value
    if (name == 'quantity') {
      if (value === '' || numberRegExp.test(value)) {
        values[index][field] = value
        setInputFields(values)
      } else {
        onValidInputError()
      }
    } else if (name == 'unitPrice') {
      if (value === '' || numberRegExp.test(value)) {
        values[index][field] = value
        setInputFields(values)
      } else {
        onValidInputError()
      }
    } else {
      values[index][field] = value
      setInputFields(values)
    }
  }

  const onHandleAddInput = (index: any) => {
    if (
      inputFields[index].itemId == '' ||
      (inputFields[index].quantity == '' &&
        formik.values.purchaseRequisitionId == null) ||
      inputFields[index].unitPrice == ''
    ) {
      onValidListError()
    } else {
      setInputFields([
        ...inputFields,
        {
          itemId: '',
          quantity: '',
          unitPrice: '',
        },
      ])
    }
  }

  const onHandleRemoveInput = (index: number) => {
    const fields = [...inputFields]
    fields.splice(index, 1)
    setInputFields(fields)
  }
  const onValidGRNListError = () => {
    setNotify({
      isOpen: true,
      message:
        'Failure Alert:- You have to insert GRN List to Good Receiving Note !',
      type: 'error',
    })
    setTimeout(() => {
      setIsSubmitting(false)
    }, 2000)
  }

  useEffect(() => {
    props.fetchSupplier()
  }, [])

  useEffect(() => {
    props.fetchPurchaseRequisition()
  }, [])
  useEffect(() => {
    props.fetchAllWarehouse()
  }, [])
  useEffect(() => {
    setViewMode(props.viewMode)
    setselectedGRN(props.selectedGRN)
    if (props.viewMode === 'new') {
      formik.resetForm({
        values: initialFieldValues,
      })
    }
  }, [props.viewMode, props.selectedGRN])

  const [notify, setNotify] = useState({
    isOpen: false,
    message: '',
    type: '',
  })

  const onCreateSuccess = () => {
    setNotify({
      isOpen: true,
      message: 'Success Alert:- Good Receive Note is Created Successfully !',
      type: 'primary',
    })
    setTimeout(() => {
      setIsSubmitting(false)
      props.closeedit()
    }, 2000)
  }

  const onCreateError = (action: any) => {
    setNotify({
      isOpen: true,
      message: action,
      type: 'error',
    })
    setIsSubmitting(false)
  }

  const onReset = () => {
    formik.resetForm({
      values: initialFieldValues,
    })
    setResetKey((prevKey) => prevKey + 1)
    setInputFields([
      {
        itemId: '',
        unitPrice: '',
        quantity: '',
      },
    ])
  }
  const Execlheaders = [
    {
      label: 'Item Description',
      key: 'name',
    },
    {
      label: 'Quantity',
      key: 'quantity',
    },
    {
      label: 'Unit Price',
      key: 'unitPrice',
    },
  ]

  const execl = itemOptions

  const menu = (
    <Menu
      items={[
        {
          key: '1',
          label: (
            <CSVLink
              filename="Good Receive Note"
              title="List of Good Receive Note"
              data={execl}
              headers={Execlheaders}
            >
              Excel
            </CSVLink>
          ),
        },
      ]}
    />
  )

  return (
    <div className="insidefrontcontainer">
      <Card
        title={'Create Good Receive Note'}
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
                  <FormControl
                    style={{ width: 200, marginTop: 5, marginLeft: 13 }}
                    variant="outlined"
                    className="selectbox"
                  >
                    <Controls.Input
                      id="from"
                      label="From"
                      select
                      {...formik.getFieldProps('from')}
                      error={
                        formik.touched.from && formik.errors.from
                          ? formik.errors.from
                          : ''
                      }
                    >
                      <MenuItem value="Supplier">Supplier</MenuItem>
                      <MenuItem value="PurchaseRequisition">
                        Purchase Requisition
                      </MenuItem>
                    </Controls.Input>
                  </FormControl>
                  <Col xs={24} sm={12} md={12} lg={8}>
                    {formik.values.from == 'Supplier' && (
                      <Controls.AutocompleteComponent
                        key={resetKey}
                        name="receivedFromId"
                        label="Supplied From"
                        required
                        value={formik.values.receivedName || null}
                        onChange={(value: string) => {
                          const selectedOption = getSelectedSupplier(value)
                          formik.setFieldValue(
                            'receivedFromId',
                            selectedOption?.id || ''
                          )
                        }}
                        error={
                          formik.touched.receivedFromId &&
                          formik.errors.receivedFromId
                            ? formik.errors.receivedFromId
                            : null
                        }
                        options={supplierOptions}
                      />
                    )}
                    {formik.values.from == 'PurchaseRequisition' && (
                      <Controls.AutocompleteComponent
                        key={resetKey}
                        name="purchaseRequisitionId"
                        label="Purchase Requisition"
                        required
                        value={formik.values.purchaseRequisitionName || null}
                        onChange={(value: string) => {
                          const selectedOption = getSelectedPurchasereq(value)
                          formik.setFieldValue(
                            'purchaseRequisitionId',
                            selectedOption?.id || ''
                          )
                        }}
                        error={
                          formik.touched.purchaseRequisitionId &&
                          formik.errors.purchaseRequisitionId
                            ? formik.errors.purchaseRequisitionId
                            : null
                        }
                        options={purchasereqOptions}
                      />
                    )}
                  </Col>
                </Row>
                <Row gutter={[16, 16]}>
                  <Col xs={24} sm={12} md={12} lg={8}>
                    <Controls.AutocompleteComponent
                      key={resetKey}
                      name="warehouseId"
                      label="Warehouse"
                      value={formik.values.warehouseName || null}
                      onChange={(value: string) => {
                        const selectedOption = getSelectedWarehouse(value)
                        formik.setFieldValue(
                          'warehouseId',
                          selectedOption?.id || ''
                        )
                        formik.setFieldValue(
                          'warehouseName',
                          selectedOption?.name || ''
                        )
                      }}
                      error={
                        formik.touched.warehouseId && formik.errors.warehouseId
                          ? formik.errors.warehouseId
                          : null
                      }
                      options={warehouseOptions}
                    />
                  </Col>
                </Row>
              </Grid>
              {formik.values.receivedFromId != '' &&
                formik.values.warehouseId != '' && (
                  <>
                    <Grid item xs={12}>
                      <Card title="Please use this Excel Format to import Item List">
                        <Dropdown
                          overlay={menu}
                          placement="bottom"
                          arrow={{ pointAtCenter: true }}
                        >
                          <Button
                            size="small"
                            color="primary"
                            variant="contained"
                          >
                            <div className="font-medium">
                              Export Item Excel Format
                            </div>
                            <DownOutlined
                              translate={undefined}
                              style={{ marginLeft: '2px' }}
                            />
                          </Button>
                        </Dropdown>
                      </Card>
                    </Grid>
                    <div>
                      <Upload
                        defaultFileList={[...fileList]}
                        beforeUpload={beforeUpload}
                        className="upload-list-inline"
                        maxCount={1}
                      >
                        <ButtonAnt
                          icon={<UploadOutlined translate={undefined} />}
                        >
                          Import GRN Item List Attachment
                        </ButtonAnt>
                        <br />
                        {fileRequired ? (
                          <span className="text-danger">
                            Import GRN Item List Attachment is Required
                          </span>
                        ) : null}
                        {validFileFormat ? (
                          <span className="text-danger">
                            {' '}
                            Invalid file format, Only xls and xlsx files are
                            allowed!
                          </span>
                        ) : null}
                      </Upload>
                    </div>
                  </>
                )}
              {formik.values.purchaseRequisitionId != '' && (
                <Grid item xs={12}>
                  <Card title={'Add List of Items'}>
                    {inputFields.map((inputField, index) => {
                      return (
                        <>
                          <div
                            style={{
                              display: 'flex',
                              gap: '10px',
                              alignItems: 'center',
                            }}
                          >
                            <Autocomplete
                              style={{ flex: 10 }}
                              options={itemOptions}
                              getOptionLabel={(option) => option.name || ''}
                              renderInput={(params) => (
                                <TextField
                                  {...params}
                                  label="Item Description"
                                  variant="outlined"
                                  name="itemId"
                                />
                              )}
                              value={
                                itemOptions.find(
                                  (item: any) => item.id === inputField.itemId
                                ) || null
                              } // Set selected value
                              onChange={(event, newValue) => {
                                onHandleChangeInput(
                                  index,
                                  {
                                    target: {
                                      name: 'itemId',
                                      value: newValue?.id || '',
                                    },
                                  },
                                  'itemId'
                                )
                              }}
                              isOptionEqualToValue={(option, value) =>
                                option.id === value.id
                              } // Ensures matching options
                            />
                          </div>
                          <div
                            style={{
                              display: 'flex',
                              gap: '10px',
                              alignItems: 'center',
                            }}
                          >
                            <TextField
                              name="unitPrice"
                              label="Unit Price"
                              variant="outlined"
                              required
                              value={inputField.unitPrice}
                              style={{ flex: 1 }}
                              onChange={(event) =>
                                onHandleChangeInput(index, event, 'unitPrice')
                              }
                            />
                            <IconButton
                              disabled={inputFields.length < 2}
                              onClick={() => onHandleRemoveInput(index)}
                            >
                              <RemoveIcon />
                            </IconButton>
                            <IconButton
                              disabled={inputFields.length > 11}
                              onClick={() => onHandleAddInput(index)}
                            >
                              <AddIcon />
                            </IconButton>
                          </div>
                        </>
                      )
                    })}
                  </Card>
                </Grid>
              )}
            </Grid>

            <Grid item xs={6} className="buttonholderform">
              {viewMode === 'new' && (
                <>
                  <Button
                    variant="contained"
                    color="primary"
                    type="submit"
                    className={classes.smMargin}
                    disabled={isSubmitting}
                  >
                    {isSubmitting ? 'Submitting...' : 'Submit'}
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
              )}
            </Grid>
          </Form>
        </Grid>
      </Card>
      <Notification notify={notify} setNotify={setNotify} />
    </div>
  )
}

const mapStateToProps = (state: any) => ({
  grnstate: state.GRN_REDUCER.grnstate,
  suppliernamestate: state.SUPPLIER_REDUCER.suppliernamestate,
  purchasereqnamestate: state.PURCHASEREQ_REDUCER.purchasereqnamestate,
  warehousenamestate: state.WAREHOUSE_REDUCER.warehousenamestate,
})

const mapActionsToProps = {
  createGRN: actionCreators.create,
  updateGRN: actionCreators.update,
  fetchSupplier: actionSupplier.fetchSupplier,
  fetchPurchaseRequisition: actionfetchPurchaseRequisition.fetchPurchaseReq,
  fetchAllWarehouse: actionWarehouse.fetchWarehouse,
}

export default connect(mapStateToProps, mapActionsToProps)(CreateGRN as any)
