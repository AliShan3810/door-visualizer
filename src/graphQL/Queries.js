import { gql } from "@apollo/client";

export const LoadExampleImages = gql`
query
{
  getExampleImages(customerKey:"ssssd"){
    verticals{
      
      thumbnail{
       id
        url
      }
     
      
    }
    horizontals{
      thumbnail{
        id
        url
      }
    }
  }
  
}`

export const GET_CUSTOMER_KEY = gql`
query
{
  
  getCustomer(customerKey:"ssssd"){
key
    
  }
  
}`

export const GET_USER_SCENERIO_ID = gql`
query
{
  
  getUserScenario(id:"dsdsds"){
    id
      
        
      }
  
}`


// export const GET_EXAMPLE_DATA = gql`
// query
// {
//   GetRates {
//     rates(currency: "USD") {
//       currency
//     }
  
// }`