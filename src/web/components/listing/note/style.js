import styled from "styled-components"
import { device } from "styles/break-points"

export const ContentClassifiedEmpty = styled.div`
  display: flex;
  flex-direction: row;
  align-items: center;
  background: #FFF1EB;
  border-radius: 8px;
  img {
    margin-right: 16px;
    width: 80px;
    height: 80px;
  }
  ${props => {
    if(props.isEmpty) {
      return device.up.lg`
        margin-top: 8px;
      `
    }
  }}
  ${device.up.lg`
    padding: 16px;
    margin-bottom: 16px;
  `}
  ${device.down.lg`
    img {
      margin-right: 10px;
      width: 60px;
      height: 60px;
    }
  `}
`
export const ExpireText = styled.p`
  margin-top: 12px;
  color: #C8152B;
  font-size: 16px;
`

export const EmptyText = styled.div`
  margin-top: 12px;
  h3 {
    line-height: 24px;
    font-size: 17px;
    color: var(--cement-darkest);
    font-weight: 700;
  }
  span {
    font-size : 15px;
    color: var(--cement-darkest);
    line-height: 22px;
    display: inline-block;
    margin-top: 4px;
  }
  ${device.down.lg`
    h3 {
      font-size: 18px;
    }
    span {
      font-size: 14px;
      line-height: 20px;
    }
  `}
`
