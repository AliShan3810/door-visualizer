import React, { useEffect, useState, useRef } from "react";

import { Image, Rect, Group } from 'react-konva';




const AreaSelection = ({  centerRectangleX, centerRectangleY, setCenterRectangleX, setCenterRectangleY, selectionWidth, doubleArrowPath, doubleArrowImageRef }) => {

  return (
    <Group
      x={centerRectangleX}
      y={centerRectangleY}
      draggable

      dragBoundFunc={function (pos) {

        return {
          x: pos.x,
          y: this.absolutePosition().y,
        };
      }}
      onDragMove={e => {
        setCenterRectangleX(e.target.x())
        setCenterRectangleY(e.target.y())
      }}
      onDragEnd={e => {
        setCenterRectangleX(e.target.x())
        setCenterRectangleY(e.target.y())
      }}
    >

      <Rect
        x={0}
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
          width={selectionWidth}
          height={window.innerHeight}
        />
        <Image
          image={doubleArrowPath}
          ref={doubleArrowImageRef}
          x={150}
          y={window.innerHeight - 100}
          width={100}
          height={40}

        />

      </Group>

      <Rect
        x={selectionWidth}
        y={0}
        width={10000}
        height={window.innerHeight}
        fill="#E7E7E5"
        opacity={0.4}
      />

    </Group>
  )
}


export default AreaSelection;