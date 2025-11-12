import React, { ReactNode } from "react";
import logo from "../../shared/UserPhotos/achprlogoForDocuments.png";
import './watermarkForPortrait.css'

type Props = {
  size?: number;
  children: ReactNode;

};

const WatermarkForPortrait = ({ size = 10, children }: Props) => {
  return (
    <div className="printable-area">
      <div className="watermarkForPortrait">
        <img src={logo} width={size} alt="" />
      </div>
      {children}
    </div>
  );
};

export default WatermarkForPortrait;
