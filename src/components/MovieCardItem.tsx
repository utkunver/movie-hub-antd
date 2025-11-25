import React from 'react';
import {Button, Card, Space} from "antd";
import type {Movie} from "../types/movie.ts";
import notFoundPoster from "../assets/not_found_poster.png"
import {MinusOutlined, PlusOutlined} from "@ant-design/icons";
import {useDetailModal} from "../context/ModalContext.tsx";

const {Meta} = Card;

interface MovieCardItemProps {
    movie: Movie;
    onAddMovie?: (movie: Movie) => void;
    onRemoveMovie: (id: number) => void;
    isInWatchlist: boolean
}

const BASE_IMG_URL = 'https://image.tmdb.org/t/p/w300';

const MovieCardItem: React.FC<MovieCardItemProps> = ({
                                                         movie,
                                                         onAddMovie,
                                                         isInWatchlist,
                                                         onRemoveMovie
                                                     }) => {
    const posterUrl = movie.poster_path
        ? `${BASE_IMG_URL}${movie.poster_path}`
        : notFoundPoster;
    const movieDescription = "IMDb: " + `${movie.vote_average.toFixed(1)}` + "/10"
    const {openModal} = useDetailModal(); // Hook'u kullan
    const addRemoveButton = (
        <Space size="middle">
            {!isInWatchlist && onAddMovie && (
                <Button
                    key="add"
                    type="primary"
                    icon={<PlusOutlined/>}
                    onClick={(e) => {
                        e.stopPropagation();
                        onAddMovie(movie);
                    }}
                    style={{backgroundColor: '#4caf50', borderColor: '#4caf50'}}
                >
                    İzleme Listesine Ekle
                </Button>
            )}

            {isInWatchlist && (
                <Button
                    key="remove"
                    type="primary"
                    danger
                    icon={<MinusOutlined/>}
                    onClick={(e) => {
                        e.stopPropagation();
                        onRemoveMovie(movie.id);
                    }}
                >
                    Listeden Çıkar
                </Button>
            )}
        </Space>
    );
    return (
        <Card
            hoverable
            style={{width: 250}}
            onClick={() => openModal(movie.id.toString())}
            cover={
                <img
                    draggable={false}
                    alt={movie.title}
                    src={posterUrl}
                    style={{
                        width: '98%',
                        height: '300px',
                        margin: 'auto',
                        borderRadius: '8px',
                        boxShadow: '0 4px 10px rgba(0,0,0,0.2)'
                    }}
                />
            }
            actions={[addRemoveButton]}
        >

            <Meta title={movie.title}
                  description={movieDescription}
            />
        </Card>
    );
};

export default MovieCardItem;