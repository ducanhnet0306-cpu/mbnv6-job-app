import React, { useEffect, useState } from 'react';
import { Description, LogoWarning, WrapperReport } from './styled';
import { bodyOverflow } from '@/utils/common';
import ModalReportViolation from './modal';

// báo cáo vi  phạm
const ReportViolation = ({ detail }) => {
  const [openFormReport, setOpenFormReport] = useState(false);

  useEffect(() => {
    bodyOverflow(openFormReport);
    return () => bodyOverflow(false);
  }, [openFormReport]);

  //Handle form Báo cáo vi phạm
  const onCloseFormReport = () => setOpenFormReport(false);
  const onOpenFormReport = () => setOpenFormReport(true);

  return (
    <>
      <WrapperReport>
        <LogoWarning />
        <Description>
          <div>
            {`Báo cáo mã tin ${detail?.id}: Nếu phát hiện thông tin không chính xác
          hoặc có dấu hiệu lừa đảo hãy `}
            <span className="warning-detail" onClick={onOpenFormReport}>
              phản ánh với chúng tôi
            </span>
          </div>
        </Description>
      </WrapperReport>

      {/* Báo cáo vi phạm */}
      {openFormReport && (
        <ModalReportViolation
          onClose={onCloseFormReport}
          detail={detail}
          open={setOpenFormReport}
        />
      )}
    </>
  );
};

export default ReportViolation;
