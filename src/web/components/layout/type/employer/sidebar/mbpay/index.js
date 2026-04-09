import styled from 'styled-components';
import { isAccountHasDeposit, numberWithDots } from '@/utils/common';
import MBPayRankInfo from './rank-info';
import { useAppContext } from '@/context';
import { Resources } from '@/resources';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { redirectToMBN } from '@/hooks/use-redirect-to-mbn';

const MBPayContent = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
  padding: 8px 0;
`;

const MBPayBalance = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;

  .title {
    font-size: 12px;
    line-height: 18px;
    color: #64646d;
  }

  .balance {
    font-size: 12px;
    font-weight: 600;
    line-height: 18px;
  }
`;

const LineDash = styled.div`
  border: 1px dashed #c6c6c6;
`;

const SidebarItemsWrapper = styled.div`
  display: flex;
  gap: 8px;
  flex-direction: column;
  border-radius: 8px;
  border: 1px solid #dadcdf;
  background: #fff;
  margin: 0 12px;
  position: relative;
  overflow: hidden;

  ${props =>
    props.isSale ? 'padding: 8px 12px 33px;' : 'padding: 8px 12px 12px;'}
`;

const DepositWrapper = styled.div`
  position: relative;
  width: 100%;
  border-radius: 6px;
  border: 1px solid rgba(255, 255, 255, 0);
  background: #084ab9;
  padding: 6px 12px;

  > a {
    display: flex;
    gap: 8px;
    align-items: center;
    justify-content: center;

    > span {
      color: #fff;
      font-size: 14px;
      font-weight: 700;
      line-height: 21px;
    }
  }
`;

const DepositManage = styled.div`
  width: calc(100% - 9px);
  position: absolute;
  height: 21px;
  bottom: -22px;
  left: 4.5px;
  background: linear-gradient(to right, #e3f2fd 0%, #fff9e6 100%);
  border-radius: 0 0 8px 8px;
  box-shadow: 0 0 1px 0 rgba(0, 0, 0, 0.16);
  display: flex;
  justify-content: center;
  align-items: center;
  .content {
    display: flex;
    flex-direction: row;
    gap: 2px;
    justify-content: center;
    align-items: center;
    .icon {
      content: ' ';
      min-width: 14px;
      height: 14px;
      background: url('/icons/14/gift-blue.svg') center center no-repeat;
    }
    div {
      color: #1d4b8e;
      font-size: 11px;
      font-weight: 700;
      line-height: 18px;
      letter-spacing: 0.055px;
    }
  }
`;

const MBPayWallet = ({ account, authorized }) => {
  const {
    state: {
      user: { loginInfo }
    }
  } = useAppContext();

  const pathname = usePathname();

  // Flag Nạp đầu
  const isDeposit = isAccountHasDeposit(loginInfo);

  const onDeposit = e => {
    e.stopPropagation();
    const returnUrl = `${Resources.url.rootUrl}${pathname}`;
    redirectToMBN(
      Resources.mbnPages.deposit({ returnUrl: returnUrl }),
      true,
      false
    );
  };

  return (
    <SidebarItemsWrapper isSale={isDeposit}>
      <MBPayRankInfo />
      {authorized && (
        <MBPayContent>
          <MBPayBalance>
            <span className="title">Tài khoản chính:</span>
            <span className="balance">
              {numberWithDots(account?.account_amount)} VNĐ
            </span>
          </MBPayBalance>

          <MBPayBalance>
            <span className="title">Khuyến mãi:</span>
            <span className="balance">
              {numberWithDots(account?.account_bonus)} VNĐ
            </span>
          </MBPayBalance>

          <LineDash />

          <MBPayBalance>
            <span className="title">Hạn sử dụng:</span>
            <span className="title">{account?.account_expired_display}</span>
          </MBPayBalance>

          <DepositWrapper>
            <Link href={Resources.mbnPages.deposit()} onClick={onDeposit}>
              <img
                src={'/icons/20/plus-white.svg'}
                width={20}
                height={20}
                alt=""
              />
              <span>Nạp tiền ngay</span>
            </Link>

            {isDeposit && (
              <DepositManage>
                <div className="content">
                  <span className="icon" />
                  <div>Tặng 50% lần nạp đầu tiên</div>
                </div>
              </DepositManage>
            )}
          </DepositWrapper>
        </MBPayContent>
      )}
    </SidebarItemsWrapper>
  );
};

export default MBPayWallet;
