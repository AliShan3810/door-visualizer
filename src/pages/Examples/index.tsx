import React, { useEffect, useState } from "react";
import { useQuery, useMutation } from "@apollo/client";
import { LoadExampleImages } from "../../graphQL/Queries";
import { CREATE_USER_SCNERIO_FOR_EXAMPLE_IMAGES } from "../../graphQL/Mutations";
import {
  useLocation,
  useHistory,
  useParams
} from "react-router-dom";
import styles from './styles.module.css';
import commonStyles from '../../css/global.module.css';

import door from "../../assets/images/door.png"
import logo from "../../assets/images/logo.png"
import arrow from "../../assets/images/backArrow.png"
import { domainToASCII } from "url";

function useURLQuery(): URLSearchParams {
  return new URLSearchParams(useLocation().search);
}


const Example = (props: any) => {

  let query = useURLQuery();
  let history = useHistory<Function>();
  let { key } = useParams<any>()
  const doorId: string | null = query.get("door")

  const { data: exampleImages, loading: exampleImagesLoading, error: exampleImagesError } = useQuery(LoadExampleImages, {
    variables: { key: key },
  });
  const [createUserScenarioExampleImage, { data: exampleImage, loading: exampleImageLoading, error: exampleImageError }] = useMutation(CREATE_USER_SCNERIO_FOR_EXAMPLE_IMAGES);
  var uuid: string = exampleImage?.createUserScenario?.id

  const [verticalImages, setVerticalImage]: Array<any> = useState([])
  const [horizontalImages, setHorizontalImage]: Array<any> = useState([])
  const [selectedImage, setSelectionImage] = useState<string>("")

  useEffect(() => {
    if (!exampleImagesLoading && exampleImages) {
      setVerticalImage(exampleImages?.getExampleImages?.verticals)
      setHorizontalImage(exampleImages?.getExampleImages?.horizontals)
    }

  }, [exampleImagesLoading, exampleImages])

  useEffect(() => {

    if (!exampleImageLoading && uuid && selectedImage && key && history) {
      history.push({ pathname: `/${key}/${uuid}/refine`, search: doorId ? `?door=${doorId}` : undefined, })
    }
  }, [exampleImageLoading, selectedImage, uuid, key, history])


  if (exampleImagesLoading) return <div className={commonStyles.error}><p className={commonStyles.api_text}>&#x25cc;</p></div>;
  if (exampleImageLoading) return <div className={commonStyles.error}><p className={commonStyles.api_text}>&#x25cc;</p></div>;

  if (exampleImagesError) return <div className={commonStyles.error} ><p className={commonStyles.api_text}>Error &#x2620;</p></div>;
  if (exampleImageError) return <div className={commonStyles.error} ><p className={commonStyles.api_text}>Error &#x2620;</p></div>;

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
            history.push({ pathname: `/${key}` })
          }}
          className={commonStyles.arrow_container}>
          <img src={arrow} className={commonStyles.arrow} alt="Door" />
        </div>
        <div style={{ marginTop: 10 }}>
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
              {horizontalImages.map((item: any, index: number) => {
                return (
                  <div key={index}
                    onClick={(e) => {
                      e.preventDefault();
                      setSelectionImage(item.thumbnail.url)
                      createUserScenarioExampleImage({ variables: { customerKey: key, imageOrientation: "HORIZONTAL", exampleImageId: item.thumbnail.id } });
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
              {verticalImages.map((item: any, index: number) => {

                return (
                  <div
                    key={index}
                    onClick={(e) => {
                      e.preventDefault();
                      setSelectionImage(item.thumbnail.url)
                      createUserScenarioExampleImage({ variables: { customerKey: key, imageOrientation: "VERTICAL", exampleImageId: item.thumbnail.id } });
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
export default Example;