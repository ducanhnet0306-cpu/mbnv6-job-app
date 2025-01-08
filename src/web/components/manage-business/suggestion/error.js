import React, { useState } from 'react';
import { CaptionError, ErrorItem, WrapperError } from './styled';

const ErrorContent = ({ error, key }) => {
  const [hidden, setHidden] = useState(false);
  const listError = Object.values(error);

  return (
    <>
      {!hidden && (
        <WrapperError key={key}>
          <CaptionError>
            <div className="left-content">
              <span className="icon"></span> <h4>Có lỗi vi phạm!</h4>
            </div>

            <div className="button-close" onClick={() => setHidden(true)}>
              <img
                src="/icons/24/x-button.svg"
                alt="close"
                width={24}
                height={24}
              />
            </div>
          </CaptionError>

          <ErrorItem>
            {listError.map((item, index) => (
              <li key={index}>
                <span dangerouslySetInnerHTML={{ __html: item }}></span>
              </li>
            ))}
          </ErrorItem>
        </WrapperError>
      )}
    </>
  );
};

export default ErrorContent;
