import { Button } from '@/components/common/form';
import Popup, { PopupType } from '@/components/common/popup';
import { useAppContext } from '@/context';
import { BENEFIT_DATA } from '@/resources/benefit';
import { classifiedServices } from '@/services';
import React, { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import { toast } from 'react-toastify';
import { InputText } from '../input-text';
import { Constant } from '@/resources';

const INPUT_DATA = [
  {
    id: 1,
    placeholder: `Đãi ngộ (1)`,
    label: `Đãi ngộ (1)`,
    name: 'benefits.0',
    max_length: 100
  },
  {
    id: 2,
    placeholder: `Đãi ngộ (2)`,
    label: `Đãi ngộ (2)`,
    name: 'benefits.1',
    max_length: 100
  },
  {
    id: 3,
    placeholder: `Đãi ngộ (3)`,
    label: `Đãi ngộ (3)`,
    name: 'benefits.2',
    max_length: 100
  }
];

const BenefitPopup = ({ onClose, classified, fetchAfterAction }) => {
  const {
    state: {
      common: { isMobile }
    }
  } = useAppContext();

  const {
    handleSubmit,
    register,
    setValue,
    watch,
    formState: { errors }
  } = useForm();

  const [benefits, setBenefits] = useState([]);
  const [classifiedDetail, setClassifiedDetail] = useState({});

  const watchBenefits = watch('benefits') || [];

  useEffect(() => {
    const getRandomBenefit = [...BENEFIT_DATA]
      .sort(() => Math.random() - 0.5)
      .slice(0, 5);
    setBenefits(getRandomBenefit);
  }, []);

  useEffect(() => {
    const getClassified = async () => {
      const resp = await classifiedServices.getEdit({ id: classified.id });

      if (resp.success) {
        setClassifiedDetail(resp.data);
      }
    };

    getClassified();
  }, [classified.id]);

  const onSubmit = async data => {
    const benefitsString = data.benefits.filter(b => b?.trim()).join('@-@');
    const body = {
      ...classifiedDetail,
      benefits: benefitsString,
      source_id: Constant.sourceId.vln
    };
    const resp = await classifiedServices.putClassified(body);
    if (resp.success) {
      toast.success('Đã lưu nội dung thành công');
      fetchAfterAction();
      onClose();
    } else {
      toast.error(resp.error?.message);
    }
  };

  const onClickSuggest = suggest => {
    if (watchBenefits.includes(suggest.name)) return;

    const emptyIndex = watchBenefits.findIndex(b => !b);

    if (emptyIndex === -1) return;

    setValue(`benefits.${emptyIndex}`, suggest.name, {
      shouldDirty: true,
      shouldValidate: true
    });
  };

  const onRemoveSuggest = (suggest, e) => {
    e.preventDefault();
    e.stopPropagation();
    if (!watchBenefits.includes(suggest.name)) return;
    const index = watchBenefits.findIndex(b => b === suggest.name);
    setValue(`benefits.${index}`, '');
  };

  return (
    <Popup
      open
      onClose={onClose}
      width="560px"
      type={isMobile ? PopupType.pinBottom : PopupType.center}
      pinMarginTop="85px"
      headerConfig={{ title: 'Bổ sung thông tin "Đãi ngộ hấp dẫn"' }}
      body={
        <div className="flex flex-col gap-6 px-6 py-4">
          <div className="flex flex-col gap-4">
            <p className="text-sm text-black">
              Tin đăng của bạn được hiển thị thêm 3 lý do ứng viên nên ứng
              tuyển. Cung cấp thêm thông tin để chúng tôi giúp bạn nổi bật hơn
              nhé!
            </p>

            <form
              className="flex flex-col gap-4"
              id="suggest"
              onSubmit={handleSubmit(onSubmit)}
            >
              {INPUT_DATA.map(i => (
                <InputText
                  item={i}
                  register={register}
                  setValue={setValue}
                  errors={errors}
                  key={i.id}
                  watch={watch}
                />
              ))}
            </form>
          </div>

          <div className="flex flex-col gap-2">
            <p className="text-sm text-black">Gợi ý dành cho bạn:</p>
            <div className="flex gap-2 flex-wrap">
              {benefits.map(b => {
                const data = watch();
                const isActive = data.benefits.includes(b.name);
                const isFull = data.benefits.every(b => b && b.trim() !== '');
                return (
                  <div
                    className={`flex gap-1 items-center rounded-lg px-4 py-2 cursor-pointer select-none ${
                      isActive
                        ? 'bg-[#ECF6FE]'
                        : isFull
                        ? 'bg-[#F4F3F6]'
                        : 'bg-[#F4F3F6]'
                    }`}
                    onClick={() => onClickSuggest(b)}
                    key={b.id}
                  >
                    <div
                      className={`text-sm ${
                        isActive
                          ? 'text-[#084AB9]'
                          : isFull
                          ? 'text-[#ADADAD]'
                          : 'text-[#474747]'
                      }`}
                    >
                      {b.name}
                    </div>

                    {isActive && (
                      <img
                        src="/icons/16/x-blue.svg"
                        width={16}
                        height={16}
                        alt=""
                        onClick={e => onRemoveSuggest(b, e)}
                      />
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      }
      footer={
        <div className="flex gap-1 w-full">
          <Button variant={'outline'} onClick={onClose}>
            Bổ sung sau
          </Button>

          <Button form="suggest" type="submit" variant={'solidBlue'}>
            Hoàn tất
          </Button>
        </div>
      }
    />
  );
};

export default BenefitPopup;
