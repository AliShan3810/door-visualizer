import { Line } from 'react-konva';

type Props = {
  x: number;
  y: number;
  x2: number;
  y2: number;
};
const BorderLine = ({ x, y, x2, y2 }: Props) => {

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