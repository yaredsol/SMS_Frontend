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
import * as actionCreators from '../../../state/actionCreators/purchaseReqAction'
import * as actionItem from '../../../state/actionCreators/itemAction'
import AutocompleteComponent from '../../../uicontrols/commonFormControls/AutoComplete'

interface CONTROL_STATE {
  purchaseRequisitionId: any
  itemId: any
  quantity: any
}

const initialFieldValues: CONTROL_STATE = {
  purchaseRequisitionId: '',
  itemId: '',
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

const AddPurchaseReqList = ({ ...props }) => {
  const [viewModeList, setViewModeList] = useState('new')
  const [selectedPurchaseReqList, setselectedPurchaseReqList] = useState<any>(
    props.selectedPurchaseReqList
  )
  const [selectedPurchaseReq, setselectedPurchaseReq] = useState<any>(
    props.selectedPurchaseReq
  )
  const [resetKey, setResetKey] = React.useState(0)
  const { classes, cx } = useStyles({})
  const { className } = props
  const [isLoading, setIsLoading] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const itemOptions = props.itemnamestate.map((item: any) => ({
    id: item.id,
    name: item.name,
  }))

  const getSelectedItem = (value: string) =>
    itemOptions.find((option: { name: string }) => option.name === value)

  useEffect(() => {
    setViewModeList(props.viewModeList)
    setselectedPurchaseReqList(props.selectedPurchaseReqList)
    if (props.viewModeList === 'new') {
      formik.resetForm({
        values: initialFieldValues,
      })
    }
  }, [props.viewModeList, props.selectedPurchaseReqList])

  const [notify, setNotify] = useState({
    isOpen: false,
    message: '',
    type: '',
  })

  const onUpdateSuccess = () => {
    setNotify({
      isOpen: true,
      message:
        'Success Alert:- Purchase Request Item List is Updated successfully !',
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
      message:
        'Success Alert:- Purchase Request Item List is Created Successfully !',
      type: 'primary',
    })
    setTimeout(() => {
      setIsLoading(false)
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
    itemId: Yup.string().required('Item is required !'),
    quantity: Yup.string()
      .required('Quantity is required !')
      .matches(numberRegExp, 'Please Insert The Correct Input '),
  })

  useEffect(() => {
    props.fetchAllItem()
  }, [])

  const formik = useFormik({
    initialValues: selectedPurchaseReqList,
    onSubmit: (values) => {
      setIsSubmitting(true)

      values.purchaseRequisitionId = selectedPurchaseReq.id
      if (props.viewModeList === 'new') {
        props.addPurchaseRequestList(values, onCreateSuccess, onCreateError)
      } else {
        props.updatePurchaseReqList(
          selectedPurchaseReqList.id,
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
            ? 'Create Purchase Request Item List'
            : 'Update Purchase Request Item List'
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
  purchasereqliststate: state.PURCHASEREQ_REDUCER.purchasereqliststate,
  itemnamestate: state.ITEM_REDUCER.itemnamestate,
})

const mapActionsToProps = {
  addPurchaseRequestList: actionCreators.createPurchaseReqList,
  fetchAllItem: actionItem.fetchItem,
  updatePurchaseReqList: actionCreators.updatePurchaseReqList,
}

export default connect(
  mapStateToProps,
  mapActionsToProps
)(AddPurchaseReqList as any)
