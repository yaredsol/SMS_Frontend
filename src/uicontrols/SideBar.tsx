import * as React from 'react'
import List from '@mui/material/List'
import ListItem from '@mui/material/ListItem'
import ListItemIcon from '@mui/material/ListItemIcon'
import ListItemText from '@mui/material/ListItemText'
import Divider from '@mui/material/Divider'
import Collapse from '@mui/material/Collapse'
import { Link, Outlet } from 'react-router-dom'
import IconExpandLess from '@mui/icons-material/ExpandLess'
import IconExpandMore from '@mui/icons-material/ExpandMore'
import IconDashboard from '@mui/icons-material/Dashboard'
import { userService } from '../shared/auth/user-services'
import SettingsSuggestIcon from '@mui/icons-material/SettingsSuggest'
import ApartmentIcon from '@mui/icons-material/Apartment'
import GradingIcon from '@mui/icons-material/Grading'
import EngineeringIcon from '@mui/icons-material/Engineering'
import BeenhereIcon from '@mui/icons-material/Beenhere'
import AutoAwesomeMosaicIcon from '@mui/icons-material/AutoAwesomeMosaic'
import PersonIcon from '@mui/icons-material/Person'
interface SidebarProps {
  isOpen: boolean
  setIsOpen: React.Dispatch<React.SetStateAction<boolean>>
}

const Sidebar: React.FC<SidebarProps> = ({ isOpen, setIsOpen }) => {
  const [open, setOpen] = React.useState(false)
  const [opena, setOpena] = React.useState(false)
  const [openb, setOpenb] = React.useState(false)
  const [openc, setOpenc] = React.useState(false)
  const [opend, setOpend] = React.useState(false)
  const [opene, setOpene] = React.useState(false)
  const [openf, setOpenf] = React.useState(false)
  const [openg, setOpeng] = React.useState(false)
  const [openh, setOpenh] = React.useState(false)
  const [openi, setOpeni] = React.useState(false)
  const [openj, setOpenj] = React.useState(false)
  const [openk, setOpenk] = React.useState(false)
  const [openl, setOpenl] = React.useState(false)
  const [openm, setOpenm] = React.useState(false)
  const [openn, setOpenn] = React.useState(false)
  const [openo, setOpeno] = React.useState(false)
  const [openp, setOpenp] = React.useState(false)
  const [openq, setOpenq] = React.useState(false)
  const [openr, setOpenr] = React.useState(false)
  const [opens, setOpens] = React.useState(false)
  const [openv, setOpenv] = React.useState(false)
  const [openx, setOpenx] = React.useState(false)
  const [openz, setOpenz] = React.useState(false)

  const [visibleMenus, setVisibleMenus] = React.useState<any[]>([])
  let foundRole: any
  const userRole = localStorage.getItem('user')
  const data: any = userRole != null ? JSON.parse(userRole) : undefined

  const user = userService.currentRole
  let passedUser = undefined

  if (user)
    passedUser =
      user.userPermissions[0].userPermissionCategoryLists[0].permission
  React.useEffect(() => {
    if (foundRole) setVisibleMenus(foundRole.menu)
  }, [foundRole])

  function handleClick() {
    setOpen(!open)
  }
  function handleClickc() {
    setOpenc(!openc)
  }
  function handleClicke() {
    setOpene(!opene)
  }
  function handleClickf() {
    setOpenf(!openf)
  }
  function handleClickg() {
    setOpeng(!openg)
  }
  function handleClickh() {
    setOpenh(!openh)
  }
  function handleClicki() {
    setOpeni(!openi)
  }

  React.useEffect(() => {
    setOpen(false)
    setOpena(false)
    setOpenb(false)
    setOpenc(false)
    setOpend(false)
    setOpene(false)
    setOpenf(false)
    setOpeng(false)
    setOpenh(false)
    setOpeni(false)
    setOpenj(false)
    setOpenk(false)
    setOpenl(false)
    setOpenm(false)
    setOpenn(false)
    setOpeno(false)
    setOpenp(false)
    setOpenq(false)
    setOpenr(false)
    setOpens(false)
    setOpenv(false)
    setOpenx(false)
    setOpenz(false)
  }, [isOpen])

  const drower: any = []

  for (
    let index = 0;
    index < user.userPermissions[0].userPermissionCategoryLists.length;
    index++
  ) {
    const element = user.userPermissions[0].userPermissionCategoryLists[index]
    drower.push(
      <List component="nav" className="appMenu" disablePadding>
        <>
          {(function () {
            if (element.permissionCategory.match('User Management')) {
              return (
                <div>
                  <ListItem onClick={handleClick} className="menuItem">
                    <ListItemIcon className="menuItemIcon">
                      <EngineeringIcon />
                    </ListItemIcon>
                    <ListItemText
                      key={element.permissionCategory}
                      primary={element.permissionCategory}
                    />
                    {open ? <IconExpandLess /> : <IconExpandMore />}
                  </ListItem>

                  {element.permissionCategory.match('User Management') && (
                    <>
                      {element.permission.map(
                        (element: any) =>
                          element.actionName == 'View' &&
                          element.isMenu == true && (
                            <Collapse in={open} timeout="auto" unmountOnExit>
                              <Divider />
                              <List component="div" disablePadding>
                                <ListItem
                                  component={Link}
                                  to={`/view` + element.routingController}
                                  className="menuItem"
                                >
                                  <ListItemText
                                    inset
                                    primary={element.displayController}
                                  />
                                </ListItem>
                              </List>
                            </Collapse>
                          )
                      )}
                    </>
                  )}
                </div>
              )
            }
          })()}

          {(function () {
            if (element.permissionCategory.match('Setting')) {
              return (
                <div>
                  <ListItem onClick={handleClickc} className="menuItem">
                    <ListItemIcon className="menuItemIcon">
                      <SettingsSuggestIcon />
                    </ListItemIcon>
                    <ListItemText
                      key={element.permissionCategory}
                      primary={element.permissionCategory}
                    />
                    {openc ? <IconExpandLess /> : <IconExpandMore />}
                  </ListItem>

                  {element.permissionCategory.match('Setting') && (
                    <>
                      {element.permission.map(
                        (element: any) =>
                          element.actionName == 'View' &&
                          element.isMenu == true && (
                            <Collapse in={openc} timeout="auto" unmountOnExit>
                              <Divider />
                              <List component="div" disablePadding>
                                <ListItem
                                  component={Link}
                                  to={`/view` + element.routingController}
                                  className="menuItem"
                                >
                                  <ListItemText
                                    inset
                                    primary={element.displayController}
                                  />
                                </ListItem>
                              </List>
                            </Collapse>
                          )
                      )}
                    </>
                  )}
                </div>
              )
            }
          })()}

          {(function () {
            if (element.permissionCategory.match('Stock')) {
              return (
                <div>
                  <ListItem onClick={handleClicke} className="menuItem">
                    <ListItemIcon className="menuItemIcon">
                      <GradingIcon />
                    </ListItemIcon>
                    <ListItemText
                      key={element.permissionCategory}
                      primary={element.permissionCategory}
                    />
                    {opene ? <IconExpandLess /> : <IconExpandMore />}
                  </ListItem>

                  {element.permissionCategory.match('Stock') && (
                    <>
                      {element.permission.map(
                        (element: any) =>
                          element.actionName == 'View' &&
                          element.isMenu == true && (
                            <Collapse in={opene} timeout="auto" unmountOnExit>
                              <Divider />
                              <List component="div" disablePadding>
                                <ListItem
                                  component={Link}
                                  to={`/view` + element.routingController}
                                  className="menuItem"
                                >
                                  <ListItemText
                                    inset
                                    primary={element.displayController}
                                  />
                                </ListItem>
                              </List>
                            </Collapse>
                          )
                      )}
                    </>
                  )}
                </div>
              )
            }
          })()}

          {(function () {
            if (element.permissionCategory.match('Client')) {
              return (
                <div>
                  <ListItem onClick={handleClickf} className="menuItem">
                    <ListItemIcon className="menuItemIcon">
                      <PersonIcon />
                    </ListItemIcon>
                    <ListItemText
                      key={element.permissionCategory}
                      primary={element.permissionCategory}
                    />
                    {openf ? <IconExpandLess /> : <IconExpandMore />}
                  </ListItem>

                  {element.permissionCategory.match('Client') && (
                    <>
                      {element.permission.map(
                        (element: any) =>
                          element.actionName == 'View' &&
                          element.isMenu == true && (
                            <Collapse in={openf} timeout="auto" unmountOnExit>
                              <Divider />
                              <List component="div" disablePadding>
                                <ListItem
                                  component={Link}
                                  to={`/view` + element.routingController}
                                  className="menuItem"
                                >
                                  <ListItemText
                                    inset
                                    primary={element.displayController}
                                  />
                                </ListItem>
                              </List>
                            </Collapse>
                          )
                      )}
                    </>
                  )}
                </div>
              )
            }
          })()}

          {(function () {
            if (element.permissionCategory.match('Consignor')) {
              return (
                <div>
                  <ListItem onClick={handleClickg} className="menuItem">
                    <ListItemIcon className="menuItemIcon">
                      <BeenhereIcon />
                    </ListItemIcon>
                    <ListItemText
                      key={element.permissionCategory}
                      primary={element.permissionCategory}
                    />
                    {openg ? <IconExpandLess /> : <IconExpandMore />}
                  </ListItem>

                  {element.permissionCategory.match('Consignor') && (
                    <>
                      {element.permission.map(
                        (element: any) =>
                          element.actionName == 'View' &&
                          element.isMenu == true && (
                            <Collapse in={openg} timeout="auto" unmountOnExit>
                              <Divider />
                              <List component="div" disablePadding>
                                <ListItem
                                  component={Link}
                                  to={`/view` + element.routingController}
                                  className="menuItem"
                                >
                                  <ListItemText
                                    inset
                                    primary={element.displayController}
                                  />
                                </ListItem>
                              </List>
                            </Collapse>
                          )
                      )}
                    </>
                  )}
                </div>
              )
            }
          })()}

          {(function () {
            if (element.permissionCategory.match('Project')) {
              return (
                <div>
                  <ListItem onClick={handleClickh} className="menuItem">
                    <ListItemIcon className="menuItemIcon">
                      <AutoAwesomeMosaicIcon />
                    </ListItemIcon>
                    <ListItemText
                      key={element.permissionCategory}
                      primary={element.permissionCategory}
                    />
                    {openh ? <IconExpandLess /> : <IconExpandMore />}
                  </ListItem>

                  {element.permissionCategory.match('Project') && (
                    <>
                      {element.permission.map(
                        (element: any) =>
                          element.actionName == 'View' &&
                          element.isMenu == true && (
                            <Collapse in={openh} timeout="auto" unmountOnExit>
                              <Divider />
                              <List component="div" disablePadding>
                                <ListItem
                                  component={Link}
                                  to={`/view` + element.routingController}
                                  className="menuItem"
                                >
                                  <ListItemText
                                    inset
                                    primary={element.displayController}
                                  />
                                </ListItem>
                              </List>
                            </Collapse>
                          )
                      )}
                    </>
                  )}
                </div>
              )
            }
          })()}

          {(function () {
            if (element.permissionCategory.match('Fixed Item')) {
              return (
                <div>
                  <ListItem onClick={handleClicki} className="menuItem">
                    <ListItemIcon className="menuItemIcon">
                      <ApartmentIcon />
                    </ListItemIcon>
                    <ListItemText
                      key={element.permissionCategory}
                      primary={element.permissionCategory}
                    />
                    {openi ? <IconExpandLess /> : <IconExpandMore />}
                  </ListItem>

                  {element.permissionCategory.match('Fixed Item') && (
                    <>
                      {element.permission.map(
                        (element: any) =>
                          // element.isMenu == true && (
                          element.actionName == 'View' &&
                          element.isMenu == true && (
                            <Collapse in={openi} timeout="auto" unmountOnExit>
                              <Divider />
                              <List component="div" disablePadding>
                                <ListItem
                                  component={Link}
                                  to={`/view` + element.routingController}
                                  className="menuItem"
                                >
                                  <ListItemText
                                    inset
                                    primary={element.displayController}
                                  />
                                </ListItem>
                              </List>
                            </Collapse>
                          )
                        // )
                      )}
                    </>
                  )}
                </div>
              )
            }
          })()}
        </>
      </List>
    )
  }

  return (
    <div>
      <ListItem component={Link} to="/home" className="menuItem">
        <ListItemIcon className="menuItemIcon">
          <IconDashboard />
        </ListItemIcon>
        <ListItemText primary="Dashboard" />
      </ListItem>

      {drower}
    </div>
  )
}

export default Sidebar
