import React, { ReactNode } from "react";
import invalidLogo from "../../shared/UserPhotos/InvalidWatermark.png";
import './watermark.css'

type Props = {
    fontSize?: number;
    children: ReactNode;
};

const InvalidWatermark = ({ fontSize = 90, children }: Props) => {
    return (
        <div className="printable-area">
            <div className="invalid-watermark">
                <img src={invalidLogo} width={fontSize} alt="" />
            </div>
            {children}
        </div>
    );
};

export default InvalidWatermark;
