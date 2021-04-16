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
      image{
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