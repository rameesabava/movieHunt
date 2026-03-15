import React, { useState, useEffect } from 'react'

function Home() {
    const [movieName, setMovieName] = useState("")
    const [movieDetails, setMovieDetails] = useState("")

    const getMovieDetails = () => {
        if(!movieName){
            alert("Enter a movie name")
            return
        }
            fetch(`https://www.omdbapi.com/?s=${movieName}&apikey=f28eabc0`)
                .then(response => response.json())
                .then(movieSearchDetails => {

                    if (movieSearchDetails.Search) {

                        const movieArray = movieSearchDetails.Search

                        const exactMovieDetails = movieArray.find(item =>
                            item.Title.toLowerCase() == movieName.toLowerCase()
                        )

                        if (exactMovieDetails) {
                            fetch(`https://www.omdbapi.com/?i=${exactMovieDetails.imdbID}&apikey=f28eabc0`)
                                .then(response => response.json())
                                .then(fullDetails => {
                                    setMovieDetails(fullDetails)
                                })
                        } else {
                            alert("Movie Not Found")
                        }

                    } else {
                        alert("Movie Not Found")
                        setMovieDetails("")


                    }
                })

        
    }

    useEffect(()=>{
        if (movieName) {
        getMovieDetails()
    }

    },[])

    
    return (
        <>

            <div style={{ minHeight: '100vh', width: '100%', backgroundColor: 'black' }} className='d-flex justify-content-center align-items-center text-light '>
                <div className='container text-center'>
                    <h1>Movie Hunt</h1>
                    <p className="mb-4">Find details of your favourite movie </p>
                    <div className='d-flex justify-content-center gap-2 mb-4'>
                        <input onChange={e => { setMovieName(e.target.value) }} style={{ width: '300px', padding: '12px', border: 'none', borderRadius: '30px', outline: 'none' }} className='rounded' type="text" placeholder='Enter movie name' />



                        <button onClick={getMovieDetails} className='btn text-light fw-semibold' style={{ backgroundColor: '#6a574c', padding: '10px 28px', borderRadius: '30px', border: 'none' }}>Search</button>
                    </div>



                    {movieDetails &&
                        <div style={{
                            background: "rgba(231, 177, 177, 0.1)",
                            borderRadius: "15px",
                            padding: "25px",
                            marginTop: "20px"
                        }}>
                            <div className='row  align-items-center'>
                                <div className='col-md-4'>
                                    <img width={'100%'} style={{ borderRadius: "10px", }} src={movieDetails?.Poster} alt="poster" />
                                </div>
                                <div className='col-md-8'>
                                    <h3>Movie Name : {movieDetails?.Title}</h3>
                                    <h5>Release year : {movieDetails?.Year}</h5>
                                    <h5>Rating : {movieDetails?.imdbRating}</h5>
                                    <h5 style={{lineHeight:'30px'}}>Plot summary : {movieDetails?.Plot}</h5>
                                </div>
                            </div>
                        </div>
                    }
                </div>
            </div>

        </>
    )
}

export default Home