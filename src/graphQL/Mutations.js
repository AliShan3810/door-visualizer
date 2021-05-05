import { gql } from "@apollo/client";

export const CREATE_USER_SCENERIO = gql`
  mutation uploadData($imageOrientation: ImageOrientation!  $customerKey: String! $doorLocationStart: Int! $doorLocationEnd: Int! $fileUpload: Upload!) {
    createUserScenario(parameters: {
      imageOrienation: $imageOrientation
      exampleImageId: "asdadsas"
      customerKey: $customerKey
      doorLocationStart: $doorLocationStart
      doorLocationEnd: $doorLocationEnd
      fileUpload: $fileUpload
    }) 
    {
      id
    }
  }`;

export const CREATE_EXAMPLE_IMAGES_USER_SCENERIO = gql`
  mutation uploadData($customerKey: String! $imageOrientation: ImageOrientation! $exampleImageId: String!) {
    createUserScenario(parameters: {
      customerKey: $customerKey
      imageOrienation: $imageOrientation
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
