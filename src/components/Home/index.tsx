import React, { useEffect, useState } from 'react';
import { Button, Card, Carousel, Col, Divider, Row } from 'antd';
import { Typographyhside, Typographyhslide } from "../../uicontrols/Typography";
import SliderOne from '../../asset/resource/Countdown 7 days.png';
import SliderTwo from '../../asset/resource/PRE - SESSION BANNER.png';
import './home.css';
import { Link, useNavigate } from 'react-router-dom';
import { appUrl } from '../../AppURI';
import axios from 'axios';
import { userService } from '../../auth/user-services';
import FileOpenIcon from "@mui/icons-material/FileOpen";
import { Document, Page } from 'react-pdf';
import { EyeOutlined } from '@ant-design/icons';
import { pdfjs } from 'react-pdf';
pdfjs.GlobalWorkerOptions.workerSrc = new URL(
    'pdfjs-dist/build/pdf.worker.min.js',
    import.meta.url
).toString();

const Home: React.FC = () => {

    const [sliderOption, setSliderOption] = useState<any>([]);
    const [newsOption, setNewsOption] = useState<any>([]);
    const [decisionOption, setDecisionOption] = useState<any>([]);
    const [pageContentOption, setPageContentOption] = useState<any>([]);
    const [numPages, setNumPages] = useState<number | null>(null);

    return (
        <><div className='slider-with-text'>
            <Row justify="center">
                <Col span={16}>

                </Col>
            </Row>
            <br />
            {/* News Section */}



        </div >
        </>
    );
};

export default Home;
