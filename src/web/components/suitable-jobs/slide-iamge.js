import styled from 'styled-components';
import { device } from './styled';
import Image from 'next/image';

const SideImagesContainer = styled.div`
  position: absolute;
  width: 100%;
  height: 100%;
  pointer-events: none;
`;

const LeftWorker = styled.div`
  position: absolute;
  left: -160px;
  top: 100px;

  ${device.down.xxl`
  display: none;
`};
`;

const RightWorker = styled.div`
  position: absolute;
  right: -160px;
  top: 100px;

  ${device.down.xxl`
  display: none;
`};
`;

const HiringBadge = styled.div`
  position: absolute;
  top: 20px;
  right: 20px;
  background-color: #ff6600;
  color: white;
  padding: 10px 15px;
  border-radius: 50%;
  transform: rotate(15deg);
  width: 100px;
  height: 100px;
  display: flex;
  align-items: center;
  justify-content: center;
  text-align: center;
  font-weight: 700;
  z-index: 1;
`;

const BadgeText = styled.div`
  display: flex;
  flex-direction: column;
  font-size: 14px;
  line-height: 1.2;
`;

const SideImages = () => {
  return (
    <SideImagesContainer>
      <LeftWorker>
        <Image
          src="/placeholder.svg?height=300&width=150"
          alt="Hinh 2"
          width={150}
          height={300}
        />
      </LeftWorker>

      <RightWorker>
        <Image
          src="/placeholder.svg?height=300&width=150"
          alt="Hinh 2"
          width={150}
          height={300}
        />
      </RightWorker>
    </SideImagesContainer>
  );
};

export default SideImages;
