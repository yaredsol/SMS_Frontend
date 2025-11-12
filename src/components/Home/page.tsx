import React from 'react';
import { Menu, Dropdown, Row, Col } from 'antd';
import { DownOutlined } from '@ant-design/icons';
import './MainPage.css';
import image from '../../asset/resource/achpr-bullding (1).jpg';
const page: React.FC = () => {
    const structureMenu = (
        <Menu>
            <Row>
                <Col span={6}>
                    <div className="sidebar-content">
                        <img src={image} alt="Sidebar" className="sidebar-image" />
                        <h4 className="sidebar-text">The African Charter established the African Commission on Human and Peoples’
                            Rights. The Commission was inaugurated on 2 November 1987 in Addis Ababa, Ethiopia. The Commission’s
                            Secretariat has subsequently been located in Banjul, The Gambia.</h4>
                    </div>
                </Col>
                <Col span={18}>
                    <Menu.Item key="structure" disabled>
                        <b>SMS Structure</b>
                    </Menu.Item>
                    <Menu.Divider />

                    <Row gutter={16} style={{ padding: '10px' }}>
                        <Col span={8}>
                            <div className="menu-section">
                                <h4>Overview</h4>
                                <p>The Commission consists of 11 members elected by the AU Assembly.</p>
                            </div>
                        </Col>
                        <Col span={8}>
                            <div className="menu-section">
                                <h4>Bureau</h4>
                                <p>The Chairperson and Vice-Chairperson of ACHPR.</p>
                            </div>
                        </Col>
                    </Row>

                    <Menu.Divider />

                    <Row gutter={16} style={{ padding: '10px' }}>
                        <Col span={12}>
                            <div className="menu-section">
                                <h4>Current Commissioners</h4>
                                <Menu.SubMenu title="Details">
                                    <Menu.Item key="ngos">NGOs</Menu.Item>
                                    <Menu.Item key="pastCommissioners">Past Commissioners</Menu.Item>
                                </Menu.SubMenu>
                            </div>
                        </Col>
                    </Row>

                    <Menu.Divider />

                    <Row gutter={16} style={{ padding: '10px' }}>
                        <Col span={8}>
                            <div className="menu-section">
                                <h4>Commissioners</h4>
                                <p>Details about the current members of the ACHPR.</p>
                            </div>
                        </Col>
                        <Col span={12}>
                            <div className="menu-section">
                                <h4>Secretariat</h4>
                                <p>Info & Doc. Centre</p>
                            </div>
                        </Col>
                    </Row>
                </Col>
                <Col>
                    <Row></Row>
                </Col>
            </Row>
        </Menu>

    );

    return (
        <Menu mode="horizontal" style={{ lineHeight: '64px' }}>
            <Menu.Item key="home">
                Home
            </Menu.Item>
            <Dropdown overlay={structureMenu} trigger={['hover']}>
                <Menu.Item key="structure">
                    Structure
                    <DownOutlined />
                </Menu.Item>
            </Dropdown>
            <Menu.Item key="sessions">Sessions</Menu.Item>
            <Menu.Item key="specialMechanisms">Special Mechanisms</Menu.Item>
            <Menu.Item key="communications">Communications</Menu.Item>
            <Menu.Item key="states">States</Menu.Item>
            <Menu.Item key="newsMedia">News & Media</Menu.Item>
            <Menu.Item key="resources">Resources</Menu.Item>
        </Menu>
    );
};

export default page;