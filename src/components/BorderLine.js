import React from "react";
import { Line } from 'react-konva';

const BorderLine = ({ x, y, x2, y2 }) => {

  return (

    <Line
      points={[x, y, x2, y2]}
      stroke={'white'}
      strokeWidth={5}
      lineCap={'round'}
      lineJoin={'round'}
    />

  )


};

export default BorderLine;