import React, { useState, useEffect } from 'react'
import { Grid, Button } from '@mui/material'
import { Form } from '../../../../uicontrols/commonFormControls/Form'
import { makeStyles } from 'tss-react/mui'
import { connect } from 'react-redux'
import Controls from '../../../../uicontrols/commonFormControls/Controls'
import { Card } from 'antd'
import { CloseCircleOutlined } from '@ant-design/icons'
import { useFormik } from 'formik'
import * as Yup from 'yup'
import Notification from '../../../../uicontrols/Notification'
import * as actionCreators from '../../../../state/actionCreators/permissionCatagoryActions'

interface CONTROL_STATE {
  categoryTitle: string
  categoryDescriprion: string
}

const initialFieldValues: CONTROL_STATE = {
  categoryTitle: '',
  categoryDescriprion: '',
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

const CreatePermissionCatagory = ({ ...props }) => {
  const [viewMode, setViewMode] = useState('new')
  const [selectedPermissionCatagory, setselectedPermissionCatagory] =
    useState<any>(props.selectedPermissionCatagory)
  const { classes, cx } = useStyles({})
  const { className } = props

  useEffect(() => {
    setViewMode(props.viewMode)
    setselectedPermissionCatagory(props.selectedPermissionCatagory)
    if (props.viewMode === 'new') {
      formik.resetForm({
        values: initialFieldValues,
      })
    }
  }, [props.viewMode, props.selectedPermissionCatagory])

  const [notify, setNotify] = useState({
    isOpen: false,
    message: '',
    type: '',
  })

  const onCreateSuccess = () => {
    setNotify({
      isOpen: true,
      message:
        'Success Alert:- Permission Category has been successfully Created.',
      type: 'primary',
    })
    setTimeout(() => {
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
  const onUpdateSuccess = () => {
    setNotify({
      isOpen: true,
      message:
        'Success Alert:- Permission Category has been successfully Updated!',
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

  const stringRegExp = /^[a-zA-Z_&-_ ]*$/

  const validationSchema = Yup.object().shape({
    categoryTitle: Yup.string()
      .required('Permission Category is required')
      .matches(stringRegExp, 'Please insert the correct input'),
  })

  const formik = useFormik({
    initialValues: selectedPermissionCatagory,
    onSubmit: (values) => {
      if (props.viewMode === 'new') {
        props.createPermissionCatagory(values, onCreateSuccess, onCreateError)
      } else {
        props.updatePermissionCatagory(
          selectedPermissionCatagory.id,
          values,
          onUpdateSuccess,
          onUpdateError
        )
      }
    },
    validationSchema: validationSchema,
  })

  return (
    <div className="insidefrontcontainer">
      <Card
        title={
          viewMode === 'new'
            ? 'Create Permission Category'
            : 'Update Permission Category'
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
            <Grid container>
              <Grid item xs={12}>
                <Controls.Input
                  variant="outlined"
                  label="Permission Category"
                  {...formik.getFieldProps('categoryTitle')}
                  error={
                    formik.touched.categoryTitle && formik.errors.categoryTitle
                      ? formik.errors.categoryTitle
                      : ''
                  }
                ></Controls.Input>

                <Controls.Input
                  variant="outlined"
                  label="Description"
                  multiline
                  {...formik.getFieldProps('categoryDescriprion')}
                  error={
                    formik.touched.categoryDescriprion &&
                    formik.errors.categoryDescriprion
                      ? formik.errors.categoryDescriprion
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
                    onClick={() => {
                      formik.resetForm({
                        values: initialFieldValues,
                      })
                    }}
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
                    onClick={() => {
                      formik.resetForm({
                        values: initialFieldValues,
                      })
                    }}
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
  permissioncategorystate:
    state.PERMISSIONCATEGORY_REDUCER.permissioncategorystate,
})

const mapActionsToProps = {
  createPermissionCatagory: actionCreators.create,
  updatePermissionCatagory: actionCreators.update,
  deletePermissionCatagory: actionCreators.Delete,
  fetchAllPermissionCatagory: actionCreators.fetchAll,
}

export default connect(
  mapStateToProps,
  mapActionsToProps
)(CreatePermissionCatagory as any)
