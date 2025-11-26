import React from 'react';
import {Alert, Button, Col, Modal, Row, Space, Spin, Tag} from "antd";
import {LoadingOutlined, MinusOutlined, PlusOutlined} from "@ant-design/icons";
import notFoundPoster from "../assets/not_found_poster.png";
import {useFetch} from "../hooks/useFetch.ts";
import type {MovieCredits, MovieDetail} from "../types/movie.ts";
import SureGosterici from "./convertToMovieTime.tsx";
import {useDetailModal} from "../context/ModalContext.tsx";
import {useWatchlist} from "../context/WatchlistContext.tsx";

const BASE_IMG_URL = 'https://image.tmdb.org/t/p/w300';

const DetailModal: React.FC = () => {
    const {isOpen, selectedMovieId, closeModal} = useDetailModal();
    const {watchlist, addMovie, removeMovie} = useWatchlist();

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

    if (!isOpen) return null;
    // --- Data Parsing ---
    const trProviders = watchProviders?.results[REGION_CODE];
    const streamingServices = trProviders?.flatrate || [];
    const director = movieCredits?.crew.find(member => member.job === 'Director');
    const topCast = movieCredits?.cast.slice(0, 5);

    // İzleme listesi durumunu hesapla
    const movieExistsInList = watchlist.some(item => item.id === parseInt(selectedMovieId!));

    // --- Loading & Error State ---
    if (isLoadingDetail || isLoadingCredits) {
        return (
            <Modal open={isOpen} footer={null} onCancel={closeModal} width={1100}>
                <Spin indicator={<LoadingOutlined spin/>}
                      style={{display: "block", textAlign: "center", padding: "50px 0"}}/>
            </Modal>
        );
    }

    if (detailError || creditsError) {
        return (
            <Modal open={isOpen} footer={null} onCancel={closeModal} width={1100}>
                <Alert message="Hata: Film detayları veya bilgileri yüklenemedi." type="error"/>
            </Modal>
        )
    }

    if (!movieDetail) {
        return (
            <Modal open={isOpen} footer={null} onCancel={closeModal} width={1100}>
                <Alert message="Film Detayları Bulunamadı." type="error"/>
            </Modal>
        )
    }

    // --- 5. Footer'ı Dinamik Yap ---
    const customFooter = (
        <Space size="middle">
            {/* Film listede YOKSA -> Ekle Butonunu Göster */}
            {!movieExistsInList && (
                <Button
                    key="add"
                    type="primary"
                    icon={<PlusOutlined/>}
                    onClick={() => addMovie(movieDetail)}
                    style={{backgroundColor: '#4caf50', borderColor: '#4caf50'}}
                >
                    İzleme Listesine Ekle
                </Button>
            )}

            {/* Film listede VARSA -> Çıkar Butonunu Göster */}
            {movieExistsInList && (
                <Button
                    key="remove"
                    type="primary"
                    danger
                    icon={<MinusOutlined/>}
                    onClick={() => removeMovie(movieDetail.id)}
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
                footer={customFooter}
                onCancel={closeModal}
                width={1100}
            >
                {/* ... (Modal içeriği aynı kalır) ... */}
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