import { Button } from '@/components/common/form';
import Popup, { PopupType } from '@/components/common/popup';
import { useAppContext } from '@/context';
import { SERVICE_ID } from '@/resources';
import { DetailService, detailServiceData } from './detail-service-data';
import SliderImageDetail from './slider-image-detail';
import { ServiceItem } from '@/components/client/buy-service/type';

interface Props {
  service: ServiceItem;
  onClose: () => void;
  onAddToCart: (service: ServiceItem) => void;
  isSubModal?: boolean;
}

const ServiceDetail: React.FC<Props> = props => {
  const { service, onClose, onAddToCart, isSubModal } = props;

  const detailService: DetailService = detailServiceData[service.service_id];

  const {
    state: {
      common: { isMobile }
    }
  } = useAppContext();

  const getBadgeById = (id: number): string => {
    if (id === SERVICE_ID.TOP_ADS) return 'Xem nhiều nhất';
    if (id === SERVICE_ID.PRO) return 'Mua nhiều nhất';
    return '';
  };

  const badgeText = getBadgeById(service.service_id);

  return (
    <Popup
      open
      width="650px"
      onClose={onClose}
      isSubModal={isSubModal}
      type={isMobile ? PopupType.pinBottom : PopupType.center}
      pinMarginTop="80px"
      headerConfig={{ title: 'Thông tin chi tiết dịch vụ' }}
      body={
        <div className="flex flex-col gap-4 px-4 py-4">
          <div className="flex flex-col gap-2">
            <div className="flex flex-col lg:flex-row lg:justify-between lg:items-center gap-2">
              <div className="flex items-center gap-2">
                <p className="text-xl font-semibold leading-[30px]">
                  {service.name}
                </p>

                {badgeText && (
                  <div className="flex justify-center items-center border border-solid border-[#FFC400] bg-[#FFF5C7] rounded-[4px] px-[6px] py-[2px]">
                    <p className="text-xs leading-[18px]">{badgeText}</p>
                  </div>
                )}
              </div>

              <div className="flex gap-1 items-center">
                <p className="text-[#084AB9] text-[15px] lg:text-lg leading-[22.5px] font-semibold lg:leading-[30px]">
                  {service.amount}
                </p>

                {service.display_amount && (
                  <p className="text-[13px] lg:text-[15px] leading-[19.5px] lg:leading-[22.5px] text-[#767676] line-through">
                    {service.display_amount}
                  </p>
                )}

                {service.discount && service.discount > 0 ? (
                  <div className="flex items-center justify-center gap-[10px] px-1 rounded bg-[#D93843]">
                    <p className="text-white text-[10px] font-semibold leading-[15px]">
                      -{service.discount}%
                    </p>
                  </div>
                ) : null}
              </div>
            </div>

            {service.description && (
              <p
                className="text-[13px] lg:text-[16px] lg:leading-[24px] text-[#425466]"
                dangerouslySetInnerHTML={{ __html: service.description }}
              />
            )}

            <div className="flex flex-col lg:flex-row gap-2">
              {detailService.display_time && (
                <p className="text-black text-xs lg:text-sm leading-[21px]">
                  {detailService.display_time}
                </p>
              )}

              {service.service_id !== SERVICE_ID.FREE && (
                <div className="w-[1px] bg-[#DADCDF] hidden lg:block"></div>
              )}

              {detailService.addon_time && (
                <p className="text-black text-xs lg:text-sm leading-[21px]">
                  {detailService.addon_time}
                </p>
              )}
            </div>
          </div>

          <div className="w-full h-[1px] bg-[#DADCDF]"></div>

          <div className="flex flex-col gap-4">
            <div className="flex flex-col gap-4">
              <p className="text-[16px] font-semibold leading-6">
                Các vị trí hiển thị
              </p>

              <SliderImageDetail images={detailService.images || []} />
            </div>

            {detailService.benefit && detailService.benefit.length > 0 && (
              <div className="flex flex-col gap-4">
                <p className="text-[16px] font-semibold leading-6">
                  Quyền lợi cộng thêm
                </p>

                <div className="flex flex-col gap-2">
                  {detailService.benefit.map(b => (
                    <div key={b} className="flex gap-1">
                      <img src="/icons/16/check-double.svg" alt="" />
                      <p className="text-[14px] leading-[21px]">{b}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      }
      footer={
        <Button variant="solidBlue" onClick={() => onAddToCart(service)}>
          Chọn mua dịch vụ
        </Button>
      }
    />
  );
};

export default ServiceDetail;
