import { gql } from "@apollo/client";


export const CREATE_USER_SCENERIO = gql`
  mutation {
    createUserScenario(parameters: {
      exampleImageId: 12
      customerKey: "customerKey"
    }) {
      id
    }
  }`
