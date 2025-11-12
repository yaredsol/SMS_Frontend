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
import * as actionCreators from '../../../state/actionCreators/consignerRequestAction'
import * as actionItem from '../../../state/actionCreators/itemAction'
import AutocompleteComponent from '../../../uicontrols/commonFormControls/AutoComplete'
import { appUrl } from '../../../AppURI'
import axios from 'axios'
import { userService } from '../../../auth/user-services'
interface CONTROL_STATE {
  consignorRequestItemsId: any
  beforeVatAccessory: any
  afterVatAccessory: any
  quantityAccessory: any
  accessoryId: any
}

const initialFieldValues: CONTROL_STATE = {
  consignorRequestItemsId: '',
  beforeVatAccessory: '',
  afterVatAccessory: '',
  quantityAccessory: '',
  accessoryId: '',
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

const AddAccessoryItemsList = ({ ...props }) => {
  const [viewModeList, setViewModeList] = useState('new')
  const [selectedConsignorRequestList, setselectedConsignorRequestList] =
    useState<any>(props.selectedConsignorRequestList)
  const [
    selectedConsignorRequestAccessory,
    setselectedConsignorRequestAccessory,
  ] = useState<any>(props.selectedConsignorRequestAccessory)
  const [resetKey, setResetKey] = React.useState(0)
  const { classes, cx } = useStyles({})
  const { className } = props
  const [isLoading, setIsLoading] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSubmitLoading, setIsSubmitLoading] = useState(false)

  // Get Acceessory Items
  const [accessoryItemOptions, setAccessoryItemOptions] = useState([])
  useEffect(() => {
    const getAccessoryItemOption = (url: string = appUrl + 'Items') => {
      axios
        .create({
          headers: {
            Authorization: `Bearer ${userService.token}`,
          },
        })
        .get(url + `/get-items-accessory-item`)
        .then((rowdata) => setAccessoryItemOptions(rowdata.data))
        .catch((err) => console.log(err))
      return
    }
    getAccessoryItemOption()
  }, [])

  const itemOptions = accessoryItemOptions.map((item: any) => ({
    id: item.id,
    name: item.name,
  }))

  const getselectedConsignorRequest = (value: string) =>
    itemOptions.find((option: { name: string }) => option.name === value)

  useEffect(() => {
    setViewModeList(props.viewModeList)
    setselectedConsignorRequestList(props.selectedConsignorRequestList)
    if (props.viewModeList === 'new') {
      formik.resetForm({
        values: initialFieldValues,
      })
    }
  }, [props.viewModeList, props.selectedConsignorRequestList])

  const [notify, setNotify] = useState({
    isOpen: false,
    message: '',
    type: '',
  })

  const onCreateSuccess = () => {
    setNotify({
      isOpen: true,
      message: 'Success Alert:- Consignor Item is Created Successfully !',
      type: 'primary',
    })
    setTimeout(() => {
      setIsLoading(false)
    window.location.reload()
      props.closeedit()
    }, 2000)
  
    setIsSubmitting(false)
  }

  const onCreateError = (action: any) => {
    setNotify({
      isOpen: true,
      message: action,
      type: 'error',
    })
   
    setIsSubmitting(false)
  }
  const numberRegExp = /^\d+(\.\d{0,2})?$/

  const validationSchema = Yup.object().shape({
    accessoryId: Yup.string().required('Item Description is required !'),
    quantityAccessory: Yup.string().required('Item Quantity is required !')
        .matches(numberRegExp, 'Please Insert The Correct Input '),
    afterVatAccessory: Yup.string().nullable()
    .matches(numberRegExp, 'Please Insert The Correct Input '),
    beforeVatAccessory: Yup.string().nullable()
    .matches(numberRegExp, 'Please Insert The Correct Input '),
  })
  useEffect(() => {
    props.fetchItem()
  }, [])

  const onUpdateSuccess = () => {
    setNotify({
      isOpen: true,
      message: 'Success Alert:- Consignor Item is Updated successfully !',
      type: 'primary',
    })
    setTimeout(() => {
      props.closeedit()
    window.location.reload()

    }, 2000)
    setIsSubmitLoading(false)
  }

  const onUpdateError = (action: any) => {
    setNotify({
      isOpen: true,
      message: action,
      type: 'error',
    })
    setIsSubmitLoading(false)
  }
  const formik = useFormik({
    initialValues: selectedConsignorRequestList,
    onSubmit: (values) => {
      setIsSubmitLoading(true)
      if (props.viewModeList === 'new') {
        values.consignorRequestItemsId = selectedConsignorRequestList.id

        props.addItemsList(values, onCreateSuccess, onCreateError)
      } else {
        values.consignorRequestItemsId =
          selectedConsignorRequestList.consignorRequestItemsId

        props.updateConsignorAccessoryItem(
          selectedConsignorRequestList.id,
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
            ? 'Add Accessory Item List'
            : 'Update Accessory Item List'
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
                name="accessoryId"
                label="Accessory Item Description"
                value={formik.values.accessoryName}
                onChange={(value: string) => {
                  const selectedOption = getselectedConsignorRequest(value)
                  formik.setFieldValue('accessoryId', selectedOption?.id)
                }}
                error={
                  formik.touched.accessoryId && formik.errors.accessoryId
                    ? formik.errors.accessoryId
                    : null
                }
                options={itemOptions}
              />
            </Row>
            <Row
              gutter={[16, 16]}
              style={{ display: 'flex', paddingTop: '10px' }}
            >
              <Controls.Input
                variant="outlined"
                label="Quantity"
                {...formik.getFieldProps('quantityAccessory')}
                error={
                  formik.touched.quantityAccessory &&
                  formik.errors.quantityAccessory
                    ? formik.errors.quantityAccessory
                    : ''
                }
              ></Controls.Input>
              <Controls.Input
                variant="outlined"
                label="After Vat Price"
                {...formik.getFieldProps('afterVatAccessory')}
                disabled={!!formik.values.beforeVatAccessory} // Disable if Before Vat Price has a value
                error={
                  formik.touched.afterVatAccessory &&
                  formik.errors.afterVatAccessory
                    ? formik.errors.afterVatAccessory
                    : ''
                }
              />

              <Controls.Input
                variant="outlined"
                label="Before Vat Price"
                {...formik.getFieldProps('beforeVatAccessory')}
                disabled={!!formik.values.afterVatAccessory} // Disable if After Vat Price has a value
                error={
                  formik.touched.beforeVatAccessory &&
                  formik.errors.beforeVatAccessory
                    ? formik.errors.beforeVatAccessory
                    : ''
                }
              />
            </Row>
            <Grid item xs={6} className="buttonholderform">
              {viewModeList === 'new' && (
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
              {viewModeList === 'edit' && (
                <>
                  <Button
                    variant="contained"
                    color="primary"
                    type="submit"
                    className={classes.smMargin}
                    disabled={isSubmitting}
                  >
                    {isSubmitting ? 'Updating...' : 'Update'}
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
  itemstate: state.ITEM_REDUCER.itemstate,
  performaaccessorystate: state.PERFORMA_REDUCER.performaaccessorystate,
  itemnamestate: state.ITEM_REDUCER.itemnamestate,
})

const mapActionsToProps = {
  addItemsList: actionCreators.createConsignorAccessory,
  updateConsignorAccessoryItem: actionCreators.updateConsignorAccessoryItem,
  update: actionItem.update,
  fetchItem: actionItem.fetchItem,
}

export default connect(
  mapStateToProps,
  mapActionsToProps
)(AddAccessoryItemsList as any)
