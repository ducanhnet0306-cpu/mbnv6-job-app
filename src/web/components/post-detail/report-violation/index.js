import React from 'react';
import { Description, LogoWarning, WrapperReport } from './styled';

// báo cáo vi  phạm
const ReportViolation = ({ code, setOpen }) => {
  return (
    <WrapperReport>
      <LogoWarning />
      <Description>
        <div>
          {`Báo cáo mã tin ${code}: Nếu phát hiện thông tin không chính xác
          hoặc có dấu hiệu lừa đảo hãy `}
          <span className="warning-detail" onClick={setOpen}>
            phản ánh với chúng tôi
          </span>
        </div>
      </Description>
    </WrapperReport>
  );
};

export default ReportViolation;
