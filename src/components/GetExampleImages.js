import React,{useEffect} from "react";
import { useQuery, gql } from "@apollo/client";
// import  {LoadExampleImages}  from "../graphQL/Queries";


const GetExampleImages=()=> {

//   const {error, loading, data}= useQuery(LoadExampleImages);

//   useEffect(() => {
    
// console.log('data', data.getExampleImages.verticals[0].image.url);

//   }, [data])
  return (
  
    <div>
    <h2>My first Apollo app 🚀 {}</h2>
    {/* <img src={data.getExampleImages.verticals[0].image.url} width={500} height={500}/> */}
  </div>
  );
}

export default GetExampleImages;
