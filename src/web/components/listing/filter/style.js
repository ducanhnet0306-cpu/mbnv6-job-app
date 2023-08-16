const { styled } = require('styled-components')

export const FilterWrapper = styled.div`
  display: flex;
`

export const FilterMain = styled.div`
  position: relative;
  padding: 0px 30px 0 10px;
  border: 1px solid var(--cement-lighter);
  border-radius: 8px;
  background: var(--state-white);
  cursor: pointer;
  font-size: 14px;
  white-space: nowrap;
  height: 36px;
  line-height: 36px;
  display: inline-block;
  text-align: center;
`
