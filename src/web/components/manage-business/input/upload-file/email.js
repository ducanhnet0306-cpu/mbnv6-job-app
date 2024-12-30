import React from 'react';
import UploadContainer from './upload-container';
import { InputText } from '@/components/common/recruit-ai';

const validationEmail = () => ({
  required: 'Vui lòng nhập email',
  validate: value =>
    value.length == 0 ||
    /^([a-zA-Z0-9_\-\.]+)@([a-zA-Z0-9_\-\.]+)\.([a-zA-Z]{2,5})$/.test(value) ||
    'Email sai định dạng, vui lòng kiểm tra lại'
});

const EmailOrgInput = props => {
  const { item } = props;
  return (
    <UploadContainer {...props}>
      <InputText
        {...props}
        register={{
          ...props.register(item.name, {
            ...validationEmail()
          })
        }}
      />
    </UploadContainer>
  );
};

export default EmailOrgInput;
