const options = {
  method: 'GET',
  headers: {
    accept: 'application/json',
    Authorization: 'Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiI3YjY1NTU5MGZmM2Y4YzhkOGJhMDhjN2RkNGY0MTI3NyIsIm5iZiI6MTc3MDMyODczMi44NDE5OTk4LCJzdWIiOiI2OTg1MTI5Y2Q5YmUwNDY1NDA5OTk3MjciLCJzY29wZXMiOlsiYXBpX3JlYWQiXSwidmVyc2lvbiI6MX0.MVfMVz1nGXUDmLbuqMod8jJ6VAHnhXubO8oKcLFkA44'
  }
};

fetch('https://api.themoviedb.org/3/trending/movie/day?language=en-US', options)
  .then(res => res.json())
  .then(res => console.log(res))
  .catch(err => console.error(err));