import React from 'react';
import { Constant } from '@/resources';
import SelectOrg from './select-org';
import { InputArea, InputText } from '@/components/common/recruit-ai';
import UploadLogoBusiness from './upload-logo';
import OptionInput from './option';
import TaxCodeInput from './tax-code';

const InputsBusiness = props => {
  const { item } = props;

  return (
    <>
      {
        {
          [Constant.input_type.radio]: <SelectOrg {...props} />,
          [Constant.input_type.text]: <InputText {...props} />,
          [Constant.input_type.textarea]: (
            <InputArea {...props} customHeightArea="160" />
          ),
          [Constant.input_type.upload]: <UploadLogoBusiness {...props} />,
          [Constant.input_type.option]: <OptionInput {...props} />,
          [Constant.input_type.custom]: <TaxCodeInput {...props} />
        }[item.input_type]
      }
    </>
  );
};

export default InputsBusiness;
