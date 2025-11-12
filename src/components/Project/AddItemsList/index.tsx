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
import * as actionCreators from '../../../state/actionCreators/projectItemAction'
import * as actionItem from '../../../state/actionCreators/itemAction'
import AutocompleteComponent from '../../../uicontrols/commonFormControls/AutoComplete'

interface CONTROL_STATE {
  projectId: any
  itemId: any
  itemQuantity: any
  price: any
}

const initialFieldValues: CONTROL_STATE = {
  projectId: '',
  itemId: '',
  itemQuantity: '',
  price: '',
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
  const [selectedProjectList, setselectedProjectList] = useState<any>(
    props.selectedProjectList
  )
  const [selectedProject, setselectedProject] = useState<any>(
    props.selectedProject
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
    setselectedProjectList(props.selectedProjectList)
    if (props.viewModeList === 'new') {
      formik.resetForm({
        values: initialFieldValues,
      })
    }
  }, [props.viewModeList, props.selectedProjectList])

  const [notify, setNotify] = useState({
    isOpen: false,
    message: '',
    type: '',
  })

  const onUpdateSuccess = () => {
    setNotify({
      isOpen: true,
      message: 'Success Alert:- Project Item List is Updated successfully !',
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
    }, 2000)
  }
  const onCreateSuccess = () => {
    setNotify({
      isOpen: true,
      message: 'Success Alert:- Project Item is Created Successfully !',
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
    setTimeout(() => {
      setIsSubmitting(false)
    }, 2000)
  }
  const numberRegExp = /^\d+(\.\d{0,2})?$/
  const validationSchema = Yup.object().shape({
    itemId: Yup.string().required('Item Description is required !'),
    itemQuantity: Yup.string()
      .required('Quantity is required !')
      .matches(numberRegExp, 'Please Insert The Correct Input '),
    price: Yup.string()
      .required('Unit Price is required !')
      .matches(numberRegExp, 'Please Insert The Correct Input '),
  })
  useEffect(() => {
    props.fetchItem()
  }, [])
  const formik = useFormik({
    initialValues: selectedProjectList,
    onSubmit: (values) => {
      setIsSubmitting(true)
      values.projectId = selectedProject.id
      if (props.viewModeList === 'new') {
        props.addItemsList(values, onCreateSuccess, onCreateError)
      } else {
        props.update(
          selectedProjectList.id,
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
              <Controls.Input
                variant="outlined"
                label="Quantity"
                {...formik.getFieldProps('itemQuantity')}
                error={
                  formik.touched.itemQuantity && formik.errors.itemQuantity
                    ? formik.errors.itemQuantity
                    : ''
                }
              ></Controls.Input>
              <Controls.Input
                variant="outlined"
                label="Unit Price"
                {...formik.getFieldProps('price')}
                error={
                  formik.touched.price && formik.errors.price
                    ? formik.errors.price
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
  projectitemstate: state.PROJECT_ITEMS_REDUCER.projectitemstate,
  itemnamestate: state.ITEM_REDUCER.itemnamestate,
})

const mapActionsToProps = {
  addItemsList: actionCreators.create,
  update: actionCreators.update,
  fetchItem: actionItem.fetchItem,
}

export default connect(mapStateToProps, mapActionsToProps)(AddItemsList as any)
