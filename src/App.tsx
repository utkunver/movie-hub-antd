import {BrowserRouter as Router, Routes, Route} from "react-router-dom";
import HomePage from "./pages/HomePage.tsx";
import WatchlistPage from "./pages/WatchlistPage.tsx";
import {SearchTermProvider} from "./context/SearchTermContext.tsx";
import {SelectedMovieProvider} from "./context/SelectedMovieContext.tsx";
import {WatchlistProvider} from "./context/WatchlistContext.tsx";
import {ModalProvider} from "./context/ModalContext.tsx";
import {FilterSortProvider} from "./context/FilterSortContext.tsx";


function App() {

    return (
        <>

            <SearchTermProvider>
                <SelectedMovieProvider>
                    <WatchlistProvider>
                        <ModalProvider>
                            <FilterSortProvider>
                                <Router>
                                    <Routes>
                                        <Route path="/" element={<HomePage/>}/>
                                        <Route path="/watchlist" element={<WatchlistPage/>}/>
                                    </Routes>
                                </Router>
                            </FilterSortProvider>
                        </ModalProvider>
                    </WatchlistProvider>
                </SelectedMovieProvider>
            </SearchTermProvider>

        </>
    )
}

export default App
