import { useEffect, useState } from 'react';
import DisplayService from './display-service';
import ServiceItem from './common-service';
import { ServiceWrapper } from './style';

const ServiceList = ({ classified, onShowDetail, serviceSetting }) => {
  const displayService = serviceSetting.display || {};

  const [isCheck, setIsCheck] = useState(false);
  const [valueDisplay, setValueDisplay] = useState(null);

  useEffect(() => {
    // Set default value.
    if (serviceSetting && !valueDisplay) {
      setValueDisplay(
        displayService.prices?.find(item => item.id === displayService.price.id)
      );
    }
  }, [serviceSetting]);

  const onChangeOption = item => {};

  const onAddToCart = type => {};

  const onChangeCheck = () => {
    setIsCheck(!isCheck);
  };

  return (
    <>
      {/* Dịch vụ hiển thị. */}
      <DisplayService
        onChangeOption={onChangeOption}
        onAddToCart={onAddToCart}
        onChangeCheck={onChangeCheck}
        classified={classified}
        isCheck={isCheck}
        isHaveCheck={classified.required_buy_display}
        valueDisplay={valueDisplay}
        setValueDisplay={setValueDisplay}
        optionsDisplay={displayService.prices}
      />

      {/* Các loại dịch vụ khác (addon, candidate, ...). */}
      <ServiceWrapper>
        <ServiceItem
          title="Gia tăng hiệu quả"
          items={serviceSetting.addons}
          onShowDetail={onShowDetail}
        />

        <ServiceItem
          title="Hồ sơ ứng viên"
          items={serviceSetting.candidates}
          onShowDetail={onShowDetail}
        />
      </ServiceWrapper>
    </>
  );
};

export default ServiceList;
