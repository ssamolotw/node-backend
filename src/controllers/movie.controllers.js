
export function getMovies(req, res) {
    const movies = [
    { title: "inception", year: 2010},
    { title: "inception2", year: 2012},
    { title: "inception3", year: 2014}
]
    res.status(200).json(movies);
}
