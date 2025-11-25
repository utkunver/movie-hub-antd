import React, {useEffect, useState} from 'react';
import {Layout, Row, Col, Alert, Spin, message} from "antd";
import {Content, Header} from "antd/es/layout/layout";
import "./HomePage.css"
import MovieCardItem from "../components/MovieCardItem.tsx";
import DetailModal from "../components/DetailModal.tsx";
import HeaderComponent from "../components/HeaderComponent.tsx";
import {useFetch} from "../hooks/useFetch.ts";
import {useSearchTermContext} from "../context/SearchTermContext.tsx";
import type {Movie, SearchResponse} from "../types/movie.ts";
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
        }, 500)
        return () => {
            clearTimeout(timeOut);
        }
    }, [searchTerm, setSearchTerm]);

    const {watchlist, addMovie, removeMovie} = useWatchlist();
    const onAddMovie = async (movie: Movie) => {
        console.log("movie: ", movie)
        const movieToSave: Movie = {
            id: movie.id,
            title: movie.title,
            poster_path: movie.poster_path,
            release_date: movie.release_date,
            vote_average: movie.vote_average,
            overview: movie.overview
        };

        await addMovie(movieToSave);
        message.success(`${movie.title} listeye eklendi!`);
    };

    const onRemoveMovie = async (id: number) => {
        await removeMovie(id);
        message.info("Film listeden çıkarıldı.");
    };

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
                <Row gutter={[16, 16]}>
                    {data && data.results.length > 0 && data.results.map((movie) => (
                        <Col span={4} key={movie.id}>
                            <MovieCardItem
                                movie={movie}
                                onAddMovie={onAddMovie}
                                isInWatchlist={watchlist.some(item => item.id === movie.id)}
                                onRemoveMovie={onRemoveMovie}
                            />
                        </Col>
                    ))}
                </Row>
                {data && data.results.length == 0 &&
                    (<Alert message="Aranan Film Bulunamadı." type="error"/>)
                }
                {selectedMovieId &&
                    <DetailModal
                        isInWatchlist={watchlist.some(item => item.id === parseInt(selectedMovieId))}
                        onRemoveMovie={onRemoveMovie}
                        onAddMovie={onAddMovie}
                    />
                }

            </Content>
            <Layout.Footer className={"custom-minimized-footer"}>
                Pınar Ünver Film Arama Motoru ©2025
            </Layout.Footer>
        </Layout>
    );
};

export default HomePage;