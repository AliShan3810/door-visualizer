import React from "react";

import { Group } from 'react-konva';

import BorderIcon from './BorderIcon';
import BorderLine from './BorderLine';


type Props = {
  showMagnifier: Function;
  setPointePositionX: Function;
  setPointePositionY: Function;
  x: number;
  setx: Function;
  y: number;
  sety: Function;
  x2: number;
  setx2: Function;
  y2: number;
  sety2: Function;
  x3: number;
  setx3: Function;
  y3: number; 
  sety3: Function;
  x4: number;
  setx4: Function; 
  y4: number;
  sety4: Function;
};
const BorderSelection = ({ showMagnifier, setPointePositionX, setPointePositionY, x, setx, y, sety, x2, setx2, y2, sety2, x3, setx3, y3, sety3, x4, setx4, y4, sety4 }: Props) => {


  return (
    <Group>

      <BorderLine x={x} y={y} x2={x2} y2={y2} />
      <BorderLine x={x2} y={y2} x2={x3} y2={y3} />
      <BorderLine x={x4} y={y4} x2={x3} y2={y3} />
      <BorderLine x={x} y={y} x2={x4} y2={y4} />

      <BorderIcon  showMagnifier={showMagnifier}  setPointePositionX={setPointePositionX} setPointePositionY={setPointePositionY} x={x} y={y} setx={setx} sety={sety} />
      <BorderIcon showMagnifier={showMagnifier}  setPointePositionX={setPointePositionX} setPointePositionY={setPointePositionY} x={x2} y={y2} setx={setx2} sety={sety2} />
      <BorderIcon  showMagnifier={showMagnifier} setPointePositionX={setPointePositionX} setPointePositionY={setPointePositionY} x={x3} y={y3} setx={setx3} sety={sety3} />
      <BorderIcon  showMagnifier={showMagnifier} setPointePositionX={setPointePositionX} setPointePositionY={setPointePositionY} x={x4} y={y4} setx={setx4} sety={sety4} />


    </Group>
  )


};

export default BorderSelection;