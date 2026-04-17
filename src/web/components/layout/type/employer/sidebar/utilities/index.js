import { usePathname } from 'next/navigation';
import {
  SidebarItemWrapper,
  SidebarItemsContent,
  SidebarItemsTitle,
  SidebarItemsWrapper
} from '../style';

const Utilities = ({ data, onClickMenuItem }) => {
  const pathname = usePathname();

  return (
    <SidebarItemsWrapper>
      <SidebarItemsTitle>
        <img src={'/icons/menus/utilities.svg'} width={24} height={24} alt="" />
        <span>Tiện ích</span>
      </SidebarItemsTitle>
      <SidebarItemsContent>
        {data?.map(item => (
          <SidebarItemWrapper
            key={item.id}
            onClick={() => onClickMenuItem(item)}
            isActive={pathname.startsWith(item.url)}
          >
            <span className="content">{item.name}</span>
          </SidebarItemWrapper>
        ))}
      </SidebarItemsContent>
    </SidebarItemsWrapper>
  );
};

export default Utilities;
