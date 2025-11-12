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
// import * as actionCreators from '../../../state/actionCreators/itemAction'
import * as actionItem from '../../../state/actionCreators/itemAction'
import AutocompleteComponent from '../../../uicontrols/commonFormControls/AutoComplete'
import { appUrl } from '../../../AppURI'
import axios from 'axios'
import { userService } from '../../../auth/user-services'

interface CONTROL_STATE {
  accessoryForId: any
  id: any
  name: string
  description: string
  unitOfMeasurementId: string
  itemTypeId: any
  warehouseId: any
  isFixedItem: any
  isAccessory: any
}

const initialFieldValues: CONTROL_STATE = {
  accessoryForId: '',
  id: '',
  name: '',
  description: '',
  unitOfMeasurementId: '',
  itemTypeId: '',
  warehouseId: '',
  isFixedItem: false,
  isAccessory: false,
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
  const [selectedItemList, setselectedItemList] = useState<any>(
    props.selectedItemList
  )
  const [selectedItem, setselectedItem] = useState<any>(props.selectedItem)
  const [resetKey, setResetKey] = React.useState(0)
  const { classes, cx } = useStyles({})
  const { className } = props
  const [isLoading, setIsLoading] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)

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
    description: item.description,
    unitOfMeasurementId: item.unitOfMeasurementId,
    itemTypeId: item.itemTypeId,
    warehouseId: item.warehouseId,
    isFixedItem: item.isFixedItem,
    isAccessory: item.isAccessory,
  }))
  const getSelectedItem = (value: string) =>
    itemOptions.find(
      (option: {
        name: string
        description: string
        unitOfMeasurementId: string
        itemTypeId: string
        warehouseId: string
      }) =>
        option.name === value ||
        option.description === value ||
        option.unitOfMeasurementId === value ||
        option.itemTypeId === value ||
        option.warehouseId === value
    )

  useEffect(() => {
    setViewModeList(props.viewModeList)
    setselectedItemList(props.selectedItemList)
    if (props.viewModeList === 'new') {
      formik.resetForm({
        values: initialFieldValues,
      })
    }
  }, [props.viewModeList, props.selectedItemList])

  const [notify, setNotify] = useState({
    isOpen: false,
    message: '',
    type: '',
  })

  const onUpdateSuccess = () => {
    setNotify({
      isOpen: true,
      message: 'Success Alert:- Item List is Updated successfully !',
      type: 'primary',
    })
    setTimeout(() => {
      setIsSubmitting(false)
      props.closeedit()
    }, 2000)
  }

  const onUpdateError = (action: any) => {
    setNotify({
      isOpen: true,
      message: action,
      type: 'error',
    })
    setTimeout(() => {
      setIsSubmitting(false)
      props.closeedit()
    }, 2000)
  }

  const numberRegExp = /^\d+(\.\d{0,2})?$/
  const validationSchema = Yup.object().shape({
    name: Yup.string().required('Item Description is required !'),
  })
  useEffect(() => {
    props.fetchItem()
  }, [])
  const formik = useFormik({
    initialValues: selectedItemList,
    onSubmit: (values) => {
      setIsSubmitting(true)
      values.accessoryForId = selectedItem.id
      values.id = formik.values.id
      if (props.viewModeList === 'new') {
        props.update(values.id, values, onUpdateSuccess, onUpdateError)
      }
      // else {
      //   props.update(
      //     selectedItemList.id,
      //     values,
      //     onUpdateSuccess,
      //     onUpdateError
      //   )
      // }
    },
    // validationSchema: validationSchema,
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
            ? 'Create Accessory Item List'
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
                name="id"
                label="Item Description"
                value={formik.values.name}
                onChange={(value: string) => {
                  const selectedOption = getSelectedItem(value)
                  formik.setFieldValue('id', selectedOption?.id)
                  formik.setFieldValue('name', selectedOption?.name)
                  formik.setFieldValue(
                    'unitOfMeasurementId',
                    selectedOption?.unitOfMeasurementId
                  )
                  formik.setFieldValue('itemTypeId', selectedOption?.itemTypeId)
                  formik.setFieldValue(
                    'warehouseId',
                    selectedOption?.warehouseId
                  )
                  formik.setFieldValue(
                    'isFixedItem',
                    selectedOption?.isFixedItem
                  )
                  formik.setFieldValue(
                    'isAccessory',
                    selectedOption?.isAccessory
                  )
                }}
                error={
                  formik.touched.id && formik.errors.id
                    ? formik.errors.id
                    : null
                }
                options={itemOptions}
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
  itemnamestate: state.ITEM_REDUCER.itemnamestate,
})

const mapActionsToProps = {
  addItemsList: actionItem.create,
  update: actionItem.update,
  fetchItem: actionItem.fetchItem,
}

export default connect(mapStateToProps, mapActionsToProps)(AddItemsList as any)
