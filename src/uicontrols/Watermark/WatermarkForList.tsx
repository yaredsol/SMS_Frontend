import React, { ReactNode } from 'react'
import logo from '../../shared/UserPhotos/KDHLogo.jpg'
import './watermarkForList.css'

type Props = {
  size?: number
  children: ReactNode
}

const WatermarkForList = ({ size = 90, children }: Props) => {
  return (
    <div className="printable-area">
      <div className="watermarkList">
        <img src={logo} width={size} alt="" />
      </div>
      {children}
    </div>
  )
}

export default WatermarkForList
