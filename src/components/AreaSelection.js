import React, { useEffect, useState, useRef } from "react";

import { Image, Rect, Group } from 'react-konva';




const AreaSelection = ({ x, setx, y, sety, x2, setx2, y2, sety2, x3, setx3, y3, sety3, x4, setx4, y4, sety4, centerRectangleX, centerRectangleY, setCenterRectangleX, setCenterRectangleY, selectionWidth, doubleArrowPath, doubleArrowImageRef }) => {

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
        setx(centerRectangleX + selectionWidth*0.1)
        sety(centerRectangleY + selectionWidth*0.2)
        setx2(centerRectangleX + selectionWidth*0.1)
        sety2(centerRectangleY + selectionWidth*1.65)
        setx4(centerRectangleX + selectionWidth*0.8)
        sety4(centerRectangleY + selectionWidth*0.2)
        setx3(centerRectangleX + selectionWidth*0.8)
        sety3(centerRectangleY + selectionWidth*1.65)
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