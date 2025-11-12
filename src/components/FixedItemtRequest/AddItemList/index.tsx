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
import * as actionCreators from '../../../state/actionCreators/fixedItemRequestAction'
import * as actionBincard from '../../../state/actionCreators/binCardAction'
import AutocompleteComponent from '../../../uicontrols/commonFormControls/AutoComplete'

interface CONTROL_STATE {
  fixedItemRequestId: any
  stockCardListId: any
  quantity: any
}

const initialFieldValues: CONTROL_STATE = {
  fixedItemRequestId: '',
  stockCardListId: '',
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
  const [selectedFixedItemRequestList, setselectedFixedItemRequestList] =
    useState<any>(props.selectedFixedItemRequestList)
  const [selectedFixedItemRequest, setselectedFixedItemRequest] = useState<any>(
    props.selectedFixedItemRequest
  )
  const { classes, cx } = useStyles({})
  const { className } = props
  const [isLoading, setIsLoading] = useState(false)
  const [isSubmitLoading, setIsSubmitLoading] = useState(false)
  const [resetKey, setResetKey] = React.useState(0)
  const itemOptions = props.bincardlistnamestate.map((item: any) => ({
    id: item.id,
    name: item.name,
  }))

  const getSelectedItem = (value: string) =>
    itemOptions.find((option: { name: string }) => option.name === value)

  useEffect(() => {
    setViewModeList(props.viewModeList)
    setselectedFixedItemRequestList(props.selectedFixedItemRequestList)
    if (props.viewModeList === 'new') {
      formik.resetForm({
        values: initialFieldValues,
      })
    }
  }, [props.viewModeList, props.selectedFixedItemRequestList])

  const [notify, setNotify] = useState({
    isOpen: false,
    message: '',
    type: '',
  })

  const onUpdateSuccess = () => {
    setNotify({
      isOpen: true,
      message: 'Success Alert:- Fixed Item Request is Updated successfully !',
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
      message: 'Success Alert:- Item is Created Successfully !',
      type: 'primary',
    })
    setTimeout(() => {
      setIsLoading(false)
    }, 2000)
  }

  const onCreateError = (action: any) => {
    setNotify({
      isOpen: true,
      message: action,
      type: 'error',
    })
    setTimeout(() => {
      props.closeedit()
      setIsLoading(false)
    }, 2000)
  }
  const numberRegExp = /^\d+(\.\d{0,2})?$/
  const validationSchema = Yup.object().shape({
    stockCardListId: Yup.string().required('Item Description is required !'),
    quantity: Yup.string()
      .required('Quantity is required !')
      .matches(numberRegExp, 'Please Insert The Correct Input '),
  })
  useEffect(() => {
    props.fetchAllBincard()
  }, [])
  const formik = useFormik({
    initialValues: selectedFixedItemRequestList,
    onSubmit: (values) => {
      values.fixedItemRequestId = selectedFixedItemRequest.id
      if (props.viewModeList === 'new') {
        props.addItemsList(values, onCreateSuccess, onCreateError)
      } else {
        props.updateFixedItemRequestItem(
          selectedFixedItemRequestList.id,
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
            ? 'Create Project Item List'
            : 'Update Project Item List'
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
                name="stockCardListId"
                label="Item Description"
                value={formik.values.itemName}
                onChange={(value: string) => {
                  const selectedOption = getSelectedItem(value)
                  formik.setFieldValue('stockCardListId', selectedOption?.id)
                }}
                error={
                  formik.touched.stockCardListId &&
                  formik.errors.stockCardListId
                    ? formik.errors.stockCardListId
                    : null
                }
                options={itemOptions}
              />
            </Row>
            <Row>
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
            </Row>
            <Grid item xs={6} className="buttonholderform">
              {viewModeList === 'new' && (
                <>
                  <Button
                    variant="contained"
                    color="primary"
                    type="submit"
                    className={classes.smMargin}
                    disabled={isSubmitLoading}
                  >
                    {isSubmitLoading ? 'Submitting...' : 'Submit'}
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
                    disabled={isSubmitLoading}
                  >
                    {isSubmitLoading ? 'Updating...' : 'Update'}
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
  fixedItemrequestitemsstate:
    state.FIXED_ITEM_REQUEST_REDUCER.fixedItemrequestitemsstate,
  bincardlistnamestate: state.BINCARD_REDUCER.bincardlistnamestate,
})

const mapActionsToProps = {
  addItemsList: actionCreators.createFixedItemRequestItem,
  updateFixedItemRequestItem: actionCreators.updateFixedItemRequestItem,
  fetchAllBincard: actionBincard.fetchBINCARDListFixedItem,
}

export default connect(mapStateToProps, mapActionsToProps)(AddItemsList as any)
