import React from 'react';
import { Constant } from '@/resources';
import { InputArea, InputText } from '@/components/common/recruit-ai';
import UploadLogoBusiness from './upload-logo';
import OptionInput from './option';
import TaxCodeInput from './tax-code';
import UploadFile from './upload-file';
import EmailOrgInput from './upload-file/email';
import { inputs } from '../create';

const InputsBusiness = props => {
  const { item } = props;

  return (
    <>
      {
        {
          [Constant.input_type.text]: <InputText {...props} />,
          [Constant.input_type.textarea]: (
            <InputArea
              {...props}
              customHeightArea="160"
              register={
                item.name == inputs.about
                  ? {
                      ...props.register(item.name, {
                        validate: value =>
                          value.length <= item.length || `${item.message}`
                      })
                    }
                  : props.register
              }
            />
          ),
          [Constant.input_type.upload]: <UploadLogoBusiness {...props} />,
          [Constant.input_type.option]: <OptionInput {...props} />,
          [Constant.input_type.custom]: <TaxCodeInput {...props} />,
          [Constant.input_type.upload_files]: <UploadFile {...props} />,
          [Constant.input_type.email_org]: <EmailOrgInput {...props} />
        }[item.input_type]
      }
    </>
  );
};

export default InputsBusiness;
