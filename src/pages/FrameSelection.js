import React, { useEffect, useState, useRef } from "react";
import { Link } from 'react-router-dom'
import Konva from 'konva';
import { Stage, Layer, Circle, Image, Text, Line, Rect, Group } from 'react-konva';

import logo from "../assets/images/logo.png"
import arrow from "../assets/images/backArrow.png"
import circle from "../assets/images/circle.png"
import door5 from "../assets/images/door1.jpg"
import boderIcon from "../assets/images/border_icon.png"
import doubleArrow from "../assets/images/double_arrow.png"


const FrameSelection = () => {




  const [imgW, setImgW] = useState(1);
  const [imgH, setImgH] = useState(1);

  const [x, setx] = useState(0);
  const [y, sety] = useState(0);
  const [x2, setx2] = useState(0);
  const [y2, sety2] = useState(0);
  const [x3, setx3] = useState(0);
  const [y3, sety3] = useState(0);
  const [x4, setx4] = useState(0);
  const [y4, sety4] = useState(0);
  const [image, setImage] = useState(new window.Image());
  const [borderImage, setBorderImage] = useState(new window.Image());
  const [doubleArrowPath, setDoubleArrowPath] = useState(new window.Image());
  const imageRef = useRef();
  const borderImageRef = useRef();
  const doubleArrowImageRef = useRef();

  const calcImgWidth = (imageW, imageH) => {
    return window.innerHeight * (imageW / imageH)
  }

  useEffect(() => {

    const img = new window.Image();
    const borderImg = new window.Image();
    const doubleArroww = new window.Image();

    borderImg.crossOrigin = "Anonymous";
    img.crossOrigin = "Anonymous";
    doubleArroww.crossOrigin = "Anonymous";
    img.src = door5

    doubleArroww.src = doubleArrow
    setImage(img);
    borderImg.src = boderIcon
    setBorderImage(borderImg);
    setDoubleArrowPath(doubleArroww)

    setActualImageDimensions(door5);

  }, []);


  const imageWidth = calcImgWidth(imgW, imgH);


  useEffect(() => {

    setx(253 / imgW * imageWidth);
    sety(1 / imgH * window.innerHeight);
    setx2(633 / imgW * imageWidth);
    sety2(16 / imgH * window.innerHeight);
    setx3(632 / imgW * imageWidth);
    sety3(1313 / imgH * window.innerHeight);
    setx4(226.798429006512 / imgW * imageWidth);
    sety4(1297.9777641776552 / imgH * window.innerHeight);

  }, [imgW, imgH])



  const setActualImageDimensions = (path) => {

    const img = new window.Image();
    img.src = path

    img.onload = function () {

      setImgW(this.width);
      setImgH(this.height);

    }
  }

  const AreaSelection = () => {

    return (
      <Group
        draggable
        dragBoundFunc={function (pos) {
          return {
            x: pos.x,
            y: this.absolutePosition().y,
          };
        }}
      >

        <Rect
          x={300}
          y={0}
          width={-10000}
          height={window.innerHeight}
          fill="#E7E7E5"

          opacity={0.4}
        />
        <Group>
          <Rect
            x={0}
            y={0}
            width={800}
            height={window.innerHeight}
          />
          <Image
            image={doubleArrowPath}
            ref={doubleArrowImageRef}
            x={450}
            y={650}
            width={100}
            height={40}
            
          />

        </Group>

        <Rect
          x={700}
          y={0}
          width={10000}
          height={window.innerHeight}
          fill="#E7E7E5"
          opacity={0.4}
        />
      </Group>
    )
  }

  const BorderSelection = () => {

    return (
      <Group
      // draggable
      // dragBoundFunc={function (pos) {
      //   return {
      //     x: pos.x,
      //     y: this.absolutePosition().y,
      //   };
      // }}
      >

        <Line
          points={[x, y, x2, y2]}
          stroke={'red'}
          strokeWidth={5}
          lineCap={'round'}
          lineJoin={'round'}

        />
        <Line
          points={[x2, y2, x3, y3]}
          stroke={'red'}
          strokeWidth={5}
          lineCap={'round'}
          lineJoin={'round'}
          dragDistance={3}


        />
        <Line
          points={[x4, y4, x3, y3]}
          stroke={'red'}
          strokeWidth={5}
          lineCap={'round'}
          lineJoin={'round'}
          dragDistance={3}


        />
        <Line
          points={[x, y, x4, y4]}
          stroke={'red'}
          strokeWidth={5}
          lineCap={'round'}
          lineJoin={'round'}
          dragDistance={3}

        />

        <Image
          image={borderImage}
          ref={borderImageRef}
          x={x}
          y={y}
          draggable
          // onDragStart={e => {
          //   setx(e.target.x());
          //   sety(e.target.y())
          // }}
          // onDragEnd={e => {
          //   setx(e.target.x());
          //   sety(e.target.y())
          // }}
          onDragMove={e => {
            setx(e.target.x());
            sety(e.target.y())
          }}
          width={50}
          height={50}
        />
        <Image
          image={borderImage}
          ref={borderImageRef}
          x={x2}
          y={y2}
          draggable
          // onDragStart={e => {
          //   setx2(e.target.x());
          //   sety2(e.target.y())
          // }}
          onDragMove={e => {
            setx2(e.target.x());
            sety2(e.target.y())
          }}
          // onDragEnd={e => {
          //   setx2(e.target.x());
          //   sety2(e.target.y())
          // }}
          width={50}
          height={50}
        />
        <Image
          image={borderImage}
          ref={borderImageRef}
          x={x3}
          y={y3}
          draggable
          // onDragStart={e => {
          //   setx3(e.target.x());
          //   sety3(e.target.y())
          // }}
          onDragMove={e => {
            setx3(e.target.x());
            sety3(e.target.y())
          }}
          // onDragEnd={e => {
          //   setx3(e.target.x());
          //   sety3(e.target.y())
          // }}
          width={50}
          height={50}
        />
        <Image
          image={borderImage}
          ref={borderImageRef}
          x={x4}
          y={y4}
          draggable
          // onDragStart={e => {
          //   setx4(e.target.x());
          //   sety4(e.target.y())
          // }}
          onDragMove={e => {
            setx4(e.target.x());
            sety4(e.target.y())
          }}
          // onDragEnd={e => {
          //   setx4(e.target.x());
          //   sety4(e.target.y())
          // }}
          width={50}
          height={50}
        />
      </Group>
    )
  }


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
        <Stage x={0} y={0} width={imageWidth} height={window.innerHeight}>
          <Layer>
            <Image
              x={0}
              y={0}
              image={image}
              ref={imageRef}
              width={imageWidth}
              height={window.innerHeight}
              fillEnabled={false}
              opacity={1}
            />
            <AreaSelection />
            {/* <BorderSelection /> */}

          </Layer>
        </Stage>

      </div>

      <img src={logo} style={{ position: 'absolute', height: 70, top: 20, right: 20 }} alt="Door" />
      <div style={{ flex: 0.4, display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
        <div style={{ marginLeft: 30, }}>
          <div style={{ marginBottom: 30, }}>
            <img src={circle} style={{ width: 50, borderRadius: 150, objectFit: 'fill' }} alt="Door" />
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