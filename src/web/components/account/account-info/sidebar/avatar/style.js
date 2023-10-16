import styled from 'styled-components';
import { Resources } from 'resources';

export const DivImgCropped = styled.div`
  width: 96px;
  height: 96px;
  border-radius: 50%;
  background-color: var(--cement-lighter);
  position: relative;
  margin: 0 auto;
  img {
    width: 100%;
    height: 100%;
    border-radius: 50%;
    object-fit: cover;
  }
`;
