import React from 'react';
import {Button, Card} from "antd";
import type {Movie} from "../types/movie.ts";
import notFoundPoster from "../assets/not_found_poster.png"

const {Meta} = Card;

interface MovieCardItemProps {
    movie: Movie;
    onAddMovie: (id: string) => void;
    setIsDetailModalOpen: (isOpen: boolean, id: string) => void;
}

const BASE_IMG_URL = 'https://image.tmdb.org/t/p/w300';

const MovieCardItem: React.FC<MovieCardItemProps> = ({movie, onAddMovie, setIsDetailModalOpen}) => {
    const posterUrl = movie.poster_path
        ? `${BASE_IMG_URL}${movie.poster_path}`
        : notFoundPoster;
    const movieDescription = "IMDb: " + `${movie.vote_average.toFixed(1)}` + "/10"
    return (
        <Card
            hoverable
            style={{width: 250}}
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
            actions={[
                <Button onClick={() => onAddMovie(movie.id)}>İzleme Listesine Ekle</Button>
            ]}
            onClick={() => setIsDetailModalOpen(true, movie.id)}
        >

            <Meta title={movie.title}
                  description={movieDescription}
            />
        </Card>
    );
};

export default MovieCardItem;