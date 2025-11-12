import React, { useState, useEffect } from 'react'
import { Grid, Button } from '@mui/material'
import { Form } from '../../../uicontrols/commonFormControls/Form'
import { makeStyles } from 'tss-react/mui'
import { connect } from 'react-redux'
import Controls from '../../../uicontrols/commonFormControls/Controls'
import { Card, Col, Row } from 'antd'
import { CloseCircleOutlined } from '@ant-design/icons'
import { useFormik } from 'formik'
import * as Yup from 'yup'
import Notification from '../../../uicontrols/Notification'
import * as actionCreators from '../../../state/actionCreators/storeReturnVoucherAction'
import * as actionSIV from '../../../state/actionCreators/storeIssueVocAction'
import { appUrl } from '../../../AppURI'
import { userService } from '../../../auth/user-services'
import axios from 'axios'
import AutocompleteComponent from '../../../uicontrols/commonFormControls/AutoComplete'

interface CONTROL_STATE {
  storeIssueVoucherListId: any
  quantity: any
  remark: any
}

const initialFieldValues: CONTROL_STATE = {
  storeIssueVoucherListId: '',
  remark: '',
  quantity: '',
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

const AddItemsList = ({ ...props }) => {
  const [viewModeList, setViewModeList] = useState('new')
  const [selectedStoreReturnList, setselectedStoreReturnList] = useState<any>(
    props.selectedStoreReturnList
  )
  const [selectedStoreReturn, setselectedStoreReturn] = useState<any>(
    props.selectedStoreReturn
  )
  const [advancedMode, setAdvancedMode] = useState('list')
  const [resetKey, setResetKey] = React.useState(0)
  const { classes, cx } = useStyles({})
  const { className } = props
  const [isLoading, setIsLoading] = useState(false)

  const itemOptions = props.storeissuevocitemstate.map((item: any) => ({
    id: item.id,
    name: item.itemName,
  }))

  const getSelectedItem = (value: string) =>
    itemOptions.find((option: { name: string }) => option.name === value)

  useEffect(() => {
    setViewModeList(props.viewModeList)
    setselectedStoreReturnList(props.selectedStoreReturnList)
    if (props.viewModeList === 'new') {
      formik.resetForm({
        values: initialFieldValues,
      })
    }
  }, [props.viewModeList, props.selectedStoreReturnList])

  const [notify, setNotify] = useState({
    isOpen: false,
    message: '',
    type: '',
  })

  const onUpdateSuccess = () => {
    setNotify({
      isOpen: true,
      message:
        'Success Alert:- Store Return Voucher Item is Updated successfully !',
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
      message:
        'Success Alert:- Store Return Voucher Item is Created Successfully !',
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
    setTimeout(() => {
      setIsLoading(false)
    }, 2000)
  }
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
      selectedStoreReturn.storeIssueVoucherId
    )
  }, [])

  const storeIssueVochureItemOptions = props.storeissuevocitemstate.map(
    (item: any) => ({
      id: item.id,
      name: item.itemName,
    })
  )

  const getSelectedStoreIssueVochureItem = (value: string) =>
    storeIssueVochureItemOptions.find(
      (option: { name: string }) => option.name === value
    )

  const numberRegExp = /^\d+(\.\d{0,2})?$/
  const validationSchema = Yup.object().shape({
    storeIssueVoucherListId: Yup.string().required(
      'Item Description is required !'
    ),
    quantity: Yup.string()
      .required('Quantity is required !')
      .matches(numberRegExp, 'Please Insert The Correct Input '),
  })
  const formik = useFormik({
    initialValues: selectedStoreReturn,
    onSubmit: (values) => {
      values.storeReturnVoucherId = selectedStoreReturn.storeReturnVoucherId
      values.storeIssueVoucherId = selectedStoreReturn.storeIssueVoucherId

      if (props.viewModeList === 'new') {
        props.addItemsList(values, onCreateSuccess, onCreateError)
      } else {
        props.update(
          selectedStoreReturn.id,
          values,
          onUpdateSuccess,
          onUpdateError
        )
      }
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
        title={
          viewModeList == 'new'
            ? 'Create Store Return Voucher Item List'
            : 'Update Store Return Voucher Item List'
        }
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
            <Row
              gutter={[16, 16]}
              style={{ display: 'flex', flexWrap: 'wrap' }}
            >
              <AutocompleteComponent
                style={{
                  flexGrow: 1, // Ensures the component grows within the flex container
                  width: '100%', // Spans full width for responsiveness
                  maxWidth: '1000px', // Optional: Set a maximum width for large screens
                }}
                key={resetKey}
                name="storeIssueVoucherListId"
                label="Item Description"
                value={formik.values.itemName}
                onChange={(value: string) => {
                  const selectedOption = getSelectedStoreIssueVochureItem(value)
                  formik.setFieldValue(
                    'storeIssueVoucherListId',
                    selectedOption?.id
                  )
                }}
                error={
                  formik.touched.storeIssueVoucherListId &&
                  formik.errors.storeIssueVoucherListId
                    ? formik.errors.storeIssueVoucherListId
                    : null
                }
                options={storeIssueVochureItemOptions}
              />

              <Controls.Input
                variant="outlined"
                label="Quantity"
                {...formik.getFieldProps('quantity')}
                error={
                  formik.touched.quantity && formik.errors.quantity
                    ? formik.errors.quantity
                    : ''
                }
              ></Controls.Input>
              <Controls.Input
                variant="outlined"
                label="Remark"
                {...formik.getFieldProps('remark')}
                error={
                  formik.touched.remark && formik.errors.remark
                    ? formik.errors.remark
                    : ''
                }
              ></Controls.Input>
            </Row>

            <Grid item xs={6} className="buttonholderform">
              {viewModeList === 'new' && (
                <>
                  <Button
                    variant="contained"
                    color="primary"
                    type="submit"
                    className={classes.smMargin}
                  >
                    Submit
                  </Button>
                </>
              )}
              {viewModeList === 'edit' && (
                <>
                  <Button
                    variant="contained"
                    color="primary"
                    type="submit"
                    className={classes.smMargin}
                  >
                    Update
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
  storereturnvoucherliststate:
    state.STORE_RETURN_VOUCHER_REDUCER.storereturnvoucherliststate,
  storeissuevocitemstate: state.STOREISSUEVOC_REDUCER.storeissuevocitemstate,
})

const mapActionsToProps = {
  addItemsList: actionCreators.createStoreReturnVoucherList,
  update: actionCreators.updateStoreReturnVoucherList,
  fetchStoreIssueVocItems: actionSIV.fetchStoreIssueVocItems,
}

export default connect(mapStateToProps, mapActionsToProps)(AddItemsList as any)
