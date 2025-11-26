import React, {useEffect, useState} from 'react';
import {Layout, Row, Col, Alert, Spin} from "antd";
import {Content, Header} from "antd/es/layout/layout";
import "./HomePage.css"
import MovieCardItem from "../components/MovieCardItem.tsx";
import DetailModal from "../components/DetailModal.tsx";
import HeaderComponent from "../components/HeaderComponent.tsx";
import {useFetch} from "../hooks/useFetch.ts";
import {useSearchTermContext} from "../context/SearchTermContext.tsx";
import type {SearchResponse} from "../types/movie.ts";
import {LoadingOutlined} from "@ant-design/icons";
import {useWatchlist} from "../context/WatchlistContext.tsx";
import {useDetailModal} from "../context/ModalContext.tsx";

const HomePage: React.FC = () => {
    const {selectedMovieId} = useDetailModal();

    const [query, setQuery] = useState<string>("");
    const {searchTerm, setSearchTerm} = useSearchTermContext();
    const {data, isLoading, error} = useFetch<SearchResponse>(
        query ? "/search/movie" : '/movie/popular',
        {query: query, language: "tr-TR"}
    )

    useEffect(() => {
        const timeOut = setTimeout(() => {
            if (searchTerm.length > 2) {
                setQuery(searchTerm);
            } else if (searchTerm.length === 0) {
                setSearchTerm("");
                setQuery('')
            }
        }, 300)
        return () => {
            clearTimeout(timeOut);
        }
    }, [searchTerm, setSearchTerm]);

    const {watchlist, addMovie, removeMovie} = useWatchlist();

    return (
        <Layout style={{minHeight: '100vh'}}>
            <Header className="header-with-svg-background">
                <HeaderComponent/>
            </Header>
            <Content style={{padding: '24px 50px'}}>
                {searchTerm.length < 2 ? (
                    <h1>Popüler Filmler</h1>
                ) : (
                    <h1>Arama Sonuçları</h1>
                )}
                {isLoading && (
                    <Spin style={{
                        height: "30vh",
                        display: "flex",
                        justifyContent: "center",
                        alignItems: "center",
                    }} indicator={<LoadingOutlined spin/>}/>
                )}
                {error && (<Alert
                    message="Hata: API verisi yüklenemedi. Lütfen internet bağlantınızı veya API anahtarınızı kontrol edin."
                    type="error"/>)}

                {/* 🔥 Row'a justify="center" ekledik, kartlar azsa ortada dursun */}
                <Row gutter={[16, 24]} justify="center">
                    {data && data.results.length > 0 && data.results.map((movie) => (
                        <Col
                            key={movie.id}
                            // 🔥 RESPONSIVE AYARLAR BURADA
                            xs={24}  // Mobil: 1 kart (tam genişlik)
                            sm={12}  // Tablet (Küçük): 2 kart
                            md={8}   // Tablet (Büyük): 3 kart
                            lg={6}   // Laptop: 4 kart
                            xl={4}   // Büyük Ekran: 6 kart
                            style={{display: 'flex', justifyContent: 'center'}} // Kartı sütun içinde ortalar
                        >
                            <MovieCardItem
                                movie={movie}
                                onAddMovie={addMovie}
                                isInWatchlist={watchlist.some(item => item.id === movie.id)}
                                onRemoveMovie={removeMovie}
                            />
                        </Col>
                    ))}
                </Row>

                {data && data.results.length === 0 &&
                    (<Alert message="Aranan Film Bulunamadı." type="error"/>)
                }

                {/* 🔥 DetailModal artık Context kullandığı için props sildik */}
                {selectedMovieId && <DetailModal/>}

            </Content>
            <Layout.Footer className={"custom-minimized-footer"}>
                Pınar Ünver Film Arama Motoru ©2025
            </Layout.Footer>
        </Layout>
    );
};

export default HomePage;