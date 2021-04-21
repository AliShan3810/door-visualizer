import React, { useRef, useState } from "react";
import {
  FileUploadContainer,
  FormField,
  UploadFileBtn,

} from "./file-upload.styles";
import thumbnail1 from "../assets/images/thumbnail1.png"


const FileUpload = ({
  label,
  updateFilesCb,
  ...otherProps
}) => {
  const fileInputField = useRef(null);

  const handleUploadBtnClick = () => {
    fileInputField.current.click();
  };

  const callUpdateFilesCb = (file) => {
    updateFilesCb(file);
  };

  const handleNewFileUpload = (e) => {

    const file = URL.createObjectURL(e.target.files[0]);
    callUpdateFilesCb(file);
  };

  return (
    <>
      <FileUploadContainer>
          <UploadFileBtn type="button" onClick={handleUploadBtnClick}>
            <div style={{ justifyContent: 'space-between', display: 'flex', flexDirection: 'row' }}>
              <img src={thumbnail1} style={{ width: 18, height: 16, marginRight: 20, marginLeft: 10 }} />
              <span style={{ marginRight: 20, alignSelf: 'center' }}>upload a picture</span>
            </div>
          </UploadFileBtn>
        <FormField
          type="file"
          ref={fileInputField}
          onChange={handleNewFileUpload}
          title=""
          value=""
          {...otherProps}
        />
      </FileUploadContainer>

    </>
  );
};

export default FileUpload;
