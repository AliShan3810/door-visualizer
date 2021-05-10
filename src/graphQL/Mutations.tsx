import { gql } from "@apollo/client";

export const CREATE_USER_SCENERIO = gql`
  mutation createUserScenario($imageOrientation: ImageOrientation!  $customerKey: String! $doorLocation: DoorLocation!  $fileUpload: Upload!) {
    createUserScenario(parameters: {
      imageOrientation: $imageOrientation
      customerKey: $customerKey
      doorLocation: $doorLocation
      fileUpload: $fileUpload
    }) 
    {
      id
    }
  }`;

export const CREATE_USER_SCNERIO_FOR_EXAMPLE_IMAGES = gql`
  mutation createUserScenarioExampleImage($customerKey: String! $imageOrientation: ImageOrientation! $exampleImageId: String!) {
    createUserScenario(parameters: {
      customerKey: $customerKey
      imageOrientation: $imageOrientation
      exampleImageId: $exampleImageId
    }) 
    {
      id
    }
  }`;


export const REFINE_CORNERS = gql`
  mutation refineCorners($uuid: String! $x:Int! $y:Int! $x2:Int! $y2:Int! $x3:Int! $y3:Int! $x4:Int! $y4:Int!) {
    refineCorners(userScenarioId:$uuid corners:{
      topLeft:{
        x:$x
        y:$y
      }
      topRight:{
        x:$x2
        y: $y2
      }
      bottomLeft:{
        x:$x3
        y:$y3
      }
      bottomRight:{
        x:$x4
        y:$y4
      }
    })
    {
      id
    }
  }`;
