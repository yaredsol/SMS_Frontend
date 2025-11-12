import React, { ReactNode } from 'react'
import logo from '../../shared/UserPhotos/KDHLogo.jpg'
import './watermark.css'

type Props = {
  size?: number
  children: ReactNode
}

const Watermark = ({ size = 10, children }: Props) => {
  return (
    <div className="printable-area">
      <div className="watermark">
        <img src={logo} width={size} alt="" />
      </div>
      {children}
    </div>
  )
}

export default Watermark
