import React, { Fragment, useEffect, useMemo, useState } from 'react';
import Meta from 'components/common/seo/meta';
import styled, { css } from 'styled-components';
import { MBNUrl, Resources } from '@/resources';
import { device } from '@/styles/break-points';
import { Button, ButtonVariant } from '@/components/common/form';
import { CardItem } from '../card/item';
import { useAppContext } from '@/context';
import { CardItemMobile } from '../card/item-mobile';
import { jobseekerServices } from '@/services';
import { toast } from 'react-toastify';
import { useRouter } from 'next/router';
import { PageLoader } from 'components/common';
import AutoApply from '../common/auto-apply';
import { typeList } from '@/pages/cong-viec-phu-hop';
import dynamic from 'next/dynamic';

const TurnOffPopup = dynamic(
  () => import('../common/auto-apply/turn-off-popup'),
  {
    ssr: false
  }
);

const ImgSrc = `${Resources.images.staticUrl}/images/suitable-jobs/`;
const activeColor = '#23A95D';
const disableColor = '#00000026';

const Wrapper = styled.div`
  width: 100%;
  display: flex;
  background: linear-gradient(180deg, #ecf6fe 0%, #ffede7 100%);
  flex: 1;
  flex-direction: column;
  position: relative;
`;

const HiddenMobile = css`
  ${device.down.lg`
  display: none;
  `}
`;

const TopLogo = styled.div`
  height: 267px;
  display: flex;
  position: relative;

  .slogan-logo {
    width: 100%;
    background: url(${ImgSrc}slogan-top.webp) center center no-repeat;

    ${device.down.lg(
      `background: url(${ImgSrc}slogan-mobile.webp) -110.785px -27.805px / 122.436% 135.613% no-repeat;`
    )}
    ${device.down.md(
      `background: url(${ImgSrc}slogan-mobile.webp) center center no-repeat;background-size: cover;`
    )}
  }
  ${device.down.lg`
    height: 198px;
  `}
  .blur {
    position: absolute;
    width: 100%;
    height: 69px;
    background: linear-gradient(180deg, #ffffff00 0%, #ecf6fe 100%);
    bottom: 0px;
  }
`;

const Main = styled.main`
  width: 100%;
  display: grid;
  grid-template-columns: auto minmax(auto, 700px) auto;
  justify-content: center;
  position: relative;
  ${device.down.lg`
    grid-template-columns: 1fr;
  `}
`;

const LeftImag = styled.div`
  display: flex;
  flex-direction: column;
  position: relative;
  height: 420px;
  ${HiddenMobile}
  @media (max-width: 1290px) {
    width: 250px;
  }
`;

const RightImg = styled.div`
  display: flex;
  flex-direction: column;
  position: relative;
  height: 477px;
  width: 316px;
  top: -69px;
  ${HiddenMobile}
  @media (max-width: 1290px) {
    width: 250px;
  }
`;

const MainContent = styled.div`
  display: flex;
  flex-direction: column;
  padding: 24px 16px;
  gap: 16px;
  border-radius: 16px;
  background-color: var(--state-white);
  margin-bottom: 32px;
  ${device.down.lg`
 margin-bottom: 16px;
  `}
  .bottom {
    margin-top: 24px;
    border-radius: 16px;
  }
  &.success {
    margin-bottom: 0px;
  }
`;

const Description = styled.div`
  display: flex;
  flex-direction: row;
  justify-content: space-between;
  padding-right: 12px;
  ${device.down.lg`
     flex-direction: column;
     gap: 24px;
     padding-right: 0px;
  `}
  .left {
    display: flex;
    flex-direction: row;
    font-size: 28px;
    font-weight: 700;
    line-height: 42px;
    align-items: center;
    gap: 16px;
    ${device.down.lg`
      gap: 4px;
      font-size: 18px;
      line-height: 27px;
      align-items: center;
   `}
    &::before {
      content: ' ';
      background: url(${ImgSrc}jobs-logo.webp) center center no-repeat;
      width: 48px;
      height: 48px;
      background-size: contain;

      ${device.down.lg`
        width: 24px;
        height: 24px;
      `}
    }
  }
`;

const CheckBox = styled.div`
  display: flex;
  flex-direction: row;
  align-items: center;
  gap: 8px;

  .label {
    font-size: 15px;
    font-weight: 700;
    line-height: 22.5px;
  }
  ${device.down.lg`
    padding: 0px;
    flex-direction: row-reverse;
    justify-content: flex-end;
   `}
`;

const WrapperList = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  flex: 1;
  gap: 16px;
  align-items: stretch;
`;

const WrapperButton = styled.div`
  width: 100%;
  position: sticky;
  z-index: 16;
  background: var(--state-white);
  box-shadow: 1px -1px 6px 0px rgba(0, 0, 1, 0.1);
  padding: 10px 4px;
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 24px;
  bottom: 0px;
  padding-bottom: 20px;
  .wrapper {
    width: 640px;
    display: flex;
    flex-direction: row;
    gap: 24px;
    .button-cancel {
      background-color: var(--state-white);
      &:hover {
        background-color: #d7fae0;
      }
    }
    ${device.down.lg`
      width: 100%;
      gap: 16px;
   `}
  }
  ${device.down.lg`
        padding: 10px 10px 26px 10px;
   `}
`;
const WrapperCheckBox = styled.div`
  display: flex;
  position: absolute;
  z-index: 16;
  top: 12px;
  right: 12px;
  cursor: pointer;
  width: 32px;
  height: 32px;
  ${device.down.lg`
      width: 24px;
      height: 24px;
  `}
  > span {
    width: 100%;
    height: 100%;
    border-radius: 4px;
    border: 1px solid #dadcdf;
    &.disable {
      background: url(${ImgSrc}check-active.svg) center center no-repeat;
      background-color: ${disableColor};
    }
    &.checked {
      background: url(${ImgSrc}check-active.svg) center center no-repeat;
      background-color: ${activeColor};
    }
    &:hover {
      opacity: 0.9;
    }
  }
`;

const WrapperItem = styled.div`
  display: flex;
  width: 100%;
  flex: 1;
  flex-direction: row;
  position: relative;
  .item-handle {
    width: 100%;
    ${device.down.lg`
      display: none;
     `}
    &.active {
      outline: solid 1px #23a95d;
    }
    .handle {
      width: calc(100% - 32px);
    }
  }
  .item-handle-mobile {
    ${device.up.lg`
      display: none;
    `}
    width: 100%;
    .handle-mobile {
      width: calc(100% - 32px);
    }
    &.active {
      outline: solid 1px #23a95d;
    }
  }
`;

const CheckAll = styled.div`
  width: 32px;
  height: 32px;
  z-index: 16;
  cursor: pointer;
  display: flex;
  ${device.down.lg`
        width: 24px;
        height: 24px;
  `}
  > span {
    border-radius: 4px;
    border: 1px solid #dadcdf;
    width: 100%;
    height: 100%;
    &.disable {
      background: url(${ImgSrc}check-active.svg) center center no-repeat;
      background-color: ${disableColor};
    }
    &.checked-all {
      background: url(${ImgSrc}check-active.svg) center center no-repeat;
      background-color: ${activeColor};
    }
  }
`;

const ListContent = styled.div`
  display: flex;
  flex-direction: column;
`;

const ContentApplyAll = styled.div`
  width: 100%;
  flex-direction: column;
  padding: 16px 0;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 16px;
  img {
    width: 280px;
    height: 200px;
  }
  .description {
    font-size: 20px;
    font-weight: 700;
    line-height: 30px;
    color: #078959;
  }
  .button {
    width: 100%;
    display: flex;
    flex-direction: row;
    gap: 24px;

    .left {
      background-color: var(--state-white);
      &:hover {
        background-color: #d7fae0;
      }
    }
  }

  ${device.down.lg`
   .description{
    font-size: 15px;
    line-height: 23px;
    text-align: center;
   }
  `}
`;

const LogoMBN = styled.div`
  display: flex;
  flex-direction: row;
  gap: 4px;
  height: 18px;
  position: absolute;
  top: 25px;
  left: 27px;
  align-items: center;

  span {
    font-size: 12px;
    font-weight: 400;
    line-height: 18px;
  }
  img {
    width: 107px;
    height: 16px;
    ${device.down.lg`
        width: 67px;
        height: 10px;
   `}
  }

  ${device.down.lg`
    top: 7px;
    left: 14px;
    span {
      font-size: 9px;
    }
  `}
`;
const BoxAutoApply = styled.div`
  display: flex;
  width: 100%;
  .content {
    width: 100%;
    .description {
      font-size: 13px;
      font-weight: 400;
      line-height: 20px;
      width: 90%;
      ${device.down.lg`
           width: 78%;
      `}
    }
  }
`;
const title = 'Gợi ý việc làm phù hợp';

const fieldApply = 'is_apply';

const SuggestSuitableJobs = props => {
  const router = useRouter();
  const {
    state: {
      user: { self, jobseeker }
    }
  } = useAppContext();
  const { listJos } = props;

  const [loading, setLoading] = useState(true);
  const [loadingButton, setLoadingButton] = useState(false);

  useEffect(() => {
    if (listJos?.msg) {
      router.replace(listJos.redirect_url);
      toast.error(listJos?.msg);
    } else {
      if (
        listJos[typeList.jobMatchings].length > 0 ||
        listJos[typeList.jobSimilars].length > 0
      ) {
        setLoading(false);
      }
    }
  }, [listJos, loading]);

  const hasJobMatchings = useMemo(
    () =>
      listJos[typeList.jobMatchings] &&
      listJos[typeList.jobMatchings].length > 0,
    [listJos]
  );
  const hasJobInterests = useMemo(
    () =>
      listJos[typeList.jobSimilars] && listJos[typeList.jobSimilars].length > 0,
    [listJos]
  );

  const [listMatchings, setListMatchings] = useState([]);
  const [listSimilar, SetListSimilar] = useState([]);

  const [checkAll, setCheckAll] = useState(true);
  const [checkAllInterests, setCheckAllInterests] = useState(false);

  const [itemChecked, setItemChecked] = useState([]);
  const [idsApplySuccess, setIdsApplySuccess] = useState([]);
  const [applyAllSuccess, setApplyAllSuccess] = useState(false);

  const [isOpenTurnOffPopup, setIsOpenTurnOffPopup] = useState(false);

  useEffect(() => {
    setListMatchings(
      hasJobMatchings
        ? listJos[typeList.jobMatchings].map(i => ({
            ...i,
            [fieldApply]: true
          }))
        : []
    );
  }, [hasJobMatchings]);

  useEffect(() => {
    SetListSimilar(hasJobInterests ? listJos[typeList.jobSimilars] : []);
  }, [hasJobInterests]);

  useEffect(() => {
    if (hasJobMatchings) {
      let ids = [];
      const checkItems = [];
      listJos[typeList.jobMatchings].map(i => {
        if (i[fieldApply]) {
          ids = [...ids, i.id];
        } else {
          const data = {
            recruiter_id: i.user_id,
            job_id: i.id
          };
          checkItems.push(data);
        }
      });
      const idsCurrent = new Set(ids);
      setIdsApplySuccess([...idsCurrent]);
      setItemChecked(checkItems);
    }
  }, [hasJobMatchings]);

  useEffect(() => {
    if (idsApplySuccess.length > 0) {
      const total =
        listJos[typeList.jobMatchings].length +
        listJos[typeList.jobSimilars].length;
      const isAll = idsApplySuccess.length == total;
      setApplyAllSuccess(isAll);
    }
  }, [listJos, idsApplySuccess, listMatchings, listSimilar]);

  // handle checkbox item
  const onClickCheckBoxItem = (item, type, index) => {
    let listTemp = itemChecked;
    const checkValue = !item[fieldApply];
    const idExit =
      itemChecked.length > 0 && itemChecked.find(i => i.job_id == item.id);

    if (!checkValue || idExit) {
      listTemp = itemChecked.filter(i => i.job_id != item.id);
    } else {
      const data = {
        recruiter_id: item.user_id,
        job_id: item.id
      };
      listTemp = [...itemChecked, ...[data]];
    }

    setItemChecked(listTemp);

    const newValue = {
      ...item,
      [fieldApply]: checkValue
    };
    updateWithStatus(index, newValue, type);
  };

  //update list
  const updateWithStatus = (index, newItem, type) => {
    const listByType =
      type == typeList.jobMatchings ? listMatchings : listSimilar;
    listByType[index] = newItem;
    if (type == typeList.jobMatchings) {
      setListMatchings(listByType);
      setCheckAll(listByType.every(i => i[fieldApply] == true));
    } else {
      SetListSimilar(listByType);
      setCheckAllInterests(listByType.every(i => i[fieldApply] == true));
    }
  };

  //handle checkbox all
  const onCheckAll = type => {
    const listTemp =
      type == typeList.jobMatchings ? listMatchings : listSimilar;
    const checkValue =
      type == typeList.jobMatchings ? checkAll : checkAllInterests;

    const newValue = !checkValue;

    const listNew = listTemp.map(item => ({
      ...item,
      [fieldApply]: !checkValue
    }));

    let ids = itemChecked;
    //checked
    if (newValue) {
      listTemp.map(i => {
        if (
          !ids.includes(i.id) &&
          !i[fieldApply] &&
          !idsApplySuccess.includes(i.id)
        ) {
          const data = {
            recruiter_id: i.user_id,
            job_id: i.id
          };
          ids.push(data);
        }
      });

      setItemChecked([...ids]);
    } else {
      let items = [];
      // cập nhât giữ nguyên itemChecked cho list còn lại
      const listCheckApplySuccess =
        type == typeList.jobMatchings ? listSimilar : listMatchings;
      listCheckApplySuccess.map(i => {
        if (i[fieldApply] && !idsApplySuccess.includes(i.id)) {
          const data = {
            recruiter_id: i.user_id,
            job_id: i.id
          };
          items.push(data);
        }
      });

      setItemChecked(items);
    }

    if (type == typeList.jobMatchings) {
      setListMatchings(listNew);
      setCheckAll(newValue);
    } else {
      SetListSimilar(listNew);
      setCheckAllInterests(newValue);
    }
  };

  const onApply = async () => {
    setLoadingButton(true);
    if (itemChecked.length <= 0) {
      setLoadingButton(false);
      toast.error('Vui lòng chọn tối thiểu 1 tin');
      return;
    }
    const params = { multi_apply_items: itemChecked };
    const listID = itemChecked.map(i => i.job_id) || [];
    const resp = await jobseekerServices.applyJobSuggest(params);
    if (resp.success) {
      const listId = [...idsApplySuccess, ...listID];
      const idsCurrent = new Set(listId);
      setIdsApplySuccess([...idsCurrent]);
      toast.success(resp.data.message);
      setItemChecked([]);
    } else {
      toast.error(resp.error.message);
    }
    setLoadingButton(false);
  };

  const onCancel = () => {
    if (itemChecked.length <= 0) {
      return;
    }
    //list gợi ý
    let listTemp = listMatchings.map(i => {
      if (i[fieldApply] && !idsApplySuccess.includes(i.id)) {
        return {
          ...i,
          [fieldApply]: false
        };
      } else {
        return i;
      }
    });
    setListMatchings(listTemp);
    setCheckAll(false);

    //list phù hợp
    let listInterestsTemp = listSimilar.map(i => {
      if (i[fieldApply] && !idsApplySuccess.includes(i.id)) {
        return {
          ...i,
          [fieldApply]: false
        };
      } else {
        return i;
      }
    });
    SetListSimilar(listInterestsTemp);
    setCheckAllInterests(false);
    setItemChecked([]);
  };

  const RenderCheckBox = ({ item, type, index }) => {
    const disable = idsApplySuccess.includes(item.id);
    return (
      <WrapperCheckBox onClick={() => onClickCheckBoxItem(item, type, index)}>
        <span
          className={disable ? 'disable' : item[fieldApply] ? 'checked' : ''}
        />
      </WrapperCheckBox>
    );
  };

  const checkBoxMatchings = () => {
    let disable = false;
    if (listMatchings.every(i => i[fieldApply])) {
      let all = true;
      listMatchings.map(list => {
        if (!idsApplySuccess.includes(list.id)) {
          all = false;
        }
      });
      disable = all;
    }
    return (
      <CheckBox>
        <span className="label">Chọn tất cả</span>
        <CheckAll onClick={() => onCheckAll(typeList.jobMatchings)}>
          <span
            className={disable ? 'disable' : checkAll ? 'checked-all' : ''}
          />
        </CheckAll>
      </CheckBox>
    );
  };

  const checkBoxInterests = () => {
    let disable = false;
    if (listSimilar.every(i => i[fieldApply])) {
      let all = true;
      listSimilar.map(list => {
        if (!idsApplySuccess.includes(list.id)) {
          all = false;
        }
      });
      disable = all;
    }
    return (
      <CheckBox onClick={() => onCheckAll(typeList.jobSimilars)}>
        <span className="label">Chọn tất cả</span>
        <CheckAll>
          <span
            className={
              disable ? 'disable' : checkAllInterests ? 'checked-all' : ''
            }
          />
        </CheckAll>
      </CheckBox>
    );
  };

  return (
    <>
      <Meta title={title} />

      {loading ? (
        <PageLoader />
      ) : (
        <Wrapper>
          <TopLogo>
            <LogoMBN>
              <span>Một sản phẩm của</span>
              <a href={MBNUrl} target="_blank">
                <img src="/images/logo-mbn.png" alt="logo MBN" />
              </a>
            </LogoMBN>
            <span className="slogan-logo" />
            <span className="blur"></span>
          </TopLogo>

          <Main id="main-content">
            <LeftImag>
              <img src={`${ImgSrc}logo-left.webp`} alt="" />
            </LeftImag>

            <ListContent>
              {applyAllSuccess ? (
                <MainContent className="success">
                  <Description>
                    <div className="left">Top job gợi ý – Đãi ngộ chất!</div>
                  </Description>
                  <ContentApplyAll>
                    <span className="description">
                      Quá cháy! Bạn đã ứng tuyển hết tất cả tin đăng rồi nè!
                    </span>
                    <img src={`${ImgSrc}applied-all.webp`} alt="" />

                    <div className="button">
                      <Button
                        variant={ButtonVariant.outlineGreen}
                        onClick={() =>
                          router.push(Resources.pages.manageListing)
                        }
                        className="left"
                      >
                        Quản lý hồ sơ
                      </Button>
                      <Button
                        variant={ButtonVariant.solidGreen}
                        onClick={() => router.push(listJos.redirect_url)}
                      >
                        Xem các tin đăng khác
                      </Button>
                    </div>
                  </ContentApplyAll>
                </MainContent>
              ) : (
                <>
                  {hasJobMatchings ? (
                    <MainContent hasJobInterests={hasJobInterests}>
                      <Description>
                        <div className="left">
                          Top job gợi ý – Đãi ngộ chất!
                        </div>
                        {checkBoxMatchings()}
                      </Description>

                      <WrapperList>
                        {listMatchings.map((item, index) => {
                          const active =
                            item[fieldApply] &&
                            !idsApplySuccess.includes(item.id);

                          return (
                            <Fragment key={item.id}>
                              <WrapperItem>
                                <CardItemMobile
                                  item={item}
                                  className={`item-handle-mobile ${
                                    active ? 'active' : ''
                                  } `}
                                  isListing={false}
                                  onClick={() => {}}
                                />
                                <CardItem
                                  item={item}
                                  isListing={false}
                                  onClick={() => {}}
                                  isActive={active}
                                />
                                <RenderCheckBox
                                  item={item}
                                  type={typeList.jobMatchings}
                                  index={index}
                                />
                              </WrapperItem>

                              {((listMatchings.length > 1 && index == 1) ||
                                listMatchings.length <= 1) && (
                                <BoxAutoApply>
                                  <AutoApply
                                    className="content"
                                    jobseeker={jobseeker}
                                    active={false}
                                    setActive={() => {}}
                                    renderContent={() => (
                                      <span className="description">
                                        Tìm được việc mới{' '}
                                        <b>chỉ trong 3 ngày!!!.</b> Ứng tuyển tự
                                        động mọi công việc phù hợp và hoàn toàn
                                        miễn phí.
                                      </span>
                                    )}
                                    onViewOffPopup={() =>
                                      setIsOpenTurnOffPopup(true)
                                    }
                                  />
                                  {/* <div className="left">
                                    <span className="title">
                                      🔥 Ứng tuyển tự động
                                    </span>
                                    <span className="description">
                                      Tìm được việc mới{' '}
                                      <b>chỉ trong 3 ngày!!!.</b> Ứng tuyển tự
                                      động mọi công việc phù hợp và hoàn toàn
                                      miễn phí.
                                    </span>
                                  </div>

                                  <div>
                                    <Switch
                                      checked={false}
                                      isSmall
                                      onChange={() => {}}
                                      isAutoApply={true}
                                    />
                                  </div> */}
                                </BoxAutoApply>
                              )}
                            </Fragment>
                          );
                        })}
                      </WrapperList>
                    </MainContent>
                  ) : null}

                  {hasJobInterests ? (
                    <MainContent className="bottom">
                      <Description>
                        <div className="left">Công việc phù hợp khác</div>

                        {checkBoxInterests()}
                      </Description>

                      <WrapperList>
                        {listSimilar.map((item, index) => {
                          const active =
                            item[fieldApply] &&
                            !idsApplySuccess.includes(item.id);
                          return (
                            <WrapperItem key={item.id}>
                              <CardItemMobile
                                item={item}
                                className={`item-handle-mobile ${
                                  active ? 'active' : ''
                                } `}
                                isListing={false}
                                onClick={() => {}}
                              />
                              <CardItem
                                item={item}
                                isListing={false}
                                onClick={() => {}}
                                isActive={active}
                              />
                              <RenderCheckBox
                                item={item}
                                type={typeList.jobSimilars}
                                index={index}
                              />
                            </WrapperItem>
                          );
                        })}
                      </WrapperList>
                    </MainContent>
                  ) : null}
                </>
              )}
            </ListContent>

            <RightImg>
              <img src={`${ImgSrc}logo-right.webp`} alt="" />
            </RightImg>
          </Main>
          {!applyAllSuccess && (
            <WrapperButton>
              <div className="wrapper">
                <Button
                  className="button-cancel"
                  variant={ButtonVariant.outlineGreen}
                  onClick={onCancel}
                >
                  Bỏ chọn
                </Button>
                <Button
                  variant={ButtonVariant.solidGreen}
                  onClick={onApply}
                  spinner={loadingButton}
                >
                  {`Ứng tuyển tin đăng (${itemChecked.length})`}
                </Button>
              </div>
            </WrapperButton>
          )}
        </Wrapper>
      )}

      {isOpenTurnOffPopup && (
        <TurnOffPopup
          onClose={() => setIsOpenTurnOffPopup(false)}
          jobseeker={jobseeker}
        />
      )}
    </>
  );
};

export default SuggestSuitableJobs;
