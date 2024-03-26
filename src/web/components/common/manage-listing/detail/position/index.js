import { useAppContext } from '@/context';
import { device } from '@/styles/break-points';
import React, { useEffect, useState } from 'react';
import styled from 'styled-components';
import ViewBoxClassified from '../viewbox';
import { convertObjectToParam } from '@/utils/common';
import { filterServices } from '@/services';
import { useRouter } from 'next/router';
import { toast } from 'react-toastify';
import { Resources } from '@/resources';

const PositionClassifiedTitle = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;

  .title {
    font-family: Arial;
    font-size: 14px;
    font-weight: 700;
    line-height: 21px;
  }

  .link_to_list {
    display: flex;
    gap: 4px;
    cursor: pointer;

    .title {
      font-family: Arial;
      font-size: 12px;
      font-weight: 700;
      line-height: 18px;
      color: #084ab9;
    }
  }
`;

const PositionWrapper = styled.ul`
  margin: ${props => props.isMargin && '53px auto 0'};
  display: flex;
  align-items: center;
  justify-content: center;
  list-style: none;
  position: relative;
`;

const PositionItem = styled.li`
  background: ${props => props.bgrColor};
  width: 40px;
  height: 8px;
  ${device.down.lg`
    width: 27px;
    height: 6px;
  `}
  margin-right: 3px;
`;

const PositionNote = styled.div`
  position: absolute;
  color: ${props => props.bgrColor};
  padding: 2px 4px;
  background-color: var(--state-white);
  font-size: 12px;
  bottom: calc(100% + 20px);
  left: ${props => props.pos}px;
  font-weight: 700;
  border: 1px solid var(--state-white);
  box-shadow: 0px 1px 4px 0px #00000033;
  text-align: center;
  transform: translateX(-50%);
  .content {
    background-color: var(--state-white);
    position: relative;
    z-index: 2;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    height: 35px;
    .label {
      font-size: 12px;
      color: ${props => props.colorText};
    }
    .pos {
      font-size: 11px;
      margin-top: -4px;
      font-weight: normal;
      white-space: nowrap;
      background-color: var(--state-white);
    }
  }
  .triangle {
    position: absolute;
    z-index: 1;
    height: 25px;
    width: 25px;
    background-color: var(--state-white);
    bottom: 6px;
    box-shadow: 0px 1px 4px 0px #00000033;
    right: 50%;
    transform: rotate(45deg) translateX(70%);
  }
`;

const PositionClassifiedInfoViews = styled.div`
  display: flex;
  flex-direction: column;
  gap: 16px;
`;

const PushClassified = styled.div`
  font-family: Arial;
  font-size: 12px;
  line-height: 18px;
  color: #808089;
`;

const MessageWrapper = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 8px;

  span {
    font-family: Arial;
    font-size: 14px;
    line-height: 21px;

    ${device.down.md`
      font-size: 12px;
      line-height: 18px;
    `}
  }

  .message {
    display: flex;
    align-items: center;
  }
`;
const listBgr = [
  '#168D54',
  '#549C3E',
  '#88A82C',
  '#B5B31B',
  '#E5BE0A',
  '#FCB707',
  '#F49C14',
  '#ED7F22',
  '#E56230',
  '#DD453E'
];

const PositionClassified = ({ item, data, getDetailClassifiedsTracking }) => {
  const {
    state: {
      common: { isMobile }
    }
  } = useAppContext();
  const router = useRouter();

  const [isColor, setColor] = useState('');
  const [isLoading, setIsLoading] = useState(true);
  const posDirect = data.pos
    ? (isMobile ? 2.7 : 4.0) * data.pos + 3 * (Math.floor(data.pos / 10) - 1)
    : 0;

  //-----------------Effects--------------------
  useEffect(() => {
    setTimeout(() => {
      setIsLoading(false);
    }, 1000);
  }, []);

  useEffect(() => {
    setColor(getColorByPos(data));
    if (data.is_updating && !isLoading) {
      setTimeout(() => {
        getDetailClassifiedsTracking(item.id);
      }, 10000);
    }
  }, [data, isLoading]);

  //-----------------Functions--------------------
  const getColorByPos = val => {
    let pos = val.pos ? Math.floor(val.pos / 10) : 0;
    if (pos == 0) return '#168D54';
    let color;
    listBgr.forEach((item, index) => {
      if (pos == index + 1) {
        color = item;
      }
    });
    return color;
  };

  const onRedirectToListingClassified = async () => {
    if (data.filter) {
      const { job_type, city_id } = data.filter;
      const params = convertObjectToParam({ job_type, city_id });
      const resp = await filterServices.getFilterValues(params);

      if (resp.success && resp.data.url) {
        let url = resp.data.url;
        const listingParam = {};

        if (data.page > 1) {
          listingParam.page = data.page;
        }

        url += `#${convertObjectToParam(listingParam)}`;
        router.push(url);
      } else {
        toast.error(Resources.generalError);
      }
    }
  };

  return (
    <>
      <PositionClassifiedTitle>
        <span className="title">Vị trí tin đăng: </span>
        <span className="link_to_list" onClick={onRedirectToListingClassified}>
          <span className="title">Xem trên danh sách</span>
          <img src="/icons/quick-view-blue.svg" alt="" />
        </span>
      </PositionClassifiedTitle>

      <PositionWrapper isMargin={data.message ? false : true}>
        {data.message && data.message != '' ? (
          <MessageWrapper>
            <span className="message">{data.message}</span>
            <img src="/images/position-disable.png" alt="" />
          </MessageWrapper>
        ) : (
          <>
            {listBgr.map((bgr, index) => {
              return <PositionItem key={index} bgrColor={bgr} />;
            })}

            <PositionNote pos={posDirect + 3} colorText={isColor}>
              <div className="content">
                <p className="label">Trang {data.page}</p>

                <p className="pos">(Vị Trí {data.job_index})</p>
              </div>
              <div className="triangle"></div>
            </PositionNote>
          </>
        )}
      </PositionWrapper>

      <PositionClassifiedInfoViews>
        <PushClassified>{item.up_display}</PushClassified>
        <ViewBoxClassified
          dataBox1={item.total_views}
          dataBox2={0}
          dataBox3={0}
          titleBox1="Lượt xem tin"
          titleBox2="Lượt hiển thị"
          titleBox3="Tỉ lệ xem tin"
          titleTooltip="Dựa trên tỉ lệ giữa lượt xem so với lượt hiển thị"
        />
      </PositionClassifiedInfoViews>
    </>
  );
};

export default PositionClassified;
