import styled from "styled-components";

export const FileUploadContainer = styled.section`
  position: relative;
  border: 0.5mm dashed #219EBC;
  border-radius: 10px;
  margin-top: 19px;
  align-items: center;
  max-width: 580px;
  display: flex;
  flex-direction: column;
  height: 100px;
  cursor: pointer;
  justify-content: center;
  margin-right: 150px
  
`;

export const FormField = styled.input`
  font-size: 18px;
  display: block;
  width: 100%;
  border: none;
  text-transform: none;
  cursor: pointer;

  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  opacity: 0;

  &:focus {
    outline: none;
  }
`;



export const UploadFileBtn = styled.button`
box-shadow: 0px 1px 4px rgba(0, 0, 0, 0.25);
border-radius: 5px;
font-family: Roboto;
font-style: normal;
font-weight: 900;
font-size: 15px;
line-height: 15px;
height: 38px;
align-items: center;
color: #ffffff;
background: #219EBC;
justify-content: center;
border: 0px solid #219EBC;
cursor: pointer;




  @media only screen and (max-width: 500px) {
    width: 70%;
  }

  @media only screen and (max-width: 350px) {
    width: 100%;
  }

  &:hover {
    color: #fff;
    outline: 0;
    background: transparent;

    &:after {
      width: 110%;
    }
  }

  &:focus {
    outline: 0;
    background: transparent;
  }

  &:disabled {
    opacity: 0.4;
    filter: grayscale(100%);
    pointer-events: none;
  }
`;

