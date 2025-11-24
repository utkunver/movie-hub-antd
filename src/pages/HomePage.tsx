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

const HomePage: React.FC = () => {

    const [isDetailModalOpen, setDetailModalOpen] = useState(false);
    const [query, setQuery] = useState<string>("");
    const {searchTerm, setSearchTerm} = useSearchTermContext();
    const [selectedMovie, setSelectedMovie] = useState<string>("");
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

    const openDetailModal = (isOpen: boolean, id: string) => {
        setDetailModalOpen(isOpen);
        setSelectedMovie(id)
    }

    const onAddMovie = (id: string) => {
        console.log(id)
        setDetailModalOpen(true);
    }
    console.log("data: ", data)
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
                        <Col span={3} key={movie.id}>
                            <MovieCardItem
                                movie={movie}
                                onAddMovie={onAddMovie}
                                setIsDetailModalOpen={openDetailModal}/>
                        </Col>
                    ))}
                </Row>
                {data && data.results.length == 0 &&
                    (<Alert message="Aranan Film Bulunamadı." type="error"/>)
                }
                {isDetailModalOpen &&
                    <DetailModal
                        setIsModalOpen={setDetailModalOpen}
                        movieId={selectedMovie}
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