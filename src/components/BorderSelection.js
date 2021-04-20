import React, { useEffect, useState, useRef } from "react";
import { Link } from 'react-router-dom'
import Konva from 'konva';
import { Stage, Layer, Circle, Image, Text, Line, Rect, Group } from 'react-konva';

import door5 from "../assets/images/door1.jpg"
import boderIcon from "../assets/images/border_icon.png"
import doubleArrow from "../assets/images/double_arrow.png"


const BorderSelection = ({ x, setx, y, sety, x2, setx2, y2, sety2, x3, setx3, y3, sety3, x4, setx4, y4, sety4, borderImage, borderImageRef }) => {

  return (
    <Group>

      <Line
        points={[x, y, x2, y2]}
        stroke={'white'}
        strokeWidth={5}
        lineCap={'round'}
        lineJoin={'round'}

      />
      <Line
        points={[x2, y2, x3, y3]}
        stroke={'white'}
        strokeWidth={5}
        lineCap={'round'}
        lineJoin={'round'}
        dragDistance={3}


      />
      <Line
        points={[x4, y4, x3, y3]}
        stroke={'white'}
        strokeWidth={5}
        lineCap={'round'}
        lineJoin={'round'}
        dragDistance={3}


      />
      <Line
        points={[x, y, x4, y4]}
        stroke={'white'}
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
        offsetX={25}
        offsetY={25}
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
        offsetX={25}
        offsetY={25}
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
        offsetX={25}
        offsetY={25}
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
        offsetX={25}
        offsetY={25}
      />
    </Group>
  )


};

export default BorderSelection;