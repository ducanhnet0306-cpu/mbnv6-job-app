import React, { useState } from 'react';
import { Description, LogoWarning, WrapperReport } from './styled';
import ModalReportViolation from './modal';
import PropTypes from 'prop-types';

// báo cáo vi  phạm
const ReportViolation = ({
  detail,
  isChildrenModal,
  isOnlyContent,
  openWithContent
}) => {
  const [openFormReport, setOpenFormReport] = useState(false);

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
            <span
              className="warning-detail"
              onClick={isOnlyContent ? openWithContent : onOpenFormReport}
            >
              phản ánh với chúng tôi.
            </span>
          </div>
        </Description>
      </WrapperReport>

      {/* Báo cáo vi phạm */}
      {openFormReport && !isOnlyContent && (
        <ModalReportViolation
          onClose={onCloseFormReport}
          detail={detail}
          open={openFormReport}
          isChildrenModal={isChildrenModal}
        />
      )}
    </>
  );
};

ModalReportViolation.propTypes = {
  /**
   * Chỉ có nội dung không có modal
   * Áp dụng cho trường hợp gọi Modal từ thành phần khác (z-index)
   */
  isOnlyContent: PropTypes.bool
};

ModalReportViolation.defaultProps = {
  isOnlyContent: false
};

export default ReportViolation;
