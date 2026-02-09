import { usePathname, useRouter } from 'next/navigation';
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
      <SidebarItemsTitle>Tiện ích</SidebarItemsTitle>
      <SidebarItemsContent>
        {data?.map(item => (
          <SidebarItemWrapper
            key={item.id}
            onClick={() => onClickMenuItem(item)}
            isActive={pathname.startsWith(item.url)}
          >
            <img src={item.icon_url} width={24} height={24} alt="" />
            <span className="content">{item.name}</span>
          </SidebarItemWrapper>
        ))}
      </SidebarItemsContent>
    </SidebarItemsWrapper>
  );
};

export default Utilities;
