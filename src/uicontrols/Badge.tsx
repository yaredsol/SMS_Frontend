import * as React from 'react'
import Badge from '@mui/material/Badge'
import MailIcon from '@mui/icons-material/Mail'
import Menu from '@mui/material/Menu'
import MenuItem from '@mui/material/MenuItem'
import Typography from '@mui/material/Typography'

interface BadgeProps {
  data: { id: number; information: string }[]
  icon?: React.ReactNode
}

export const Badges: React.FC<BadgeProps> = ({ data, icon }) => {
  const [anchorElUser, setAnchorElUser] = React.useState<null | HTMLElement>(
    null
  )
  const handleOpenUserMenu = (event: React.MouseEvent<HTMLElement>) => {
    setAnchorElUser(event.currentTarget)
  }
  const handleCloseUserMenu = () => {
    setAnchorElUser(null)
  }
  return (
    <div className="badge">
      <Badge
        badgeContent={data.length}
        color="primary"
        onClick={handleOpenUserMenu}
        sx={{ p: 0 }}
      >
        {icon}
      </Badge>
      <Menu
        sx={{ mt: '45px' }}
        id="menu-appbar"
        anchorEl={anchorElUser}
        anchorOrigin={{
          vertical: 'top',
          horizontal: 'left',
        }}
        keepMounted
        transformOrigin={{
          vertical: 'top',
          horizontal: 'left',
        }}
        open={Boolean(anchorElUser)}
        onClose={handleCloseUserMenu}
      >
        {data.map((data) => (
          <MenuItem key={data.id} onClick={handleCloseUserMenu}>
            <Typography textAlign="center">{data.information}</Typography>
          </MenuItem>
        ))}
      </Menu>
    </div>
  )
}
