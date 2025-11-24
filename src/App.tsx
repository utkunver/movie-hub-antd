import {BrowserRouter as Router, Routes, Route} from "react-router-dom";
import HomePage from "./pages/HomePage.tsx";
import WatchlistPage from "./pages/WatchlistPage.tsx";
import {SearchTermProvider} from "./context/SearchTermContext.tsx";
import {SelectedMovieProvider} from "./context/SelectedMovieContext.tsx";


function App() {

    return (
        <>

            <SearchTermProvider>
                <SelectedMovieProvider>
                    <Router>
                        <Routes>
                            <Route path="/" element={<HomePage/>}/>
                            <Route path="/watchlist" element={<WatchlistPage/>}/>
                        </Routes>
                    </Router>
                </SelectedMovieProvider>
            </SearchTermProvider>

        </>
    )
}

export default App
