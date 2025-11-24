import React from 'react';
import {Col, Layout, Row} from "antd";
import {Content, Header} from "antd/es/layout/layout";
import HeaderComponent from "../components/HeaderComponent.tsx";

const WatchlistPage: React.FC = () => {
    return (
        <Layout style={{minHeight: '100vh'}}>
            <Header className="header-with-svg-background">
                <HeaderComponent/>
            </Header>
            <Content style={{padding: '24px 50px'}}>
                <h1>Popüler Filmler</h1>
                <Row gutter={[16, 16]}>
                    <Col span={4}>
                        Movie Cardlar burada listelenecek.
                    </Col>
                </Row>
            </Content>
            <Layout.Footer className={"custom-minimized-footer"}>
                Pınar Ünver Film Arama Motoru ©2023
            </Layout.Footer>
        </Layout>
    );
};

export default WatchlistPage;