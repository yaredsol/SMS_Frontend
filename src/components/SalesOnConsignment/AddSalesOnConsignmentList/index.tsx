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
import * as actionCreators from '../../../state/actionCreators/salesConRetAction'
import * as actionItem from '../../../state/actionCreators/itemAction'

interface CONTROL_STATE {
  salesOnConsignmentId: any
  itemId: any
  distributorUnitPrice: any
  distributorTotalPrice: any
  quantity: any
  remarks: any
}

const initialFieldValues: CONTROL_STATE = {
  salesOnConsignmentId: '',
  itemId: '',
  distributorUnitPrice: '',
  distributorTotalPrice: '',
  quantity: '',
  remarks: '',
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

const AddSalesOnConsignmentList = ({ ...props }) => {
  const [viewModeList, setViewModeList] = useState('new')
  const [selectedSalesOnConsignmentList, setselectedSalesOnConsignmentList] =
    useState<any>(props.selectedSalesOnConsignmentList)
  const [selectedSalesOnConsignment, setselectedSalesOnConsignment] =
    useState<any>(props.selectedSalesOnConsignment)
  const { classes, cx } = useStyles({})
  const { className } = props
  const [isLoading, setIsLoading] = useState(false)
  const [resetKey, setResetKey] = React.useState(0)
  const itemOptions = props.itemnamestate.map((item: any) => ({
    id: item.id,
    name: item.name,
  }))

  const getSelectedItem = (value: string) =>
    itemOptions.find((option: { name: string }) => option.name === value)

  useEffect(() => {
    setViewModeList(props.viewModeList)
    setselectedSalesOnConsignmentList(props.selectedSalesOnConsignmentList)
    if (props.viewModeList === 'new') {
      formik.resetForm({
        values: initialFieldValues,
      })
    }
  }, [props.viewModeList, props.selectedSalesOnConsignmentList])

  const [notify, setNotify] = useState({
    isOpen: false,
    message: '',
    type: '',
  })

  const onUpdateSuccess = () => {
    setNotify({
      isOpen: true,
      message: 'Success Alert:- Sales On Consignment is Updated successfully !',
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
      message: 'Success Alert:- Sales On Consignment is Created Successfully !',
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
      props.closeedit()
    }, 2000)
  }
  const numberRegExp = /^\d+(\.\d{0,2})?$/
  const validationSchema = Yup.object().shape({
    quantity: Yup.string()
      .required('Sales On Consignment is required !')
      .matches(numberRegExp, 'Please Insert The Correct Input '),
    unitPrice: Yup.string()
      .required('Unit rice is required !')
      .matches(numberRegExp, 'Please Insert The Correct Input '),
    storeNumber: Yup.string()
      .required('Store Number is required !')
      .matches(numberRegExp, 'Please Insert The Correct Input '),
  })

  useEffect(() => {
    props.fetchAllItem()
  }, [])

  const formik = useFormik({
    initialValues: selectedSalesOnConsignmentList,
    onSubmit: (values) => {
      values.salesOnConsignmentId = selectedSalesOnConsignment.id
      if (props.viewModeList === 'new') {
        props.addSalesOnConsignmentList(values, onCreateSuccess, onCreateError)
      } else {
        props.udateSalesOnConsignmentList(
          selectedSalesOnConsignmentList.id,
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
            ? 'Create Sales On Consignment List'
            : 'Update Sales On Consignment List'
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
            <Row>
              <Col xs={8}>
                {viewModeList == 'new' && (
                  <Controls.AutocompleteComponent
                    key={resetKey}
                    name="itemId"
                    label="Item Description"
                    value={formik.values}
                    onChange={(value: string) => {
                      const selectedOption = getSelectedItem(value)
                      formik.setFieldValue('itemId', selectedOption?.id || '')
                      formik.setFieldValue(
                        'itemName',
                        selectedOption?.name || ''
                      )
                    }}
                    error={
                      formik.touched.itemId && formik.errors.itemId
                        ? formik.errors.itemId
                        : null
                    }
                    options={itemOptions}
                  />
                )}
                {viewModeList == 'edit' && (
                  <Controls.AutocompleteComponent
                    key={resetKey}
                    name="itemId"
                    label="Item Description"
                    value={formik.values.itemName}
                    onChange={(value: string) => {
                      const selectedOption = getSelectedItem(value)
                      formik.setFieldValue('itemId', selectedOption?.id || '')
                      formik.setFieldValue(
                        'itemName',
                        selectedOption?.name || ''
                      )
                    }}
                    error={
                      formik.touched.itemId && formik.errors.itemId
                        ? formik.errors.itemId
                        : null
                    }
                    options={itemOptions}
                  />
                )}
              </Col>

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
                label="Unit Price"
                {...formik.getFieldProps('distributorUnitPrice')}
                error={
                  formik.touched.distributorUnitPrice &&
                  formik.errors.distributorUnitPrice
                    ? formik.errors.distributorUnitPrice
                    : ''
                }
              ></Controls.Input>
              <Controls.Input
                variant="outlined"
                label="Total Price"
                {...formik.getFieldProps('distributorTotalPrice')}
                error={
                  formik.touched.distributorTotalPrice &&
                  formik.errors.distributorTotalPrice
                    ? formik.errors.distributorTotalPrice
                    : ''
                }
              ></Controls.Input>

              <Controls.Input
                variant="outlined"
                label="Remark"
                {...formik.getFieldProps('remark')}
                error={
                  formik.touched.remark && formik.errors.remark
                    ? formik.errors.renark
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
                  >
                    Update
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
  salesonconsignmentliststate:
    state.SELS_ON_CONSIGNMENT_REDUCER.salesonconsignmentliststate,
  itemnamestate: state.ITEM_REDUCER.itemnamestate,
})

const mapActionsToProps = {
  addSalesOnConsignmentList: actionCreators.createSalesOnConsignmentList,
  fetchAllItem: actionItem.fetchItem,
  udateSalesOnConsignmentList: actionCreators.updateSalesOnConsignmentList,
}

export default connect(
  mapStateToProps,
  mapActionsToProps
)(AddSalesOnConsignmentList as any)
