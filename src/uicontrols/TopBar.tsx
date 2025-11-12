import * as React from 'react'
import MuiAppBar, { AppBarProps as MuiAppBarProps } from '@mui/material/AppBar'
import Badge from '@mui/material/Badge'
import Box from '@mui/material/Box'
import CssBaseline from '@mui/material/CssBaseline'
import Divider from '@mui/material/Divider'
import MuiDrawer from '@mui/material/Drawer'
import IconButton from '@mui/material/IconButton'
import { styled } from '@mui/material/styles'
import Toolbar from '@mui/material/Toolbar'
import Typography from '@mui/material/Typography'
import { Link, useNavigate } from 'react-router-dom'
import ChevronLeftIcon from '@mui/icons-material/ChevronLeft'
import MenuIcon from '@mui/icons-material/Menu'
import Avatar from '@mui/material/Avatar'
import Menu from '@mui/material/Menu'
import MenuItem from '@mui/material/MenuItem'
import Tooltip from '@mui/material/Tooltip'
import { useEffect, useState } from 'react'
import { connect } from 'react-redux'
import { Outlet } from 'react-router-dom'
import * as actionCreators from '../state/actionCreators/roleManagementActions'
import * as actionNotifcation from '../state/actionCreators/notificationAction'
import { alertActions } from '../state/actions/actionAlter'
import Sidebar from './SideBar'
import { appUrl } from '../AppURI'
import Button from '@mui/material/Button'
import NotificationsIcon from '@mui/icons-material/Notifications'
import { List, Popover } from 'antd'
import { Grid, useMediaQuery } from '@mui/material'
import { useTheme } from '@material-ui/core'
import { userServiceOther } from '../_services'
import { useAuthState } from '../_authRouteHooks/context'

const drawerWidth: number = 280

interface AppBarProps extends MuiAppBarProps {
  open?: boolean
}

const AppBar = styled(MuiAppBar, {
  shouldForwardProp: (prop) => prop !== 'open',
})<AppBarProps>(({ theme, open }) => ({
  zIndex: theme.zIndex.drawer + 1,
  transition: theme.transitions.create(['width', 'margin'], {
    easing: theme.transitions.easing.sharp,
    duration: theme.transitions.duration.leavingScreen,
  }),
  ...(open && {
    marginLeft: drawerWidth,
    width: `calc(100% - ${drawerWidth}px)`,
    transition: theme.transitions.create(['width', 'margin'], {
      easing: theme.transitions.easing.sharp,
      duration: theme.transitions.duration.enteringScreen,
    }),
  }),
}))

const Drawer = styled(MuiDrawer, {
  shouldForwardProp: (prop) => prop !== 'open',
})(({ theme, open }) => ({
  '& .MuiDrawer-paper': {
    position: 'relative',
    whiteSpace: 'nowrap',
    width: drawerWidth,
    transition: theme.transitions.create('width', {
      easing: theme.transitions.easing.sharp,
      duration: theme.transitions.duration.enteringScreen,
    }),
    boxSizing: 'border-box',
    ...(!open && {
      overflowX: 'hidden',
      transition: theme.transitions.create('width', {
        easing: theme.transitions.easing.sharp,
        duration: theme.transitions.duration.leavingScreen,
      }),
      width: theme.spacing(7),
      [theme.breakpoints.up('sm')]: {
        width: theme.spacing(9),
      },
    }),
  },
}))
const Topbar = ({ ...props }) => {
  const auth = useAuthState()
  const result = localStorage.getItem('user')
  const user = result ? JSON.parse(result) : null
  const navigate = useNavigate()
  const [open, setOpen] = React.useState(true)
  const [openDropDown, setOpenDropDown] = React.useState(
    user.userPermissions[0] == null ? [] : user.userPermissions[0].roles
  )

  // Hide the sidebar drawer on a mobile by default
  // ===========
  const theme = useTheme()
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'))

  useEffect(() => {
    if (isMobile) {
      setOpen(false)
    } else {
      setOpen(true)
    }
  }, [isMobile])

  // ======

  const toggleDrawer = () => {
    setOpen(!open)
  }
  const [anchorElUser, setAnchorElUser] = React.useState<null | HTMLElement>(
    null
  )
  const [isLoading, setIsLoading] = useState(false)
  const [roleData, setRoleData] = useState([])

  const onFetchAllSuccess = () => {
    setIsLoading(false)
  }

  const onFetchAllError = () => {
    setIsLoading(false)
  }
  const handleOpenUserMenu = (event: React.MouseEvent<HTMLElement>) => {
    setAnchorElUser(event.currentTarget)
  }
  const handleCloseUserMenu = () => {
    setAnchorElUser(null)
  }
  const anchorRef = React.useRef<HTMLButtonElement>(null)

  const content = (
    <div style={{ width: '18vw' }}>
      <List
        bordered
        itemLayout="horizontal"
        dataSource={openDropDown}
        renderItem={(item: any) => (
          <List.Item>
            <List.Item.Meta
              title={<span style={{ fontSize: '12px' }}>{item.name}</span>}
            />
          </List.Item>
        )}
      />
    </div>
  )

  useEffect(() => {
    props.fetchNotification(onFetchAllSuccess, onFetchAllError)
  }, [])

  const handleUpdateProfileMenu = () => {
    navigate('/viewProfile')
  }

  const handleUpdateRequiredOtp = () => {
    navigate('/updateOtp')
  }

  const handlechangePasswordMenu = () => {
    navigate('/changePassword')
  }

  const handleLogOut = () => {
    if (userServiceOther.userValue != null) {
      userServiceOther.logout()
      localStorage.removeItem('user')
      localStorage.removeItem('refreshToken')
      localStorage.removeItem('token')
      navigate('/')
    }
  }

  useEffect(() => {
    if (userServiceOther.userValue && user === null) {
      navigate('/')
    }
    if (!auth) {
      userServiceOther.logout()
    }
  }, [userServiceOther.userValue])

  return (
    <>
      <Box sx={{ display: 'flex' }}>
        <CssBaseline />
        <AppBar position="absolute" open={open}>
          <Toolbar
            sx={{
              pr: '24px',
            }}
          >
            <IconButton
              edge="start"
              color="inherit"
              aria-label="open drawer"
              onClick={toggleDrawer}
              sx={{
                marginRight: '36px',
                ...(open && { display: 'none' }),
              }}
            >
              <MenuIcon />
            </IconButton>
            <Typography
              component="h1"
              variant="h6"
              color="inherit"
              noWrap
              sx={{ flexGrow: 1 }}
              onClick={() => navigate('/home')}
            >
              SMS-System
            </Typography>

            <div className="pull-right">
              <Popover
                overlayStyle={{
                  width: '20vw',
                }}
                trigger="hover"
                content={content}
                className="userRoleList"
              >
                <Button>
                  <Typography sx={{ flexGrow: 1 }}>Your Roles</Typography>
                </Button>
              </Popover>
              <IconButton
                size="large"
                aria-label="show 4 new mails"
                color="primary"
              >
                <Badge
                  ref={anchorRef}
                  id="composition-button"
                  aria-controls={openDropDown ? 'composition-menu' : undefined}
                  aria-expanded={openDropDown ? 'true' : undefined}
                  aria-haspopup="true"
                  onClick={() => navigate('/viewnotificationIndex')}
                  badgeContent={props.notificationState.length}
                  color="secondary"
                >
                  <NotificationsIcon />
                </Badge>
              </IconButton>

              <Tooltip title="Open settings">
                <IconButton onClick={handleOpenUserMenu} sx={{ p: 1 }}>
                  {user.userPhoto.filePath != undefined && (
                    <Avatar
                      src={
                        appUrl +
                        `UserAccounts/download-profile-photo?filePath=${user.userPhoto.filePath}`
                      }
                      className="profilepagephoto"
                    ></Avatar>
                  )}
                  {user.userPhoto.filePath == undefined && (
                    <Avatar className="profilepagephoto"></Avatar>
                  )}

                  <Divider />
                  <Badge
                    badgeContent={user ? `${user.title}.${user.firstName}` : ''}
                    color="secondary"
                  ></Badge>
                </IconButton>
              </Tooltip>
              <Button className="border-0" id="root-for-translation"></Button>
              <Menu
                sx={{ mt: '45px' }}
                id="menu-appbar"
                anchorEl={anchorElUser}
                anchorOrigin={{
                  vertical: 'top',
                  horizontal: 'right',
                }}
                transformOrigin={{
                  vertical: 'top',
                  horizontal: 'right',
                }}
                open={Boolean(anchorElUser)}
                onClose={handleCloseUserMenu}
                className="listProfile"
              >
                <MenuItem>
                  <Typography
                    textAlign="center"
                    onClick={handleUpdateProfileMenu}
                  >
                    Profile
                  </Typography>
                </MenuItem>
                {/* <MenuItem
                  key="changePassword"
                  onClick={handlechangePasswordMenu}
                >
                  <Typography textAlign="center">Change Password</Typography>
                </MenuItem>
                <MenuItem key="updateOtp" onClick={handleUpdateRequiredOtp}>
                  <Typography textAlign="center">
                    Two Ways Factor Authentication
                  </Typography>
                </MenuItem> */}
                <MenuItem key="logOut" onClick={handleLogOut}>
                  <Typography textAlign="center">Logout</Typography>
                </MenuItem>
              </Menu>
            </div>
          </Toolbar>
        </AppBar>

        <Drawer variant="permanent" open={open}>
          <Toolbar
            sx={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'flex-end',
              px: [1],
            }}
          >
            <Typography
              component="h1"
              variant="h6"
              color="inherit"
              noWrap
              sx={{ flexGrow: 1 }}
            >
              KDH Engineering PLC
            </Typography>
            <IconButton onClick={toggleDrawer}>
              <ChevronLeftIcon />
            </IconButton>
          </Toolbar>

          <Divider />
          <Sidebar isOpen={open} setIsOpen={setOpen} />
        </Drawer>

        <Box
          component="main"
          sx={{
            backgroundColor: (theme) =>
              theme.palette.mode === 'light'
                ? theme.palette.grey[100]
                : theme.palette.grey[900],
            flexGrow: 1,
            height: '100vh',
            overflow: 'auto',
          }}
        >
          <Toolbar />
          <Outlet />
          <main className="childholder">{props.children}</main>
        </Box>
      </Box>
    </>
  )
}

const mapStateToProps = (state: any) => ({
  userAccountState: state.AUTHENTICATION_REDUCER.userAccountState,
  userState: state.ROLE_MANAGEMENT_REDUCER.userState,
  notificationdeleteState: state.NOTIFICATION_REDUCER.notificationdeleteState,
  notificationState: state.NOTIFICATION_REDUCER.notificationState,
})

const mapActionToProps = {
  clearAlerts: alertActions.clear,
  fetchByUserAccoutId: actionCreators.fetchById,
  fetchNotification: actionNotifcation.fetchAll,
  deleteNotification: actionNotifcation.DeleteSelected,
}

export default connect(mapStateToProps, mapActionToProps)(Topbar as any)
