import { Fragment } from 'react';
import { OptionsWrapper } from './style';
import {
  CheckboxItemAllWrapper,
  CheckboxItemWrapper,
  IconActive
} from '../modals/sub-modal/style';
import { LineHR } from '@/components/common';

const RenderTypeCheckbox = ({
  onClickJobTypeAll,
  isAllJobType,
  isActive,
  isActiveGroup,
  titleAll,
  optionsJobType,
  onClickJobTypeAllGroup,
  jobConfig,
  onClickJobType
}) => {
  console.log('optionsJobType: ', optionsJobType);

  return (
    <OptionsWrapper>
      <CheckboxItemWrapper onClick={onClickJobTypeAll}>
        <IconActive isActive={isAllJobType} />
        <span className="content-all">{titleAll}</span>
      </CheckboxItemWrapper>
      <LineHR />

      {Object.entries(optionsJobType).map(([key, value]) => (
        <Fragment key={key}>
          <CheckboxItemAllWrapper
            onClick={() => onClickJobTypeAllGroup(key)}
            isAll={isAllJobType}
          >
            <IconActive isAll={isAllJobType} isActive={isActiveGroup(key)} />
            <span className="content-job-all">
              {jobConfig.job_type_groups.find(e => e.code == key).name}
            </span>
          </CheckboxItemAllWrapper>

          {value.map(item => (
            <Fragment key={item.id}>
              <CheckboxItemWrapper
                onClick={() => onClickJobType(item, key)}
                isAll={isAllJobType}
                isAllGroup={isActiveGroup(key) && isActive(item)}
              >
                <IconActive
                  isActive={isActive(item)}
                  isAll={isAllJobType}
                  isAllGroup={isActiveGroup(key) && isActive(item)}
                />
                <span className="content-all">{item.name}</span>
              </CheckboxItemWrapper>

              <LineHR />
            </Fragment>
          ))}
        </Fragment>
      ))}
    </OptionsWrapper>
  );
};

export default RenderTypeCheckbox;
