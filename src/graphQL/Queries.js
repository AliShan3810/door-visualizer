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
  getCustomer(customerKey:"key"){
  
    key
 
  }
  
}`

export const GET_USER_SCENERIO_ID = gql`
query
{  
  getUserScenario(id:"dsdsds"){ 
    id
      image{
        id
        url
      }
       
    }
  
}`


export const GET_REFINED_CORNERS = gql`
query getRefinedCorners($uuid:String!)
{  
  getUserScenario(id:$uuid){ 
        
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