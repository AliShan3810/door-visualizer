import { Line } from 'react-konva';

type Props = {
  x: any;
  setx: any;
  y: any;
  sety: any;
  x2: any;
  setx2: any;
  y2: any;
  sety2: any;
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