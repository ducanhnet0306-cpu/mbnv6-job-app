import React from 'react';
import { TitleUpload, WrapperUpload } from './styled';
import Suggestion from '../../suggestion/suggest';

const UploadContainer = props => {
  const { item } = props;
  return (
    <WrapperUpload>
      <TitleUpload>
        {item.label}
        {item.is_required && <span className="required"> *</span>}
      </TitleUpload>
      {props.children}
      <Suggestion suggest={item.suggest} />
    </WrapperUpload>
  );
};

export default UploadContainer;
