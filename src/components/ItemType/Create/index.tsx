import React, { useState, useEffect } from 'react'
import { Grid, Button } from '@mui/material'
import { Form } from '../../../uicontrols/commonFormControls/Form'
import { makeStyles } from 'tss-react/mui'
import { connect } from 'react-redux'
import Controls from '../../../uicontrols/commonFormControls/Controls'
import { Card } from 'antd'
import { CloseCircleOutlined } from '@ant-design/icons'
import { useFormik } from 'formik'
import * as Yup from 'yup'
import Notification from '../../../uicontrols/Notification'
import * as actionCreators from '../../../state/actionCreators/itemTypeAction'

interface CONTROL_STATE {
  name: string
  description: string
}

const initialFieldValues: CONTROL_STATE = {
  name: '',
  description: '',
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

const CreateItemType = ({ ...props }) => {
  const [viewMode, setViewMode] = useState('new')
  const [selectedItemType, setselectedItemType] = useState<any>(
    props.selectedItemType
  )
  const { classes, cx } = useStyles({})
  const { className } = props
  const [isLoading, setIsLoading] = useState(false)
  useEffect(() => {
    setViewMode(props.viewMode)
    setselectedItemType(props.selectedItemType)
    if (props.viewMode === 'new') {
      formik.resetForm({
        values: initialFieldValues,
      })
    }
  }, [props.viewMode, props.selectedItemType])

  const [notify, setNotify] = useState({
    isOpen: false,
    message: '',
    type: '',
  })

  const onUpdateSuccess = () => {
    setNotify({
      isOpen: true,
      message: 'Success Alert:- Item Type is Updated successfully !',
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
      message: 'Success Alert:- Item Type is Created Successfully !',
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
  }
  const validationSchema = Yup.object().shape({
    name: Yup.string().required('Item Type is required !'),
  })

  const formik = useFormik({
    initialValues: selectedItemType,
    onSubmit: (values) => {
      if (props.viewMode === 'new') {
        props.createItemType(values, onCreateSuccess, onCreateError)
      } else {
        props.updateItemType(
          selectedItemType.id,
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
  }
  return (
    <div className="insidefrontcontainer">
      <Card
        title={viewMode == 'new' ? 'Create Item Type' : 'Update Item Type'}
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
                <Controls.Input
                  variant="outlined"
                  label="Item Type Name"
                  required
                  {...formik.getFieldProps('name')}
                  error={
                    formik.touched.name && formik.errors.name
                      ? formik.errors.name
                      : ''
                  }
                ></Controls.Input>

                <Controls.Input
                  variant="outlined"
                  label="Description"
                  multiline
                  {...formik.getFieldProps('description')}
                  error={
                    formik.touched.description && formik.errors.description
                      ? formik.errors.description
                      : ''
                  }
                ></Controls.Input>
              </Grid>
            </Grid>

            <Grid item xs={6} className="buttonholderform">
              {viewMode === 'new' && (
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
              {viewMode === 'edit' && (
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
  itemtypestate: state.ITEMTYPE_REDUCER.itemtypestate,
})

const mapActionsToProps = {
  createItemType: actionCreators.create,
  updateItemType: actionCreators.update,
}

export default connect(
  mapStateToProps,
  mapActionsToProps
)(CreateItemType as any)
