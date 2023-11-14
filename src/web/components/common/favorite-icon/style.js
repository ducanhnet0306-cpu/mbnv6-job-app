import { size } from '@/styles/break-points';
import styled from 'styled-components';

export const FavoriteWrapper = styled.div`
  position: relative;
  width: ${props => props.width}px;
  height: ${props => props.height}px;
  cursor: pointer;
  padding: 4px;
  border-radius: 50%;

  background-color: ${props => (props.liked ? '#FF641E' : 'transparent')};

  img {
    width: 100%;
    height: 100%;
  }

  @media (min-width: ${size.lg}px) {
    &:hover {
      background-color: ${props => (props.liked ? '#f99d75' : '#dadcdf')};
    }
  }
`;
