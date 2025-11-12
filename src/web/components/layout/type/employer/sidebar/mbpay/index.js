import {
  Badge,
  DepositBadge,
  SidebarItemWrapper,
  SidebarItemsContent,
  SidebarItemsWrapper,
  SidebarOptions
} from '../style';
import styled from 'styled-components';
import { isAccountHasDeposit, numberWithDots } from '@/utils/common';
import MBPayRankInfo from './rank-info';
import { useAppContext } from '@/context';

const MBPayContent = styled.div`
  display: flex;
  flex-direction: column;
  margin: 0 8px;
  background-color: #f4f3f6;
  border-radius: 8px;
`;

const MBPayBalance = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 8px;

  .title {
    font-size: 12px;
    line-height: 18px;
    color: #64646d;
  }

  .balance {
    font-size: 13px;
    font-weight: 700;
    line-height: 20px;
  }
`;

const LineDash = styled.div`
  border: 1px dashed #dadcdf;
`;

const MBPayWallet = ({ data, account, authorized, onClickMenuItem }) => {
  const {
    state: {
      user: { self, loginInfo }
    }
  } = useAppContext();
  const isDeposit = isAccountHasDeposit(self, loginInfo);

  return (
    <SidebarItemsWrapper>
      <MBPayRankInfo />
      {authorized && (
        <MBPayContent>
          <MBPayBalance>
            <span className="title">Tài khoản chính</span>
            <span className="balance">
              {numberWithDots(account?.account_amount)} VNĐ
            </span>
          </MBPayBalance>

          <LineDash />

          <MBPayBalance>
            <span className="title">Khuyến mãi</span>
            <span className="balance">
              {numberWithDots(account?.account_bonus)} VNĐ
            </span>
          </MBPayBalance>
        </MBPayContent>
      )}
      <SidebarItemsContent>
        {data?.map(item => (
          <SidebarOptions key={item.id} onClick={() => onClickMenuItem(item)}>
            <SidebarItemWrapper>
              <img src={item.icon_url} width={24} height={24} alt="" />
              <span className="content">{item.name}</span>
            </SidebarItemWrapper>

            {item.code === 'deposit' && (
              <>
                {self?.has_deposit_reward ? (
                  <Badge>Tặng 15%</Badge>
                ) : (
                  isDeposit && <DepositBadge>Tặng thêm 50%</DepositBadge>
                )}
              </>
            )}
          </SidebarOptions>
        ))}
      </SidebarItemsContent>
    </SidebarItemsWrapper>
  );
};

export default MBPayWallet;
