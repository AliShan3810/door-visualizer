import { Image, Rect, Group } from 'react-konva';

type Props = {
  height: any;
  start: any;
  end: any;
  setStart: any;
  setEnd: any;
  selectionWidth: any;
  doubleArrowPath: any;
  doubleArrowImageRef: any;
};


const AreaSelection = ({ height, start, end, setStart, setEnd, selectionWidth, doubleArrowPath, doubleArrowImageRef }: Props) => {

  return (
    <Group
      x={start}
      y={end}
      draggable

      dragBoundFunc={function (pos) {

        return {
          x: pos.x,
          y: this.absolutePosition().y,
        };
      }}
      onDragMove={e => {
        setStart(e.target.x())
        setEnd(e.target.y())
      }}
      onDragEnd={e => {
        setStart(e.target.x())
        setEnd(e.target.y())
      }}
    >

      <Rect
        x={0}
        y={0}
        width={-10000}
        height={height}
        fill="#E7E7E5"

        opacity={0.4}
      />
      <Group>
        <Rect
          x={0}
          y={0}
          width={selectionWidth}
          height={height}
        />
        <Image
          image={doubleArrowPath}
          ref={doubleArrowImageRef}
          x={150}
          y={height - 100}
          width={100}
          height={40}

        />

      </Group>

      <Rect
        x={selectionWidth}
        y={0}
        width={10000}
        height={height}
        fill="#E7E7E5"
        opacity={0.4}
      />

    </Group>
  )
}


export default AreaSelection;