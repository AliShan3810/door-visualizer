import React, { useEffect, useState } from "react";
import { useQuery, useMutation } from "@apollo/client";
import { LoadExampleImages } from "../../graphQL/Queries";
import { CREATE_EXAMPLE_IMAGES_USER_SCENERIO } from "../../graphQL/Mutations";

import styles from './styles.module.css';
import commonStyles from '../../css/CommonStyles.module.css';

import door from "../../assets/images/door.png"
import logo from "../../assets/images/logo.png"
import arrow from "../../assets/images/backArrow.png"


const ExampleImages = (props) => {
  var key = props.match.params.key;
  // const horizontalImagess = [
  //   { id: 1, image: door },
  //   { id: 2, image: door },
  //   { id: 3, image: door },
  //   { id: 4, image: door },
  // ]
  // const verticalImagess = [
  //   { id: 1, image: door },
  //   { id: 2, image: door },
  //   { id: 3, image: door },
  //   { id: 4, image: door },
  //   { id: 5, image: door },
  //   { id: 6, image: door },
  //   { id: 7, image: door },
  //   { id: 8, image: door },
  // ]
  var exampleImages = useQuery(LoadExampleImages, {
    variables: { key: key },
  });
  const [uploadData, { data, loading, error }] = useMutation(CREATE_EXAMPLE_IMAGES_USER_SCENERIO);
  var uuid = data?.createUserScenario?.id

  const [verticalImages, setVerticalImage] = useState([])
  const [horizontalImages, setHorizontalImage] = useState([])
  const [selectedImage, setSelectionImage] = useState(null)

  useEffect(() => {
    if (!exampleImages?.loading) {
      setVerticalImage(exampleImages?.data?.getExampleImages?.verticals)
      setHorizontalImage(exampleImages?.data?.getExampleImages?.horizontals)
    }

  }, [exampleImages?.loading])

  useEffect(() => {

    if (!loading && uuid) {
      props.history.push({ pathname: `/${key}/${uuid}/refine`, state: { imageUrl: selectedImage } })
    }
  }, [loading])


  if (exampleImages?.loading) return <div className={commonStyles.error}><p className={commonStyles.api_text}>&#x25cc;</p></div>;
  if (loading) return <div className={commonStyles.error}><p className={commonStyles.api_text}>&#x25cc;</p></div>;

  if (exampleImages?.error) return <div className={commonStyles.error} ><p className={commonStyles.api_text}>Error &#x2620;</p></div>;
  if (error) return <div className={commonStyles.error} ><p className={commonStyles.api_text}>Error &#x2620;</p></div>;

  return (
    <div className={commonStyles.container}>
      <div className={commonStyles.door_container}>
        <img src={door} className={commonStyles.door_style} alt="Door" />
      </div>
      <img src={logo} className={commonStyles.logo_style} alt="Door" />
      <div className={styles.image_upload_container}>
        <div
          onClick={(e) => {
            e.preventDefault();
            props.history.push({ pathname: `/${key}` })
          }}
          className={commonStyles.arrow_container}>
          <img src={arrow} className={commonStyles.arrow} alt="Door" />
        </div>
        <div style={{ marginTop: 10, width:250 }}>
          <label className={commonStyles.text1}>
            Choose an image
          </label>
        </div>

        <div className={styles.images_container}>
          <div className={styles.label_container}>
            <label className={styles.label}>
              horizontals
            </label>
            <div className={styles.images_array_container}>
              {horizontalImages.map((item, index) => {
                return (
                  <div key={index} 
                    onClick={(e) => {
                      e.preventDefault();
                      setSelectionImage(item.thumbnail.url)
                      uploadData({ variables: { customerKey: key, exampleImageId: parseInt(item.thumbnail.id, 6) } });
                    }}>
                    <img src={item.thumbnail.url} className={styles.horizontal_image_style} alt="Door" />
                  </div>
                )
              })}
            </div>
          </div>
          <div className={styles.label_container}>
            <label className={styles.label}>
              verticals
            </label>
            <div className={styles.images_array_container}>
              {verticalImages.map((item, index) => {

                return (
                  <div
                    key={index}
                    onClick={(e) => {
                      e.preventDefault();
                      setSelectionImage(item.thumbnail.url)
                      uploadData({ variables: { customerKey: key, exampleImageId: parseInt(item.thumbnail.id, 8) } });
                    }}
                     >
                    <img src={item.thumbnail.url} className={styles.vertical_image_style} alt="Door" />
                  </div>
                )
              })}
            </div>

          </div>
        </div>

      </div>
    </div>
  );
};

export default ExampleImages;