import React from 'react';
import {Button, Col, Form, Row, Select, Space} from "antd";
import Search from "antd/es/input/Search";
import {HeartOutlined, HomeOutlined, SearchOutlined,} from "@ant-design/icons";
import {useLocation, useNavigate} from "react-router-dom";
import {useSearchTermContext} from "../context/SearchTermContext.tsx";

const HeaderComponent: React.FC = () => {
    const [form] = Form.useForm();
    const navigate = useNavigate();
    const location = useLocation();
    const currentPath = location.pathname

    const {setSearchTerm} = useSearchTermContext()


    let homePageheader;
    let watchlsitPageheader;
    if (currentPath === "/") {
        homePageheader =
            <>
                <div className="header-nav-buttons">
                    <Space size="large">
                        <Button
                            type="text"
                            icon={<HeartOutlined/>}
                            onClick={() => navigate("/watchlist")}
                            className="nav-button"
                        >
                            İzleme Listesi
                        </Button>
                    </Space>
                </div>
                <Row gutter={[16, 16]}>
                    <Col span={24}>
                        <Search
                            placeholder="Ne aramıştınız?"
                            allowClear
                            enterButton={<SearchOutlined/>}
                            size="large"
                            onChange={(e) => setSearchTerm(e.target.value)}
                            style={{width: "70vh"}}
                            className="header-search-bar"
                        />
                    </Col>
                </Row>
            </>
    }
    if (currentPath === "/watchlist") {
        watchlsitPageheader = <>
            <div className="header-nav-buttons">
                <Space size="large">
                    <Button
                        type="text"
                        icon={<HomeOutlined/>}
                        onClick={() => {
                            setSearchTerm('')
                            navigate("/")
                        }}
                        className="nav-button"
                    >
                        Anasayfa
                    </Button>
                </Space>
            </div>
            <Form
                layout={"horizontal"}
                form={form}
                autoComplete="off"
                className={"header-search-bar"}
                style={{width: "80vh"}}
            >
                <Row gutter={[16, 16]} style={{width: '80vh', padding: "2px"}}>
                    <Col span={12}>
                        <Form.Item name="filter" label="Filtrele">
                            <Select
                                allowClear
                                placeholder="İzlenme Durumunu Seçiniz."
                                options={[
                                    {label: 'Hepsi', value: 'all'},
                                    {label: 'İzlenmiş', value: 'watched'},
                                    {label: 'İzlenmemiş', value: 'unwatched'},
                                ]}
                                style={{height: "4vh"}}
                            />
                        </Form.Item>

                    </Col>
                    <Col span={12}>
                        <Form.Item name="sort" label="Sırala">
                            <Select
                                allowClear
                                placeholder="Sıralama Durumunu Seçiniz."
                                options={[
                                    {label: 'Ekleme Tarihi (Önce En Yeni)', value: 'date'},
                                    {label: 'Puan (Önce En Yüksek)', value: 'sortdec'},
                                    {label: 'Puan (Önce En Düşük)', value: 'sort'},
                                ]}
                                style={{height: "4vh"}}
                            />
                        </Form.Item>

                    </Col>
                </Row>
            </Form>
        </>
    }

    return (
        <>
            {homePageheader}
            {watchlsitPageheader}
        </>
    );
};

export default HeaderComponent;