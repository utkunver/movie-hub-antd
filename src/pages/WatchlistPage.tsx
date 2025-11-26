import React, {useEffect, useState} from 'react';
import {Col, Layout, message, Row} from "antd";
import {Content, Header} from "antd/es/layout/layout";
import HeaderComponent from "../components/HeaderComponent.tsx";
import {useWatchlist} from "../context/WatchlistContext.tsx";
import MovieCardItem from "../components/MovieCardItem.tsx";
import DetailModal from "../components/DetailModal.tsx";
import {useDetailModal} from "../context/ModalContext.tsx";
import {useFilterSort} from "../context/FilterSortContext.tsx";

const WatchlistPage: React.FC = () => {
    const {watchlist, removeMovie, toggleWatched} = useWatchlist();
    const {selectedMovieId, closeModal} = useDetailModal();
    const {filter, sort} = useFilterSort();
    const [filteredList, setFilteredList] = useState(watchlist);
    useEffect(() => {
        let results = [...watchlist];
        if (filter !== 'all') {
            results = results.filter(movie => {
                return filter === 'watched' ? movie.isWatched : !movie.isWatched;
            });
        }

        results.sort((a, b) => {
            if (sort === 'date') {
                return new Date(b.addedAt).getTime() - new Date(a.addedAt).getTime();
            }
            if (sort === 'sortdec') {
                return b.vote_average - a.vote_average;
            }
            if (sort === 'sort') {
                return a.vote_average - b.vote_average;
            }
            return 0;
        });

        setFilteredList(results);

    }, [watchlist, filter, sort]);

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
                <h1>İzleme Listesi</h1>
                <Row gutter={[16, 16]} justify="center">
                    {filteredList && filteredList.length > 0 && filteredList.map((movie) => (
                        <Col span={4} key={movie.id}
                             xs={24}  // Mobil: 1 kart (tam genişlik)
                             sm={12}  // Tablet (Küçük): 2 kart
                             md={8}   // Tablet (Büyük): 3 kart
                             lg={6}   // Laptop: 4 kart
                             xl={4}   // Büyük Ekran: 6 kart
                             style={{display: 'flex', justifyContent: 'center'}}
                        >
                            <MovieCardItem
                                movie={movie}
                                isInWatchlist={filteredList.some(item => item.id === movie.id)}
                                onRemoveMovie={onRemoveMovie}
                                toggleWatched={toggleWatched}
                            />
                        </Col>
                    ))}
                    {selectedMovieId && <DetailModal/>}
                </Row>
            </Content>
            <Layout.Footer className={"custom-minimized-footer"}>
                Pınar Ünver Film Arama Motoru ©2023
            </Layout.Footer>
        </Layout>
    );
};

export default WatchlistPage;