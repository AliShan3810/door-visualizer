import { gql } from "@apollo/client";

export const LoadExampleImages = gql`
query loadExampleImages($key: String!)
{
  getExampleImages(customerKey:$key){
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
  
}`;

export const GET_CUSTOMER_KEY = gql`
query getCustomerKey($key: String!)
{
  getCustomer(customerKey:$key){
  
    key
 
  }
  
}`;

export const GET_USER_SCENERIO = gql`
query getUserScenario($uuid:String!)
{  
  getUserScenario(id:$uuid){ 
    image{
      url
      id
    }
    lightingParameters{
      boost
      damp
      ambient
    }
    lightSourceParameters{
      intensity
      location
    }
    doorParameters{
      flipped
      type
    }
    orientation
    lightPosition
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
}`;


export const GET_VISUAL_DOORS = gql`
query  getVisualDoors($key: String!)
{  
  getVisualDoors(customerKey:$key filter:{
    woodenSurface: true
    whiteSurface: true
    glassCutouts:true
  }){
    getShadowImage{
      url
    }
    id
    name
    slug
    thumbnail{
      id
      url
    }
  }
}`;
export const GET_VISUAL_DOOR = gql`
query  getVisualDoor($visualDoorId: String!)
{  
  getVisualDoor(visualDoorId: $visualDoorId){
    getShadowImage{
      url
    }
    id
    name
    slug
    thumbnail{
      id
      url
    }
  }
}`;

export const GET_VISUALIZED_DOOR = gql`
query getVisualizedUserScenerio($uuid: String! $visualDoorId: String! $shadowImage: Upload! )
{  
  getVisualizedUserScenario(parameter: {
    userScenarioDoorId: $uuid
    visualDoorId: $visualDoorId
    image: $shadowImage
  }) {
    visualDoor {
      id
    }
    fittedImage{
      url
    }
  }
}`;