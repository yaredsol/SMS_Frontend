import React, { ReactNode } from "react";
import logo from "../../shared/UserPhotos/waterMarkforCertificate.png";
import './watermark.css'

type Props = {
  size?: number;
  children: ReactNode;
};

const CertficateWatermark = ({ size = 100, children }: Props) => {
  return (
    <div className="printable-area">
      <div className="watermarkCertificate">
        <img
          src={logo}
          style={{ height: `${size}px` }} // Adjust height here
          alt=""
        />
      </div>
      {children}
    </div>
  );
};

export default CertficateWatermark;
