import { displayMobile, displayPC } from '@/components/common';
import { jobConst, toolConst } from '@/resources';
import styled from 'styled-components';
import ToolItem from './tool-item';
import { useState } from 'react';

const HeaderToolWrapper = styled.div`
  display: none;
  width: 100%;

  ${props => (props.$showToolPC ? displayPC : null)}
  ${props => (props.$showToolMobile ? displayMobile : null)}
`;

const HeaderToolItemWrapper = styled.div`
  display: flex;
  gap: 24px;
  align-items: center;
`;

const HeaderToolData = [
  { id: 1, name: 'Việc làm', data: jobConst },
  { id: 2, name: 'Công cụ', data: toolConst }
];

const HeaderTool = ({ config, setOpenLogin, setStep, setReturnUrl }) => {
  const [selectedTool, setSelectedTool] = useState({});
  return (
    <HeaderToolWrapper
      $showToolPC={config?.desktop?.header?.showTool}
      $showToolMobile={config?.mobile?.header?.showTool}
    >
      <HeaderToolItemWrapper>
        {HeaderToolData.map(tool => (
          <ToolItem
            key={tool.id}
            tool={tool}
            selectedTool={selectedTool}
            setSelectedTool={setSelectedTool}
            setOpenLogin={setOpenLogin}
            setStep={setStep}
            setReturnUrl={setReturnUrl}
          />
        ))}
      </HeaderToolItemWrapper>
    </HeaderToolWrapper>
  );
};

export default HeaderTool;
