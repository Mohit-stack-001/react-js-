import React,{useEffect,useState,usestate} from "react";

const Pokemon=()=>{
        const[ pokemon, setPokemon ]= useState(null);
        const [loading,setLoading]= useState(true);

        const fetchPokemon= async()=>{
            try {
                const res= await fetch(`https://pokeapi.co/api/v2/pokemon/pikachu`);
                const data = await res.json();
                setPokemon(data);
                setLoading(false);
            } catch (error) {
                console.log("Error:",error)
            }
        };
         useEffect(() => {
    fetchPokemon();
  }, []);



        return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h1>Pokemon Info</h1>

      {loading ? (
        <p>Loading...</p>
      ) : (
        <div>
          <h2>{pokemon.name.toUpperCase()}</h2>
          <img src={pokemon.sprites.front_default} alt={pokemon.name} />
          <p>Height: {pokemon.height}</p>
          <p>Weight: {pokemon.weight}</p>
        </div>  
      )}
    </div>
  );
}
export default  Pokemon;