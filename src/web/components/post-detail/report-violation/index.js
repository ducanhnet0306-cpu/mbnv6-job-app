import React from 'react';
import { Description, LogoWarning, WrapperReport } from './styled';

// báo cáo vi  pjam
const ReportViolation = ({ detail, setOpen }) => {
  console.log('detail >>>', detail);

  return (
    <WrapperReport>
      <LogoWarning />

      <Description>
        <div>
          {`Báo cáo mã tin ${detail.id}: Nếu phát hiện thông tin không chính xác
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
