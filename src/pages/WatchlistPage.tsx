import React from 'react';
import {Col, Layout, message, Row} from "antd";
import {Content, Header} from "antd/es/layout/layout";
import HeaderComponent from "../components/HeaderComponent.tsx";
import {useWatchlist} from "../context/WatchlistContext.tsx";
import MovieCardItem from "../components/MovieCardItem.tsx";
import DetailModal from "../components/DetailModal.tsx";
import {useDetailModal} from "../context/ModalContext.tsx";

const WatchlistPage: React.FC = () => {
    const {watchlist, removeMovie} = useWatchlist();
    const {selectedMovieId, closeModal} = useDetailModal();
    const onRemoveMovie = async (id: number) => {
        await removeMovie(id);
        message.info("Film listeden çıkarıldı.");
        closeModal();
    };

    return (
        <Layout style={{minHeight: '100vh'}}>
            <Header className="header-with-svg-background">
                <HeaderComponent/>
            </Header>
            <Content style={{padding: '24px 50px'}}>
                <h1>Popüler Filmler</h1>
                <Row gutter={[16, 16]}>
                    {watchlist && watchlist.length > 0 && watchlist.map((movie) => (
                        <Col span={4} key={movie.id}>
                            <MovieCardItem
                                movie={movie}
                                isInWatchlist={watchlist.some(item => item.id === movie.id)}
                                onRemoveMovie={onRemoveMovie}
                            />
                        </Col>
                    ))}
                    {selectedMovieId &&
                        <DetailModal
                            isInWatchlist={watchlist.some(item => item.id === parseInt(selectedMovieId))}
                            onRemoveMovie={onRemoveMovie}
                        />
                    }
                </Row>
            </Content>
            <Layout.Footer className={"custom-minimized-footer"}>
                Pınar Ünver Film Arama Motoru ©2023
            </Layout.Footer>
        </Layout>
    );
};

export default WatchlistPage;