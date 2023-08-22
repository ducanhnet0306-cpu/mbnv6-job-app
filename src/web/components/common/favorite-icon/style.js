const { styled } = require('styled-components');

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

  &:hover {
    background-color: rgba(255, 147, 98, 0.3);
  }
`;
