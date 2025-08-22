export const getMoviesdata = async() => {
    try{ 
        const responce = await fetch(`http://www.omdbapi.com/?apikey=${import.meta.env.VITE_API_KEY}&t=Game of Thrones&Season=1`);
        const data = responce.json();
        return data;
    }
    catch(error){
        console.log(error);
    }
}
