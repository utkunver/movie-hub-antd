import React from 'react';
import {Alert, Button, Col, Modal, Row, Space, Spin, Tag} from "antd"; // message eklendi
import {LoadingOutlined, MinusOutlined, PlusOutlined} from "@ant-design/icons";
import notFoundPoster from "../assets/not_found_poster.png";
import {useFetch} from "../hooks/useFetch.ts";
import type {MovieCredits, MovieDetail, Movie} from "../types/movie.ts"; // Movie tipi eklendi
import SureGosterici from "./convertToMovieTime.tsx";
import {useDetailModal} from "../context/ModalContext.tsx";

interface DetailModalProps {
    onAddMovie?: (movie: Movie) => void;
    onRemoveMovie: (id: number) => void;
    isInWatchlist: boolean
}

const BASE_IMG_URL = 'https://image.tmdb.org/t/p/w300';
const DetailModal: React.FC<DetailModalProps> = ({
                                                     onAddMovie,
                                                     onRemoveMovie,
                                                     isInWatchlist
                                                 }) => {

    const {isOpen, selectedMovieId, closeModal} = useDetailModal();
    const {data: movieDetail, isLoading: isLoadingDetail, error: detailError} = useFetch<MovieDetail>(
        selectedMovieId ? `/movie/${selectedMovieId}` : '',
        {language: 'tr-TR'}
    );

    const {data: movieCredits, isLoading: isLoadingCredits, error: creditsError} = useFetch<MovieCredits>(
        selectedMovieId ? `/movie/${selectedMovieId}/credits` : '',
        {language: 'tr-TR'}
    );

    const REGION_CODE = 'TR';
    const {data: watchProviders} = useFetch<{ results: { [key: string]: any } }>(
        selectedMovieId ? `/movie/${selectedMovieId}/watch/providers` : '',
        {}
    );

    // --- Data Parsing ---
    const trProviders = watchProviders?.results[REGION_CODE];
    const streamingServices = trProviders?.flatrate || [];
    const director = movieCredits?.crew.find(member => member.job === 'Director');
    const topCast = movieCredits?.cast.slice(0, 5);

    if (isLoadingDetail || isLoadingCredits) {
        return <Spin style={{
            height: "30vh",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
        }} indicator={<LoadingOutlined spin/>}/>
    }

    if (detailError || creditsError) {
        return <Alert message="Hata: Film detayları yüklenemedi." type="error"/>
    }

    if (!movieDetail) {
        return <Alert message="Film Detayları Bulunamadı." type="error"/>
    }

    // --- 5. Footer'ı Dinamik Yap ---
    const customFooter = (
        <Space size="middle">
            {/* Film listede YOKSA -> Ekle Butonunu Göster */}
            {!isInWatchlist && onAddMovie && (
                <Button
                    key="add"
                    type="primary"
                    icon={<PlusOutlined/>}
                    onClick={() => onAddMovie(movieDetail)} // Fonksiyonu bağladık
                    style={{backgroundColor: '#4caf50', borderColor: '#4caf50'}}
                >
                    İzleme Listesine Ekle
                </Button>
            )}

            {/* Film listede VARSA -> Çıkar Butonunu Göster */}
            {isInWatchlist && (
                <Button
                    key="remove"
                    type="primary"
                    danger // Antd danger prop'u kırmızı yapar
                    icon={<MinusOutlined/>}
                    onClick={() => onRemoveMovie(movieDetail?.id)} // Fonksiyonu bağladık
                >
                    Listeden Çıkar
                </Button>
            )}
        </Space>
    );

    return (
        <>
            <Modal
                closable={{'aria-label': 'Custom Close Button'}}
                open={isOpen}
                footer={customFooter} // Dinamik footer'ı kullan
                onCancel={closeModal}
                width={1100}
            >
                <Row gutter={[20, 16]}>
                    <Col span={8}>
                        <img
                            src={movieDetail.poster_path
                                ? `${BASE_IMG_URL}${movieDetail.poster_path}`
                                : notFoundPoster}
                            alt={movieDetail.title}
                            style={{
                                maxWidth: "100%",
                                height: "auto",
                                display: "block",
                                borderRadius: "8px"
                            }}
                        />
                    </Col>
                    <Col span={16}>
                        <Row gutter={[16, 16]}>
                            <Col span={24}>
                                <h1 style={{margin: '0 0 10px 0'}}>
                                    {movieDetail.title}
                                </h1>
                                <p style={{fontStyle: 'italic', color: '#777'}}>{movieDetail.tagline}</p>
                            </Col>
                        </Row>
                        <Row gutter={[16, 16]}>
                            <Col span={24}>
                                <h2 style={{
                                    marginTop: '10px',
                                    borderBottom: '1px solid #eee',
                                    paddingBottom: '5px'
                                }}>Özet</h2>
                                <p>{movieDetail.overview || "Bu film için özet bulunmamaktadır."}</p>
                            </Col>
                        </Row>
                        <Row gutter={[16, 16]}>
                            <Col span={24}>
                                {movieDetail.genres.map(g => (<Tag key={g.id}>{g.name}</Tag>))}
                                <strong style={{color: '#999', fontSize: '1em', padding: "10px"}}>
                                    IMDb {movieDetail.vote_average.toFixed(1)}/10
                                </strong>
                                <strong style={{color: '#999', fontSize: '1em', padding: "10px"}}>
                                    <SureGosterici dakika={movieDetail.runtime}/>
                                </strong>
                                <strong style={{color: '#999', fontSize: '1em', padding: "10px"}}>
                                    {movieDetail.release_date}
                                </strong>
                            </Col>
                        </Row>
                        <Row gutter={[16, 16]}>
                            <Col span={24}>
                                <h3 style={{
                                    marginTop: '10px',
                                    borderBottom: '1px solid #eee',
                                    paddingBottom: '5px'
                                }}/>
                                <p><strong>Yönetmen: </strong>
                                    {director ? director.name : 'Bilinmiyor'}</p>
                                <p>
                                    <strong>Oyuncu
                                        Kadrosu: </strong>{topCast?.map(c => c.name).join(', ') || 'Bilgi Yok'}
                                </p>
                                {streamingServices.length > 0 && (<p><strong>Şimdi İzle </strong></p>)}
                                <Row>
                                    {streamingServices.length > 0 && (
                                        streamingServices.map((provider: any) => {
                                            return <Col key={provider.provider_id} span={2}>
                                                <a href={trProviders.link}
                                                   target="_blank"
                                                   rel="noopener noreferrer"
                                                >
                                                    <img
                                                        src={`https://image.tmdb.org/t/p/original/${provider.logo_path}`}
                                                        alt={provider.provider_name}
                                                        style={{
                                                            width: '40px',
                                                            height: '40px',
                                                            borderRadius: '20%',
                                                            marginRight: '10px',
                                                        }}
                                                    />
                                                </a>
                                            </Col>
                                        }))
                                    }
                                </Row>
                            </Col>
                        </Row>
                    </Col>
                </Row>
            </Modal>
        </>
    );
};

export default DetailModal;