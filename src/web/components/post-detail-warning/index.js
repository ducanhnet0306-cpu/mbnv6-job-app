import React from 'react';
import { WarningContainer, WarningContent } from './style';

const PostDetailWarning = ({ data }) => {
  return (
    <WarningContainer>
      <img
        className="pc-only"
        src="/icons/shield.svg"
        alt=""
        width={80}
        height={80}
      />

      <WarningContent>
        <div dangerouslySetInnerHTML={{ __html: data }} />
      </WarningContent>
    </WarningContainer>
  );
};

export default PostDetailWarning;
