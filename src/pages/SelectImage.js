import React, { useEffect, useState } from "react";
import { useQuery } from "@apollo/client";
import { LoadExampleImages } from "../graphQL/Queries";
import { Link } from 'react-router-dom'

import door from "../assets/images/door.png"
import logo from "../assets/images/logo.png"
import arrow from "../assets/images/backArrow.png"
import door1 from "../assets/images/door1.png"
import door2 from "../assets/images/door2.png"
import door3 from "../assets/images/door3.png"
import door4 from "../assets/images/door4.png"
import door5 from "../assets/images/door5.png"
import door6 from "../assets/images/door6.png"
import door7 from "../assets/images/door7.png"
import { collectFields } from "graphql/execution/execute";


const SelectImage = (props) => {
  var key = props.match.params.key;
  var uuid = props.match.params.uuid;

  // const horizontalImages = [
  //   { id: 1, image: door1 },
  //   { id: 2, image: door2 },
  //   { id: 3, image: door3 },
  //   { id: 4, image: door4 },
  // ]
  // const verticalImages = [
  //   { id: 1, image: door5 },
  //   { id: 2, image: door6 },
  //   { id: 3, image: door7 },
  //   { id: 4, image: door5 },
  //   { id: 5, image: door6 },
  //   { id: 6, image: door7 },
  //   { id: 7, image: door5 },
  //   { id: 8, image: door6 },
  // ]
  // var images = useQuery(LoadExampleImages);
  const { loading, error, data } = useQuery(LoadExampleImages);

  const [verticalImages, setVerticalImage] = useState([])
  const [horizontalImages, setHorizontalImage] = useState([])

  useEffect(() => {
    if (!loading) {
      setVerticalImage(data.getExampleImages.verticals)
      setHorizontalImage(data.getExampleImages.horizontals)
    }

  }, [loading])


  if (loading) return <div style={{ display: 'flex', flex: 1, justifyContent: 'center', alignItems: 'center', height: '100vh' }}><p style={{ width: 100, height: 100, fontSize: 100 }}>&#x25cc;</p></div>;

  if (error) return <p>Error :(</p>;

  return (
    <div style={{ flexDirection: 'row', display: 'flex', flex: 1 }}>
      <div style={{ height: '100%', flex: 0.4 }}>
        <img src={door} style={{ height: '100vh', objectFit: 'cover' }} alt="Door" />
      </div>
      <img src={logo} style={{ position: 'absolute', height: 70, top: 20, right: 20 }} alt="Door" />
      <div style={{ flex: 0.6, marginLeft: 50, marginTop: 110, display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
        <Link style={{ width: 50 }} to="/Hello World">
          <div style={{ backgroundColor: '#219EBC', width: 40, borderRadius: 40, height: 40, display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
            <img src={arrow} style={{ width: 25, objectFit: 'fill' }} alt="Door" />
          </div>
        </Link>
        <div style={{ marginTop: 30 }}>
          <label style={{ fontFamily: 'Roboto', fontSize: 60, fontWeight: 700 }}>
            Choose an image
          </label>
        </div>

        <div style={{ display: 'flex', marginTop: 30 }}>
          <div style={{ flexWrap: 'wrap', }}>
            <label style={{ fontFamily: 'Roboto', fontSize: 15, fontWeight: 500 }}>
              Horizontals
            </label>
            <div style={{ display: 'flex', flexWrap: 'wrap', }}>
              {horizontalImages.map((item, index) => {
                return (
                  <Link to={{ pathname: `/${key}/${uuid}/frameselection`, state: {imageUrl: item.thumbnail.url, key:key, uuid:uuid} }}>
                    <div key={index} style={{}}>
                      <img src={item.thumbnail.url} style={{ width: 150, marginRight: 15, marginTop: 15, objectFit: 'fill' }} alt="Door" />
                    </div>
                  </Link>
                )
              })}
            </div>
          </div>
          <div style={{ flexWrap: 'wrap', }}>

            <label style={{ fontFamily: 'Roboto', fontSize: 15, fontWeight: 500 }}>
              Verticals
            </label>
            <div style={{ display: 'flex', flexWrap: 'wrap' }}>
              {verticalImages.map((item, index) => {
                return (
                  <Link  to={{ pathname: `/${key}/uuid/frameselection`, state: {imageUrl: item.thumbnail.url, key:key} }}>
                    <div key={index}>
                      <img src={item.thumbnail.url} style={{ width: 100, height: 120, marginTop: 15, marginRight: 15, objectFit: 'fill' }} alt="Door" />
                    </div>
                  </Link>
                )
              })}
            </div>

          </div>
        </div>

      </div>
    </div>
  );
};

export default SelectImage;