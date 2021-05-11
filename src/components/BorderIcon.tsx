import { Circle, Group } from 'react-konva';

type Props = {
  showMagnifier: Function;
  setPointePositionX: Function;
  setPointePositionY: Function;
  x: number;
  setx: Function;
  y: number;
  sety: Function;
};
const BorderIcon = ({ showMagnifier, setPointePositionX, setPointePositionY, x, setx, y, sety }: Props) => {

  return (

    <Group x={x} y={y} draggable
      onDragStart={e => {
        showMagnifier(true)
      }}
      onDragEnd={e => {
        showMagnifier(false)
      }}
      onDragMove={e => {
        setPointePositionX(e.target.x());
        setPointePositionY(e.target.y());
        setx(e.target.x());
        sety(e.target.y())
      }}>
      <Circle
        x={0}
        y={0}
        radius={35}

        width={40}
        height={40}
        // fill={"rgb(#DBDBDB,#DBDBDB,#DBDBDB, 0.2)"}
        fill={"rgb(219, 219, 219,0.7)"}
        stroke={"white"}
        strokeWidth={2}
      // opacity={0.7}
      />
      <Circle
        x={0}
        y={0}
        radius={10}
        width={13}
        height={13}
        fill={"white"}
      />

    </Group>
  )


};

export default BorderIcon;