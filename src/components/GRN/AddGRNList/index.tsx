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
import * as actionCreators from '../../../state/actionCreators/grnAction'
import * as actionItem from '../../../state/actionCreators/itemAction'
import AutocompleteComponent from '../../../uicontrols/commonFormControls/AutoComplete'
import { appUrl } from '../../../AppURI'
import axios from 'axios'
import { userService } from '../../../shared/auth/user-services'

interface CONTROL_STATE {
  goodsReceivingId: any
  itemId: any
  unitPrice: any
  quantity: any
}

const initialFieldValues: CONTROL_STATE = {
  goodsReceivingId: '',
  itemId: '',
  unitPrice: '',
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

const AddGRNList = ({ ...props }) => {
  const [viewModeList, setViewModeList] = useState('new')
  const [selectedGRNList, setselectedGRNList] = useState<any>(
    props.selectedGRNList
  )
  const [selectedGRN, setselectedGRN] = useState<any>(props.selectedGRN)
  const [resetKey, setResetKey] = React.useState(0)
  const { classes, cx } = useStyles({})
  const { className } = props
  const [isSubmitting, setIsSubmitting] = useState(false)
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
            `/get-name-by-warehouseid-and-purchase-requestid?warehouseid=${selectedGRN.warehouseId}&purchaseRequestId=${selectedGRN.purchaseRequisitionId != null ? selectedGRN.purchaseRequisitionId : ''}`
        )
        .then((rowdata) => setItemOptions(rowdata.data))
        .catch((err) => console.log(err))
      return
    }
    getItemOption()
  }, [selectedGRN.warehouseId])
  const itemOptions = ItemOptions.map((item: any) => ({
    id: item.id,
    name: item.name,
  }))

  const getSelectedItem = (value: string) =>
    itemOptions.find((option: { name: string }) => option.name === value)

  useEffect(() => {
    setViewModeList(props.viewModeList)
    setselectedGRNList(props.selectedGRNList)
    if (props.viewModeList === 'new') {
      formik.resetForm({
        values: initialFieldValues,
      })
    }
  }, [props.viewModeList, props.selectedGRNList])

  const [notify, setNotify] = useState({
    isOpen: false,
    message: '',
    type: '',
  })

  const onUpdateSuccess = () => {
    setNotify({
      isOpen: true,
      message: 'Success Alert:- GRN Item List is Updated successfully !',
      type: 'primary',
    })
    setTimeout(() => {
      props.closeedit()
    }, 2000)
    setIsSubmitting(false)
  }

  const onUpdateError = (action: any) => {
    setNotify({
      isOpen: true,
      message: action,
      type: 'error',
    })
    setIsSubmitting(false)
  }
  const onCreateSuccess = () => {
    setNotify({
      isOpen: true,
      message: 'Success Alert:- GRN Item List is Created Successfully !',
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
  const numberRegExp = /^\d+(\.\d{0,2})?$/

  const validationSchema = Yup.object().shape({
    itemId: Yup.string().required('Item is required !'),

    quantity: Yup.string()
      .required('Quantity is required !')
      .matches(numberRegExp, 'Please Insert The Correct Input '),
    unitPrice: Yup.string()
      .required('Unit rice is required !')
      .matches(numberRegExp, 'Please Insert The Correct Input '),
  })
  const validationSchemaWithOutQuantity = Yup.object().shape({
    itemId: Yup.string().required('Item is required !'),
    unitPrice: Yup.string()
      .required('Unit rice is required !')
      .matches(numberRegExp, 'Please Insert The Correct Input '),
  })

  const formik = useFormik({
    initialValues: selectedGRNList,
    onSubmit: (values) => {
      setIsSubmitting(true)

      values.goodsReceivingId = selectedGRN.id
      if (props.viewModeList === 'new') {
        props.addGRNList(values, onCreateSuccess, onCreateError)
      } else {
        props.udateGRNList(
          selectedGRNList.id,
          values,
          onUpdateSuccess,
          onUpdateError
        )
      }
    },
    validationSchema:
      selectedGRN.purchaseRequisitionId == null
        ? validationSchema
        : validationSchemaWithOutQuantity,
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
            ? 'Create GRN Item List'
            : 'Update GRN Item List'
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
                name="itemId"
                label="Item Description"
                value={formik.values.itemName}
                onChange={(value: string) => {
                  const selectedOption = getSelectedItem(value)
                  formik.setFieldValue('itemId', selectedOption?.id)
                }}
                error={
                  formik.touched.itemId && formik.errors.itemId
                    ? formik.errors.itemId
                    : null
                }
                options={itemOptions}
              />
            </Row>

            <Row
              gutter={[16, 16]}
              style={{ display: 'flex', paddingTop: '10px' }}
            >
              {/* Quantity Input - Smaller Size */}
              {selectedGRN.purchaseRequisitionId == null && (
                <Controls.Input
                  variant="outlined"
                  label="Quantity"
                  {...formik.getFieldProps('quantity')}
                  error={
                    formik.touched.quantity && formik.errors.quantity
                      ? formik.errors.quantity
                      : ''
                  }
                />
              )}

              {/* Unit Price Input - Smaller Size */}

              <Controls.Input
                variant="outlined"
                label="Unit Price"
                {...formik.getFieldProps('unitPrice')}
                error={
                  formik.touched.unitPrice && formik.errors.unitPrice
                    ? formik.errors.unitPrice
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
  grnliststate: state.GRN_REDUCER.grnliststate,
})

const mapActionsToProps = {
  addGRNList: actionCreators.createGRNList,
  udateGRNList: actionCreators.updateGRNList,
}

export default connect(mapStateToProps, mapActionsToProps)(AddGRNList as any)
