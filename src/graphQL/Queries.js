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
query getCustomer($key:String!)
{
  
  getCustomer(customerKey:$key){
key
    
  }
  
}`

export const GET_USER_SCENERIO_ID = gql`
query getUserScenario($uuid:String!)
{
  
  getUserScenario(id:$uuid){
    id
        image{
          id
          url
        }
        corners{
          topLeft{
            x
            y
          }
          topRight{
            x
            y
          }
          bottomLeft{
            x
            y
          }
          bottomRight{
            x
            y
          }
        }
      
        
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