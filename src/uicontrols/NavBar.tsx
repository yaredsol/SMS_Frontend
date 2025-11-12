import React, { useEffect, useState } from 'react'
import {
  makeStyles,
  useTheme,
  Theme,
  createStyles,
} from '@material-ui/core/styles'
import {
  AppBar,
  Toolbar,
  IconButton,
  Typography,
  useMediaQuery,
  Drawer,
  List,
  ListItem,
  ListItemText,
} from '@material-ui/core'
import MenuIcon from '@material-ui/icons/Menu'
import { Container } from '@mui/material'
import { Link } from 'react-router-dom'
import { userServiceOther } from '../_services'

const drawerWidth = 240

const useStyles = makeStyles((theme: Theme) =>
  createStyles({
    root: {
      flexGrow: 1,
    },
    appBar: {
      background: 'white',
      overflowX: 'auto',
    },
    menuButton: {
      marginRight: theme.spacing(1),
    },
    title: {
      flexGrow: 1,
      textAlign: 'left',
      fontSize: '16px',
      fontWeight: 'bold',
      whiteSpace: 'nowrap',
    },
    logo: {
      maxWidth: 60,
      marginRight: theme.spacing(2),
    },
    menu: {
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      height: '100%',
      '& a': {
        margin: theme.spacing(1),
        fontSize: '13px',
      },
    },
    drawer: {
      width: drawerWidth,
    },
    drawerPaper: {
      width: drawerWidth,
    },

    link: {
      color: '#333',
      padding: '.5rem .75rem',
      fontSize: '1rem',

      '&:hover': {
        backgroundColor: '#ae1f1d',
        color: 'white',
      },
    },
    menuLink: {
      '&>span': {
        fontSize: '14px',
      },
    },
  })
)

export default function Navbar() {
  const classes = useStyles()
  const theme = useTheme()
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'))
  const [menuOpen, setMenuOpen] = useState(false)

  const toggleMenu = () => {
    setMenuOpen(!menuOpen)
  }

  const menus: any = [{ label: 'Home', slug: '/' }]

  const menuItems = (
    <div className={classes.menu}>
      {menus.map((menuItem: any) => (
        <Link to={menuItem.slug} className={classes.link}>
          {menuItem.label}
        </Link>
      ))}
      {!userServiceOther.userValue ? (
        <Link to={'/'} className={classes.link}>
          Login
        </Link>
      ) : (
        <Link to={'/home'} className={classes.link}>
          Dashboard
        </Link>
      )}
    </div>
  )

  const drawer = (
    <div>
      <List>
        <ListItem button onClick={toggleMenu}>
          <ListItemText primary="Close Menu" /> X
        </ListItem>
        {menus.map((menuItem: any) => (
          <ListItem
            button
            onClick={toggleMenu}
            component={Link}
            to={menuItem.slug}
          >
            <ListItemText
              className={classes.menuLink}
              primary={menuItem.label}
            />
          </ListItem>
        ))}
        {!userServiceOther.userValue ? (
          <ListItem button onClick={toggleMenu} component={Link} to={'/'}>
            <ListItemText className={classes.menuLink} primary="Login" />
          </ListItem>
        ) : (
          <ListItem button onClick={toggleMenu} component={Link} to={'/home'}>
            <ListItemText className={classes.menuLink} primary="Dashboard" />
          </ListItem>
        )}
      </List>
    </div>
  )

  return (
    <div className={classes.root}>
      <AppBar position="static" className={classes.appBar}>
        <Container maxWidth="xl">
          <Toolbar>
            <Typography variant="h6" className={classes.title}>
              KDH Engineering PLC
            </Typography>
            {!isMobile && menuItems}
            {isMobile && (
              <IconButton
                edge="start"
                className={classes.menuButton}
                color="inherit"
                aria-label="menu"
                onClick={toggleMenu}
              >
                <MenuIcon />
              </IconButton>
            )}
          </Toolbar>
        </Container>
      </AppBar>
      {isMobile && (
        <Drawer
          className={classes.drawer}
          anchor="right"
          open={menuOpen}
          onClose={toggleMenu}
          classes={{
            paper: classes.drawerPaper,
          }}
        >
          {drawer}
        </Drawer>
      )}
    </div>
  )
}
