import React, { useState, useEffect, useReducer } from 'react'
import {
  Grid,
  Button,
  FormControl,
  MenuItem,
  Autocomplete,
} from '@mui/material'
import { Select, SelectProps } from 'antd'
import { Form } from '../../../../uicontrols/commonFormControls/Form'
import { makeStyles } from 'tss-react/mui'
import { connect } from 'react-redux'
import Controls from '../../../../uicontrols/commonFormControls/Controls'
import { Card } from 'antd'
import { CloseCircleOutlined } from '@ant-design/icons'
import { useFormik } from 'formik'
import * as Yup from 'yup'
import Notification from '../../../../uicontrols/Notification'
import * as actionCreators from '../../../../state/actionCreators/permissionActions'
import * as actionPermissionCategory from '../../../../state/actionCreators/permissionCatagoryActions'
import * as actionTaskAction from '../../../../state/actionCreators/taskAction_Actions'
import axios from 'axios'
import { appUrl } from '../../../../AppURI'
import { userService } from '../../../../shared/auth/user-services'

interface CONTROL_STATE {
  permissionCategoryId: any
  taskControllerId: any
  taskActionIds: []
  isMenu: any
}

const initialFieldValues: CONTROL_STATE = {
  permissionCategoryId: '',
  taskActionIds: [],
  taskControllerId: '',
  isMenu: '',
}

interface ItemProps {
  label: string
  value: string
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

const CreatePermission = ({ ...props }) => {
  const [viewMode, setViewMode] = useState('new')
  const [selectedPermission, setselectedPermission] = useState<any>(
    props.selectedPermission
  )
  const permissions = props.selectedPermission
  const { classes, cx } = useStyles({})
  const { className } = props
  const [selectedActionId, setSelectedActionId] = useState<any>({})
  const [selectedContorller, setSelectedContorller] = useState()
  const [isContorllerSelected, setIsContorllerSelected] = useState(true)
  const [value, setValue] = useState<any>([])
  const action: any[] = props.taskactionnamestate

  const { Option } = Select
  useEffect(() => {
    setViewMode(props.viewMode)
    setselectedPermission(props.selectedpermission)
    if (props.viewMode === 'new') {
      formik.resetForm({
        values: initialFieldValues,
      })
    }
  }, [props.viewMode, props.selectedpermission])

  useEffect(() => {
    props.fetchPermmissionCategory()
  }, [])

  useEffect(() => {
    props.fetchTaskAction()
  }, [])

  const [controllerOptions, setControllerOptions] = useState([])
  useEffect(() => {
    const getBatch = (url: string = appUrl + 'TaskControllers') => {
      axios
        .create({
          headers: {
            Authorization: `Bearer ${userService.token}`,
          },
        })
        .get(url + '/get-name')
        .then((rowdata) => setControllerOptions(rowdata.data))
        .catch((err) => console.log(err))
      return
    }
    getBatch()
  }, [])

  const [notify, setNotify] = useState({
    isOpen: false,
    message: '',
    type: '',
  })
  const onCreateSuccess = () => {
    setNotify({
      isOpen: true,
      message: 'Success Alert:- Permission has been successfully Created.',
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
      message: 'Success Alert:- Permission has been successfully Updated!',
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
  const validationSchema = Yup.object().shape({
    permissionCategoryId: Yup.string().required(
      'Permission Category is required'
    ),
  })

  const validateControlSelection = () => {
    if (selectedContorller === null || selectedContorller === undefined) {
      setIsContorllerSelected(false)
    } else setIsContorllerSelected(true)
  }

  const options: ItemProps[] = []
  for (let i = 0; i < action.length; i++) {
    const value = action[i].id
    options.push({
      label: `${action[i].name}`,
      value: `${action[i].id}`,
    })
  }

  const [actionSelected, setActionSelected] = useState(true)
  const selectProps: SelectProps = {
    mode: 'multiple',
    optionFilterProp: 'label',
    style: { width: '25%' },
    value,
    options,
    onChange: (newValue: any[]) => {
      setValue(newValue)
      if (value.length > 0) {
        setActionSelected(true)
      } else {
        setActionSelected(false)
      }
    },
    onMouseLeave: () => {
      if (value.length > 0) {
        setActionSelected(true)
      } else {
        setActionSelected(false)
      }
    },
    onMouseEnter: () => {
      if (value.length > 0) {
        setActionSelected(true)
      } else {
        setActionSelected(false)
      }
    },
    placeholder: 'Select Action',
    maxTagCount: 'responsive',
  }
  const validateInput = () => {
    if (value.length > 0) {
      setActionSelected(true)
    } else {
      setActionSelected(false)
    }
    validateControlSelection()
  }
  const formik = useFormik({
    initialValues: selectedPermission,
    onSubmit: (values) => {
      if (selectedContorller === null || selectedContorller === undefined) {
        setIsContorllerSelected(false)
      } else {
        setIsContorllerSelected(true)
        if (value.length > 0) {
          if (props.viewMode === 'new') {
            values.isMenu == '' || null ? false : true
            values.taskControllerId = selectedContorller
            values.taskActionIds = value
            props.createpermission(values, onCreateSuccess, onCreateError)
          } else {
            props.updatepermission(
              permissions.id,
              values,
              onUpdateSuccess,
              onUpdateError
            )
          }
        }
      }
    },
    validationSchema: validationSchema,
  })

  return (
    <div className="insidefrontcontainer">
      <Card
        title={viewMode === 'new' ? 'Create Permission' : 'Update Permission'}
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
            <Grid item xs={12}>
              <FormControl variant="outlined" className="selectbox">
                <Controls.Input
                  select
                  id="permissionCategoryId"
                  labelId="demo-simple-select-standard-label"
                  label="Permission Category"
                  {...formik.getFieldProps('permissionCategoryId')}
                  error={
                    formik.touched.permissionCategoryId &&
                    formik.errors.permissionCategoryId
                      ? formik.errors.permissionCategoryId
                      : ''
                  }
                >
                  {props.permissioncategorystate.map((item: any) => (
                    <MenuItem key={item.id} value={item.id}>
                      {item.categoryTitle}
                    </MenuItem>
                  ))}
                </Controls.Input>
              </FormControl>

              {viewMode == 'new' && (
                <>
                  <Autocomplete
                    options={controllerOptions}
                    id="taskControllerId"
                    disableClearable
                    //@ts-ignore
                    getOptionLabel={(item) => item.name}
                    onChange={(event: any, newValue: any | null) => {
                      if (
                        selectedContorller === null ||
                        selectedContorller === undefined
                      ) {
                        setIsContorllerSelected(false)
                      } else {
                        setIsContorllerSelected(true)
                      }
                      setSelectedContorller(newValue.id)
                    }}
                    onBlur={() => {
                      if (
                        selectedContorller === null ||
                        selectedContorller === undefined
                      ) {
                        setIsContorllerSelected(false)
                      } else {
                        setIsContorllerSelected(true)
                      }
                    }}
                    renderInput={(params) => (
                      <Controls.Input
                        {...params}
                        variant="outlined"
                        label="Contorller"
                        error={
                          !isContorllerSelected ? 'Contorller is Required' : ''
                        }
                      ></Controls.Input>
                    )}
                  />

                  {viewMode == 'new' && (
                    <div className="Textboxmodalholder">
                      <div>
                        <Select
                          status={actionSelected ? '' : 'error'}
                          {...selectProps}
                        />
                      </div>
                      {actionSelected ? null : (
                        <span className="text-danger">
                          Please select at least one action
                        </span>
                      )}
                    </div>
                  )}
                </>
              )}
            </Grid>

            <Grid item xs={6}>
              <div>
                <Controls.Checkbox
                  variant="outlined"
                  label="Make Visable Permission"
                  checked
                  {...formik.getFieldProps('isMenu')}
                  error={
                    formik.touched.isMenu && formik.errors.isMenu
                      ? formik.errors.isMenu
                      : ''
                  }
                ></Controls.Checkbox>
              </div>
            </Grid>

            <Grid item xs={6} className="buttonholderform">
              {viewMode === 'new' && (
                <>
                  <Button
                    variant="contained"
                    color="primary"
                    type="submit"
                    className={classes.smMargin}
                    onClick={validateInput}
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
    state.PERMISSIONCATEGORY_REDUCER.permissioncategorynamestate,
  taskactionnamestate: state.TASKACTION_REDUCER.taskactionnamestate,
})

const mapActionsToProps = {
  createpermission: actionCreators.create,
  updatepermission: actionCreators.update,
  deletepermission: actionCreators.Delete,
  fetchTaskAction: actionTaskAction.fetchActionName,
  fetchPermmissionCategory:
    actionPermissionCategory.fetchPermissionCatogoryName,
}

export default connect(
  mapStateToProps,
  mapActionsToProps
)(CreatePermission as any)
