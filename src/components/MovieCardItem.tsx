import React from 'react';
import {Button, Card, Col, Row} from "antd";
import type {Movie, WatchlistItem} from "../types/movie.ts";
import notFoundPoster from "../assets/not_found_poster.png"
import {CheckOutlined, EyeOutlined, MinusOutlined, PlusOutlined} from "@ant-design/icons";
import {useDetailModal} from "../context/ModalContext.tsx";

const {Meta} = Card;

interface MovieCardItemProps {
    movie: Movie,
    onAddMovie?: (movie: Movie) => void,
    onRemoveMovie: (id: number) => void,
    isInWatchlist: boolean,
    toggleWatched?: (id: number) => void,
}

const BASE_IMG_URL = 'https://image.tmdb.org/t/p/w300';

const MovieCardItem: React.FC<MovieCardItemProps> = ({
                                                         movie,
                                                         onAddMovie,
                                                         isInWatchlist,
                                                         onRemoveMovie,
                                                         toggleWatched
                                                     }) => {
    const posterUrl = movie.poster_path
        ? `${BASE_IMG_URL}${movie.poster_path}`
        : notFoundPoster;
    const movieDescription = "IMDb: " + `${movie.vote_average.toFixed(1)}` + "/10"
    const {openModal} = useDetailModal(); // Hook'u kullan
    const isWatchlistItem = (m: Movie | WatchlistItem): m is WatchlistItem => {
        return (m as WatchlistItem).isWatched !== undefined;
    };
    const showWatchedButton = isInWatchlist && toggleWatched && isWatchlistItem(movie);
    const removeButtonSpan = showWatchedButton ? 12 : 24;
    const isMovieWatched = isWatchlistItem(movie) && movie.isWatched;

    const cardActions = (
        <div style={{padding: '0 8px'}}>
            <Row gutter={[8, 8]} justify="center">
                {isInWatchlist && (
                    <>
                        {showWatchedButton && (
                            <Col span={12}>
                                <Button
                                    key="isWatched"
                                    type={isMovieWatched ? 'primary' : 'default'} // İzlendiyse yeşil, yoksa varsayılan
                                    style={isMovieWatched ? {backgroundColor: '#52c41a', borderColor: '#52c41a'} : {}}
                                    icon={isMovieWatched ? <CheckOutlined/> :
                                        <EyeOutlined/>} // İzlendiyse Check, izlenmediyse Eye ikonu
                                    onClick={(e) => {
                                        e.stopPropagation();
                                        if (toggleWatched && isWatchlistItem(movie)) {
                                            toggleWatched(movie.id);
                                        }
                                    }}
                                >
                                    {isMovieWatched ? "İzlendi" : "İzlenecek"}
                                </Button>
                            </Col>)}

                        <Col span={removeButtonSpan}>
                            <Button
                                key="remove"
                                type="primary"
                                danger
                                icon={<MinusOutlined/>}
                                onClick={(e) => {
                                    e.stopPropagation();
                                    onRemoveMovie(movie.id);
                                }}
                                style={{width: '100%'}}
                            >
                                Listeden Çıkar
                            </Button>
                        </Col>
                    </>
                )}

                {!isInWatchlist && onAddMovie && (
                    <Col span={24}>
                        <Button
                            key="add"
                            type="primary"
                            icon={<PlusOutlined/>}
                            onClick={(e) => {
                                e.stopPropagation();
                                onAddMovie(movie);
                            }}
                            style={{
                                backgroundColor: '#4caf50',
                                borderColor: '#4caf50',
                                width: '100%'
                            }}
                        >
                            İzleme Listesine Ekle
                        </Button>
                    </Col>
                )}
            </Row>
        </div>
    )
    return (
        <Card
            hoverable
            style={{width: 250}}
            onClick={() => openModal(movie.id.toString())}
            cover={
                // 🔥 COVER PROP'U BURADA DÜZENLENİYOR
                <div style={{position: 'relative', width: '98%', height: '300px', margin: 'auto'}}>
                    <img
                        draggable={false}
                        alt={movie.title}
                        src={posterUrl}
                        style={{
                            width: '100%',
                            height: '100%',
                            objectFit: 'cover', // Resmin kutuyu doldurmasını sağlar
                            borderRadius: '8px',
                            boxShadow: '0 4px 10px rgba(0,0,0,0.2)',
                            // 🔥 İzlendiyse hafifçe karart
                            filter: isMovieWatched ? 'brightness(60%) grayscale(30%)' : 'none',
                            transition: 'filter 0.3s ease', // Geçiş efekti
                        }}
                    />
                    {/* 🔥 İzlendiyse "İzlendi" etiketi göster */}
                    {isMovieWatched && (
                        <div
                            style={{
                                position: 'absolute',
                                top: 0,
                                left: 0,
                                width: '100%',
                                height: '100%',
                                display: 'flex',
                                justifyContent: 'center',
                                alignItems: 'center',
                                backgroundColor: 'rgba(0, 0, 0, 0.4)', // Karartma efekti
                                borderRadius: '8px',
                                zIndex: 1, // Resmin üzerinde görünmesini sağlar
                                cursor: 'pointer', // Card'ın tıklama özelliğini korumak için
                            }}
                        >
                            <span
                                style={{
                                    color: 'white',
                                    // 🔥 Font boyutu 2em'den 1.5em'e düşürüldü
                                    fontSize: '4em',
                                    fontWeight: 'bold',
                                    textShadow: '2px 2px 4px rgba(0,0,0,0.7)',
                                    display: 'flex',
                                    alignItems: 'center',
                                    gap: '10px',
                                    // whiteSpace: 'nowrap', // 🔥 Metnin tek satırda kalmasını sağlar
                                    // 🔥 Burası KRİTİK: Çaprazlaştırma ve ortalama
                                    position: 'absolute', // Mutlak konumlandırma
                                    top: '50%', // Üstten %50
                                    left: '50%', // Soldan %50
                                    transform: 'translate(-50%, -50%) rotate(-45deg)', // 🔥 Merkeze taşı ve 45 derece döndür
                                    // rotate() değerini -30deg veya -60deg gibi değerlerle deneyebilirsiniz.
                                }}
                            >
                                İzlendi
                            </span>
                        </div>
                    )}
                </div>
            }
            actions={[cardActions]}
        >
            <Meta title={movie.title}
                  description={movieDescription}
            />
        </Card>
    );
};

export default MovieCardItem;