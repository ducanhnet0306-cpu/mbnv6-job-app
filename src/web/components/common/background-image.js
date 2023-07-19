import styled from "styled-components";
import { CommonIcon } from "./icon";
import { device } from "styles/break-points";

const BackGroundWrapper = styled(CommonIcon)`
  ${props => {
    const d = `width:${props.widthSize};height:${props.heightSize};background-position:${props.position};`;
    if (props.widthMobile) {
      return (
        device.up.lg(d) +
        device.down.lg(
          `width:${props.widthMobile};height:${props.heightMobile};background-position:${props.positionMobile};`
        )
      );
    }
    return d;
  }}
  ${props => props.margin ?? ""}
`;
const BackgroundImageStatic = ({
  children,
  widthSize,
  heightSize,
  widthMobile,
  heightMobile,
  position,
  positionMobile,
  margin,
  className
}) => {
  return (
    <BackGroundWrapper
      className={className ?? ""}
      widthSize={widthSize}
      heightSize={heightSize}
      widthMobile={widthMobile}
      heightMobile={heightMobile}
      margin={margin}
      position={position}
      positionMobile={positionMobile}
    >
      {children}
    </BackGroundWrapper>
  );
};

export default BackgroundImageStatic;
