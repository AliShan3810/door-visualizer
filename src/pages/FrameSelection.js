import React, { useEffect, useState, useRef } from "react";
import { Link } from 'react-router-dom'
import Konva from 'konva';
import { Stage, Layer, Circle, Image, Text } from 'react-konva';

import logo from "../assets/images/logo.png"
import arrow from "../assets/images/backArrow.png"
import circle from "../assets/images/circle.png"
import door5 from "../assets/images/dooor.jpg"
import boderIcon from "../assets/images/border_icon.png"


const FrameSelection = () => {
  const imgW = 1280;
  const imgH = 1880;
  let imageWidth = window.innerHeight * (imgW/imgH);
  
  const generateItems = () => {
    const items = [];
    items.push({
      x: 253 / imgW * imageWidth,
      y: 1 / imgH * window.innerHeight,
      id: 'node-' + 0,
    })
    items.push({
      x: 633/imgW * imageWidth,
      y: 16 / imgH * window.innerHeight,
      id: 'node-' + 1,
    })
    items.push({
      x: 632/imgW * imageWidth,
      y: 1313 / imgH * window.innerHeight,
      id: 'node-' + 2,
    })
    items.push({
      x: 226.798429006512/imgW * imageWidth,
      y: 1297.9777641776552 / imgH * window.innerHeight,
      id: 'node-' + 3,
    })
    // for (let i = 0; i < 4; i++) {
    //   items.push({
    //     x: Math.random() * 400,
    //     y: Math.random() * 900,
    //     id: 'node-' + i,
    //   });
    // }
    return items;
  }

  const [items, setItems] = useState(generateItems());
  const [y, setY] = useState(50);
  const [isDragging, setIsDragging] = useState(false);
  const [image, setImage] = useState(new window.Image());
  const [borderImage, setBorderImage] = useState(new window.Image());
  const imageRef = useRef();
  const borderImageRef = useRef();

  useEffect(() => {
    const img = new window.Image();
    const borderImg = new window.Image();

    borderImg.crossOrigin = "Anonymous";
    img.crossOrigin = "Anonymous";
    img.src = door5
    // "https://images.unsplash.com/photo-1531804055935-76f44d7c3621?ixlib=rb-1.2.1&ixid=eyJhcHBfaWQiOjEyMDd9&auto=format&fit=crop&w=334&q=80";
    setImage(img);
    borderImg.src = boderIcon
    // "https://images.unsplash.com/photo-1531804055935-76f44d7c3621?ixlib=rb-1.2.1&ixid=eyJhcHBfaWQiOjEyMDd9&auto=format&fit=crop&w=334&q=80";
    setBorderImage(borderImg);
  }, []);





  const handleDragStart = (e) => {
    const id = e.target.name();
    const itemss = items.slice();
    const item = itemss.find(i => i.id === id);
    const index = itemss.indexOf(item);
    // remove from the list:
    itemss.splice(index, 1);
    // add to the top
    itemss.push(item);
    setItems(itemss)
  };
  const onDragEnd = (e) => {
    const id = e.target.name();
    const itemss = items.slice();
    const item = items.find(i => i.id === id);
    const index = items.indexOf(item);
    // update item position
    itemss[index] = {
      ...item,
      x: e.target.x(),
      y: e.target.y()
    };
    setItems(itemss);
  };
  console.log('data', items);
  return (
    <div style={{ flexDirection: 'row', display: 'flex', flex: 1 }}>
      <div style={{ flex: 0.3, marginTop: 20, marginRight: 20, display: 'flex', justifyContent: 'flex-end' }}>
        <Link to="/">
          <div style={{ backgroundColor: '#219EBC', width: 40, borderRadius: 40, height: 40, display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
            <img src={arrow} style={{ width: 25, objectFit: 'fill' }} alt="Door" />
          </div>
        </Link>
      </div>
      <div style={{ flex: 0.3 }}>
        <Stage width={imageWidth} height={window.innerHeight}>
          <Layer>
            <Image
              // x={100}
              // y={200}
              image={image}
              ref={imageRef}
              width={imageWidth}
              height={window.innerHeight}
              fillEnabled={false}
            />
            {items.map(item => (
              <Image
                key={item.id}
                image={borderImage}
                ref={borderImageRef}
                name={item.id}
                x={item.x}
                y={item.y}
                draggable
                onDragStart={handleDragStart}
                onDragEnd={onDragEnd}
                width={50}
                height={50}
              />
              
            ))}
          </Layer>
        </Stage>
      </div>

      <img src={logo} style={{ position: 'absolute', height: 70, top: 20, right: 20 }} alt="Door" />
      <div style={{ flex: 0.4, display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
        <div style={{ marginLeft: 30, }}>
          <div style={{ marginBottom: 30, }}>
            <img src={circle} style={{ width: 150, borderRadius: 150, objectFit: 'fill' }} alt="Door" />
          </div>
          <label style={{ fontFamily: 'Roboto', fontSize: 60, fontWeight: 700 }}>
            Nice!
          </label>
          <div style={{ textAlign: 'justify', width: 300, marginTop: 5 }}>
            <label style={{ fontFamily: 'Roboto', fontSize: 20, fontWeight: 400 }}>
              Now please help us place your door properly. Pull these dots all the way to the outermost edges of your wall opening or existing door frame.
          </label>
          </div>
          <Link to="ImageVisualization" style={{ textDecoration: 'none' }}>
            <div style={{ backgroundColor: '#219EBC', width: 200, height: 40, display: 'flex', justifyContent: 'center', alignItems: 'center', borderRadius: 5, marginTop: 20 }}>
              <label style={{ fontFamily: 'Roboto', color: '#fff', fontSize: 20, fontWeight: 700 }}>
                Done
              </label>
            </div>
          </Link>
        </div>
      </div>

    </div>
  );
};

export default FrameSelection;
