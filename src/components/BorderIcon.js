import React from "react";

import { Circle, Group } from 'react-konva';


const BorderIcon = ({ x, setx, y, sety }) => {

  return (

    <Group x={x} y={y} draggable
      onDragMove={e => {
        setx(e.target.x());
        sety(e.target.y())
      }}>
      <Circle
        x={0}
        y={0}

        width={40}
        height={40}
        // fill={"rgb(#DBDBDB,#DBDBDB,#DBDBDB, 0.2)"}
        fill={	"rgb(219, 219, 219,0.7)"}
        stroke={"white"}
        strokeWidth={2}
        // opacity={0.7}
      />
      <Circle
        x={0}
        y={0}

        width={13}
        height={13}
        fill={"white"}
      />

    </Group>
  )


};

export default BorderIcon;