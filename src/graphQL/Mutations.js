import { gql } from "@apollo/client";


export const CREATE_USER_SCENERIO = gql`
  mutation uploadData($customerKey: String! ) {
    createUserScenario(parameters: {
      exampleImageId: 12
      customerKey: $customerKey
    }) {
      id
    }
  }`

export const UPLOAD_START_END_LOCATION = gql`
  mutation uploadStartEndPoints($customerKey: String! $value: Int! $startPoint: Int! $endPoint:Int) {
    createUserScenario(parameters: {
    exampleImageId: $value
    customerKey: $customerKey
    doorLocationEnd: $endPoint
    doorLocationStart: $startPoint
     
    }) {
      id
    }
  }`

export const REFINE_CORNERS = gql`
  mutation {
    refineCorners(userScenarioId:"Hello World" corners:{
      topLeft:{
        x:5
        y:5
      }
      topRight:{
        x:6
        y:6
      }
      bottomLeft:{
        x:8
        y:8
      }
      bottomRight:{
        x:9
        y:9
      }
    })
    {
      id
    }
  }`
