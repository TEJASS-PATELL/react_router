export const getMoviesdetail = async({params}) => {
    console.log(params);
    try{ 
        const responce = await fetch(`http://www.omdbapi.com/?i=${params.movieID}&apikey=${import.meta.env.VITE_API_KEY}`);
        const data = responce.json();
        return data;
    }
    catch(error){
        console.log(error);
    }
}
