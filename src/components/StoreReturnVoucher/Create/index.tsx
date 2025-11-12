import React, { useState, useEffect } from 'react'
import {
  Grid,
  Button,
  Autocomplete,
  TextField,
  IconButton,
} from '@mui/material'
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
import * as actionSRN from '../../../state/actionCreators/storeReturnVoucherAction'
import * as actionUser from '../../../state/actionCreators/roleManagementActions'
import { CollectionQuery } from '../../../shared/collection-query/collection.model'
import dayjs from 'dayjs'
import { appUrl } from '../../../AppURI'
import { userService } from '../../../auth/user-services'
import axios from 'axios'
import AutocompleteComponent from '../../../uicontrols/commonFormControls/AutoComplete'
import RemoveIcon from '@material-ui/icons/Remove'
import AddIcon from '@material-ui/icons/Add'

interface CONTROL_STATE {
  // deliveredById: any
  storeReturnVoucherLists: any
  storeIssueVoucherId: any
  isClientRequest: boolean
}

const initialFieldValues: CONTROL_STATE = {
  // deliveredById: '',
  storeReturnVoucherLists: '',
  isClientRequest: true,
  storeIssueVoucherId: '',
}
interface SEARCH_STATE {
  storeIssueVoucherId: any
}
const searchandFilterValues: SEARCH_STATE = {
  storeIssueVoucherId: '',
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

const CreateStoreReturn = ({ ...props }) => {
  const [viewMode, setViewMode] = useState('edit')
  const [viewModeList, setViewModeList] = useState('list')
  const [advancedMode, setAdvancedMode] = useState('list')

  const [selectedStoreReturn, setselectedStoreReturn] = useState<any>(
    props.selectedStoreReturn
  )
  const [selectedStoreReturnList, setselectedStoreReturnList] = useState()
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
  const [resetKey, setResetKey] = React.useState(0)
  const userOptions = Array.isArray(props.userState)
    ? props.userState.map((item: any) => ({
        id: item.id,
        name: item.fullName,
      }))
    : [] // Empty array in case userState is not an array

  const getSelectedUser = (value: string) =>
    userOptions.find((option: { name: string }) => option.name === value)

  useEffect(() => {
    setViewMode(props.viewMode)
    setselectedStoreReturn(props.selectedStoreReturn)
    if (props.viewMode === 'new') {
      formik.resetForm({
        values: initialFieldValues,
      })
    }
  }, [props.viewMode, props.selectedStoreReturn])

  useEffect(() => {
    props.fetchAllUser()
  }, [])
  const onFetchAllSuccess = () => {
    setIsLoading(false)
  }

  const onFetchAllError = () => {
    setIsLoading(false)
  }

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
  const onCreateSuccess = () => {
    setNotify({
      isOpen: true,
      message: 'Success Alert:- Store Return Voucher is Created Successfully !',
      type: 'primary',
    })
    setTimeout(() => {
      setIsLoading(false)
      props.closeedit()
      setIsSubmitting(false)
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
  const [inputFields, setInputFields] = useState([
    {
      storeIssueVoucherListId: '',
      quantity: '',
      remark: '',
    },
  ])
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
    const field: 'storeIssueVoucherListId' | 'quantity' | 'remark' = name
    const value = event.target.value

    if (name == 'quantity') {
      if (value === '' || numberRegExp.test(value)) {
        values[index][field] = value
        setInputFields(values)
      } else {
        onValidInputError()
      }
    } else {
      values[index][field] = event.target.value
      setInputFields(values)
    }
  }
  const onHandleAddInput = (index: any) => {
    if (
      inputFields[index].storeIssueVoucherListId == '' ||
      inputFields[index].quantity == '' ||
      inputFields[index].remark == ''
    ) {
      onValidListError()
    } else {
      setInputFields([
        ...inputFields,
        {
          storeIssueVoucherListId: '',
          quantity: '',
          remark: '',
        },
      ])
    }
  }
  const onHandleRemoveInput = (index: number) => {
    const fields = [...inputFields]
    fields.splice(index, 1)
    setInputFields(fields)
  }
  const dataSource: any[] = props.storeissuevocitemstate

  const validationSchemaForFilter = Yup.object().shape({
    storeIssueVoucherId: Yup.string().required(
      'store issue voucher is required !'
    ),
  })
  const formikfilter = useFormik({
    initialValues: searchandFilterValues,
    onSubmit: (values) => {
      const fiterValues: any = `/get-filter?storeIssueVoucherId=${values.storeIssueVoucherId}`
      props.fetchFiter(fiterValues, onFetchAllSuccess, onFetchAllError)
      setAdvancedMode('new')
    },
    validationSchema: validationSchemaForFilter,
  })

  const validationSchema = Yup.object().shape({
    // deliveredById: Yup.string().required('Delivered By  is required !'),
  })

  const formik = useFormik({
    initialValues: selectedStoreReturn,
    onSubmit: (values) => {
      setIsSubmitting(true)
      values.isClientRequest = true
      values.storeIssueVoucherId = formikfilter.values.storeIssueVoucherId
      values.storeReturnVoucherLists = inputFields
      props.createStoreReturn(values, onCreateSuccess, onCreateError)
    },
    validationSchema: validationSchema,
  })
  const [selectedRowKeys, setSelectedRowKeys] = useState<any[]>([])
  const onSelectChange = (newSelectedRowKeys: any[], selectedRows: any[]) => {
    setSelectedRowKeys(newSelectedRowKeys)
  }
  const rowSelection = {
    selectedRowKeys,
    onChange: onSelectChange,
    selections: [Table.SELECTION_ALL, Table.SELECTION_NONE],
  }
  const onReset = () => {
    formik.resetForm({
      values: initialFieldValues,
    })
    setResetKey((prevKey) => prevKey + 1) // Update key to force re-render
  }
  // Modify the reset function to update the key
  const onResetFilter = () => {
    formikfilter.resetForm({
      values: searchandFilterValues,
    })
    setResetKey((prevKey) => prevKey + 1) // Update key to force re-render
    setAdvancedMode('list')
    // props.fetchFiter('', onFetchAllSuccess, onFetchAllError);
  }

  // Get Approve SIV
  const [approveSIVOptions, setApproveSIVOptions] = useState([])
  useEffect(() => {
    const getApprovedSIVOption = (
      url: string = appUrl + 'StoreIssueVouchers'
    ) => {
      axios
        .create({
          headers: {
            Authorization: `Bearer ${userService.token}`,
          },
        })
        .get(url + `/get-approve-store-issue-voucher-form-paged`)
        .then((rowdata) => setApproveSIVOptions(rowdata.data))
        .catch((err) => console.log(err))
      return
    }
    getApprovedSIVOption()
  }, [])

  const storeIssueVochureOptions = approveSIVOptions.map((item: any) => ({
    id: item.id,
    name: item.clientName,
  }))

  const getSelectedStoreIssueVochure = (value: string) =>
    storeIssueVochureOptions.find(
      (option: { name: string }) => option.name === value
    )
  return (
    <div className="insidefrontcontainer">
      <Card
        title={'Send Store Return Voucher'}
        extra={
          <a onClick={props.closeedit}>
            <CloseCircleOutlined translate={undefined} />
          </a>
        }
      >
        {viewModeList === 'list' && (
          <Grid item xs={12} className="dcholder">
            <Card title="Select the below item lists to add store return voucher">
              <div>
                <Grid alignItems="left">
                  <Form
                    autoComplete="off"
                    noValidate
                    onSubmit={formikfilter.handleSubmit}
                  >
                    <Row
                      gutter={[16, 16]}
                      style={{ display: 'flex', flexWrap: 'wrap' }}
                    >
                      <AutocompleteComponent
                        style={{
                          flexGrow: 1, // Ensures the component grows within the flex container
                          width: '100%', // Spans full width for responsiveness
                          maxWidth: '500px', // Optional: Set a maximum width for large screens
                        }}
                        key={resetKey}
                        name="storeIssueVoucherId"
                        label="Store Issue Voucher"
                        value={formikfilter.values}
                        onChange={(value: string) => {
                          const selectedOption =
                            getSelectedStoreIssueVochure(value)
                          formikfilter.setFieldValue(
                            'storeIssueVoucherId',
                            selectedOption?.id || ''
                          )
                        }}
                        error={
                          formik.touched.storeIssueVoucherId &&
                          formik.errors.storeIssueVoucherId
                            ? formik.errors.storeIssueVoucherId
                            : null
                        }
                        options={storeIssueVochureOptions}
                      />
                    </Row>

                    <Grid item xs={12} className="buttonholderform">
                      <Button
                        color="primary"
                        variant="contained"
                        type="submit"
                        className={classes.smMargin}
                      >
                        Filter
                      </Button>
                      <Button
                        variant="contained"
                        color="error"
                        className={classes.smMargin}
                        onClick={() => onResetFilter()}
                      >
                        Reset
                      </Button>
                    </Grid>
                  </Form>
                </Grid>
              </div>
            </Card>
          </Grid>
        )}
        {advancedMode === 'new' && (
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
                      style={{ flex: 10 }} // Adjust this value to allocate more space
                      options={dataSource} // Array of item options
                      getOptionLabel={(option) => option.itemName || ''} // Specify what property to display
                      renderInput={(params) => (
                        <TextField
                          {...params}
                          label="Item Description"
                          variant="outlined"
                          name="storeIssueVoucherListId"
                        />
                      )}
                      value={
                        dataSource.find(
                          (item: any) =>
                            item.id === inputField.storeIssueVoucherListId
                        ) || null
                      } // Set selected value
                      onChange={(event, newValue) => {
                        onHandleChangeInput(
                          index,
                          {
                            target: {
                              name: 'storeIssueVoucherListId',
                              value: newValue?.id || '',
                            },
                          },
                          'storeIssueVoucherListId'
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
                      marginLeft: '10px',
                    }}
                  >
                    <TextField
                      name="quantity"
                      label="Quantity"
                      variant="outlined"
                      required
                      value={inputField.quantity}
                      style={{ flex: 100 }}
                      onChange={(event) =>
                        onHandleChangeInput(index, event, 'quantity')
                      }
                    />

                    <TextField
                      name="remark"
                      label="Remark"
                      variant="outlined"
                      required
                      value={inputField.remark}
                      style={{ flex: 100 }}
                      onChange={(event) =>
                        onHandleChangeInput(index, event, 'remark')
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
        )}
        <Grid alignItems="left">
          <Form
            autoComplete="off"
            noValidate
            className={cx(classes.root, className)}
            onSubmit={formik.handleSubmit}
          >
            <Grid container>
              <Grid item xs={12}>
                {/* <Row gutter={[16, 16]}>
                  <Col xs={24} sm={12} md={12} lg={8}>
                    <Controls.AutocompleteComponent
                      key={resetKey}
                      name="deliveredById"
                      label="Delivered By"
                      value={formik.values}
                      onChange={(value: string) => {
                        const selectedOption = getSelectedUser(value)
                        formik.setFieldValue(
                          'deliveredById',
                          selectedOption?.id || ''
                        )
                      }}
                      error={
                        formik.touched.deliveredById &&
                        formik.errors.deliveredById
                          ? formik.errors.deliveredById
                          : null
                      }
                      options={userOptions}
                      required
                    />
                  </Col>
                </Row> */}
                <Grid item xs={6} className="buttonholderform">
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
                </Grid>
              </Grid>
            </Grid>
          </Form>
        </Grid>
      </Card>

      <Notification notify={notify} setNotify={setNotify} />

      <Controls.ConfirmationDialog
        confirmDialog={confirmDialog}
        setConfirmDialog={setConfirmDialog}
      />
    </div>
  )
}

const mapStateToProps = (state: any) => ({
  storereturnvoucherstate:
    state.STORE_RETURN_VOUCHER_REDUCER.storereturnvoucherstate,
  storeissuevocitemstate: state.STOREISSUEVOC_REDUCER.storeissuevocitemstate,
  userState: state.ROLE_MANAGEMENT_REDUCER.userState,
  total: state.STOREISSUEVOC_REDUCER.total,
})

const mapActionsToProps = {
  createStoreReturn: actionSRN.create,
  fetchStoreIssueVocItems: actionCreators.fetchStoreIssueVocItems,

  fetchFiter: actionCreators.fetchFiter,
  fetchAllUser: actionUser.GetAll,
}

export default connect(
  mapStateToProps,
  mapActionsToProps
)(CreateStoreReturn as any)
