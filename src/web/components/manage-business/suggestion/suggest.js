import React from 'react';
import { Caption, SuggestItem, ViewMore, WrapperSuggest } from './styled';

const Suggestion = ({ suggest }) => {
  return (
    <WrapperSuggest>
      <Caption>
        <span className="icon"></span>
        <h4>{suggest.caption}</h4>
      </Caption>

      <SuggestItem>
        {suggest.suggest_items.map((item, index) => (
          <li key={index}>
            <span dangerouslySetInnerHTML={{ __html: item }}></span>
          </li>
        ))}
      </SuggestItem>

      {suggest?.url && (
        <ViewMore>
          <a href={suggest.url} target="_blank">
            {suggest.url_description}
          </a>
        </ViewMore>
      )}
    </WrapperSuggest>
  );
};

export default Suggestion;
