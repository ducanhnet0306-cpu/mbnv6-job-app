import { useAppContext } from '@/context';
import { useOnClickOutside } from '@/hooks/use-click-outside';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useMemo, useRef, useState } from 'react';
import styled from 'styled-components';

const ToolItemWrapper = styled.div`
  position: relative;
  display: flex;
  cursor: pointer;
  gap: 4px;
`;

const ToolName = styled.div`
  color: #27272a;
  font-size: 16px;
  font-weight: 600;
  line-height: 24px;
  user-select: none;
  white-space: nowrap;

  ${({ $isActive }) =>
    $isActive &&
    `
      color: #003A9B;
    `}
`;

const ToolContent = styled.div`
  display: flex;
  flex-direction: column;
  border-radius: 16px;
  box-shadow: 0 0 5.9px 0 rgba(0, 83, 125, 0.25);
  overflow: hidden;
  width: 240px;
  position: absolute;
  top: 30px;
  left: 0;
  z-index: 100;
`;

const ToolLink = styled(Link)`
  padding: 16px;
  border-bottom: 1px solid #e5e5e5;
  background: #fff;
  color: #27272a;
  font-size: 14px;
  line-height: 21px;

  &:last-child {
    border-bottom: none;
  }

  @media (min-width: 1024px) {
    &:hover {
      color: #084ab9;
    }
  }
`;

const Icon = styled.img`
  transform: ${({ $isActive }) => $isActive && 'rotate(180deg)'};
  transition: transform 0.2s ease-in-out;
`;

const ToolItem = ({
  tool,
  selectedTool,
  setSelectedTool,
  setOpenLogin,
  setStep,
  setReturnUrl
}) => {
  const {
    state: {
      user: { authorized, self, jobseeker }
    }
  } = useAppContext();
  const router = useRouter();
  const toolRef = useRef();
  const [showContent, setShowContent] = useState(false);

  const toggleContent = item => {
    if (selectedTool?.id === item.id) {
      setSelectedTool({});
    } else {
      setSelectedTool(item);
    }
    setShowContent(true);
  };

  useOnClickOutside(toolRef, () => {
    if (!showContent) return;
    setSelectedTool({});
    setShowContent(false);
  });

  const onClickLink = (e, item) => {
    e.preventDefault();
    e.stopPropagation();
    if (item.is_auth && !authorized) {
      setOpenLogin(true);
      setStep('login');
      setReturnUrl(item.url);
    } else {
      router.push(item.url);
    }
  };

  const isActiveTool = useMemo(() => {
    return selectedTool?.id === tool?.id;
  }, [selectedTool?.id]);

  const getSrcImg = useMemo(() => {
    const isActive = isActiveTool && showContent;
    return isActive
      ? '/icons/24/chevron-down-blue.svg'
      : '/icons/24/chevron-down-black.svg';
  }, [isActiveTool && showContent]);

  return (
    <ToolItemWrapper
      ref={toolRef}
      key={tool.id}
      onClick={() => toggleContent(tool)}
    >
      <ToolName $isActive={isActiveTool && showContent}>{tool.name}</ToolName>
      <Icon
        $isActive={isActiveTool && showContent}
        src={getSrcImg}
        width={24}
        height={24}
        alt=""
      />
      {showContent && isActiveTool && (
        <ToolContent>
          {tool.data.map(item => (
            <ToolLink
              key={item.id}
              href={item.url}
              onClick={e => onClickLink(e, item)}
            >
              {item.name}
            </ToolLink>
          ))}
        </ToolContent>
      )}
    </ToolItemWrapper>
  );
};

export default ToolItem;
