// import { useRef, useState } from "react";
// import { useSelector } from "react-redux";
// import { Constant, Resources } from "resources";
// import styled from "styled-components";
// import { device } from "styles/break-points";
// import { handleOutSideClickMenu } from "utils/common";

// const IconArrow = styled.span`
//   background: url("${Resources.images.staticUrl}/icons/detail/arrow-down.svg");
//   background-repeat: no-repeat;
//   background-size: auto;
//   background-position: center;
//   width: 12px;
//   height: 12px;
//   margin-right: 16px;
// `;

// const InputPlaceholder = styled.span`
//   position: absolute;
//   left: 0;
//   top: 0;
//   padding: 0 10px;
//   background: #fff;
//   font-size: 12px;
//   color: #b1b3b5;
//   transform: translate(14px, -12px);
//   transform-origin: left top;
//   transition: color 200ms cubic-bezier(0, 0, 0.2, 1) 0ms,
//     transform 200ms cubic-bezier(0, 0, 0.2, 1) 0ms,
//     max-width 200ms cubic-bezier(0, 0, 0.2, 1) 0ms;
//   z-index: 1;
//   pointer-events: none;
//   user-select: none;
//   transition: all 0.2s;
//   span {
//     color: #c8152b;
//   }
//   &::disabled {
//     color: rgba(0, 0, 0, 0.15);
//     span {
//       color: rgba(0, 0, 0, 0.15);
//     }
//   }
// `;

// const InputWrapper = styled.div`
//   width: calc(100% - 4px);
//   &[aria-invalid="true"] {
//     border: 1px solid var(--state-negative);
//     margin-bottom: 34px !important;
//     opacity: 1 !important;
//   }
//   margin-bottom: 24px;
//   cursor: pointer;
//   height: 46px;
//   border: 1px solid #dadcdf;
//   border-radius: 8px;
//   position: relative;
//   transition: all 0.2s;
//   .input-number {
//     padding: 13px 9px 13px 13px;
//     display: block;
//     min-width: 0px;
//     width: 100%;
//     height: 100%;
//     border: 0px;
//     background: transparent;
//     cursor: text;
//     ${device.down.lg`
//       font-size: 14px;
//     `}
//   }
//   &.disabled {
//     cursor: not-allowed;
//     border: 1px solid rgba(0, 0, 0, 0.05);
//   }
//   input:-webkit-autofill,
//   input:-webkit-autofill:hover,
//   input:-webkit-autofill:focus,
//   input:-webkit-autofill:active {
//     transition: background-color 5000s ease-in-out 0s;
//   }
// `;

// const InputSelectWrapper = styled.div`
//   padding: 13px 0 13px 13px;
//   display: flex;
//   justify-content: space-between;
//   align-items: center;
//   min-width: 0px;
//   width: 100%;
//   height: 100%;
//   border: 0px;
//   background: transparent;
//   .value {
//     white-space: nowrap;
//     overflow: hidden;
//     text-overflow: ellipsis;
//     font-size: 14px;
//     width: calc(100% - 44px);
//     &.disabled {
//       color: rgba(0,0,0,0.15);
//     }
//   }
//   small {
//     background: #e6f7f0;
//     border-radius: 10px;
//     padding: 0 8px;
//     color: #078959;
//     font-size: 12px;
//     margin-left: 16px;
//   }
// `;

// const SelectOption = styled.div`
//   position: absolute;
//   top: calc(100% + 5px);
//   left: 0;
//   width: 100%;
//   border-radius: 8px;
//   background-color: var(--state-white);
//   box-shadow: 0px 1px 4px 0px rgba(0, 0, 0, 0.2);
//   z-index: 1000;
//   border: 1px solid #ecedef;
//   button {
//     text-align: left;
//     background-color: var(--state-white);
//     width: 100%;
//     display: block;
//     padding: 8px 16px;
//     color: var(--dark-darkest);
//     font-size: 14px;
//     font-style: normal;
//     font-weight: 400;
//     line-height: 20px;
//     &:hover {
//       background-color: var(--rug-lightest);
//     }
//     &:first-child {
//       border-top-left-radius: 8px;
//       border-top-right-radius: 8px;
//       border-bottom: 1px solid #ecedef;
//     }
//     &:last-child {
//       border-bottom-left-radius: 8px;
//       border-bottom-right-radius: 8px;
//     }
//   }
// `;

// const ShortListWrapper = styled.div`
//   width: 100%;
// `;

// const BusinessInformationBlock = styled.div`
//   ${props => props.isNoMargin ? '' : 'margin: 24px 0;'}
// `

// const NoteErrorBlock = styled.div`
//   margin-top: 8px;
//   h5 {
//     color: #BF1D28;
//     font-size: 13px;
//     font-weight: 400;
//     line-height: 150%;
//   }
//   ul {
//     margin: 4px 0 8px;
//     padding-left: 24px;
//     li {
//       color: #121212;
//       font-size: 12px;
//       font-weight: 400;
//       line-height: 150%;
//     }
//   }
//   .notice {
//     color: #B1B3B5;
//     font-size: 12px;
//     font-style: italic;
//     font-weight: 400;
//     line-height: 150%;
//   }
// `

// const BusinessInformationWrapper = styled.div`
//   width: calc(100% - 4px);
//   border: 1px solid #dadcdf;
//   border-radius: 8px;
//   ${props => props.maxWidth ? 'max-width: 400px;' : ''}
//   .wrapper {
//     display: flex;
//     align-items: end;
//     border-radius: 8px;
//     border: 1px solid var(--cement-lighter);
//     background-color: #f4f3f6;
//     padding: 12px;
//     .image-wrapper {
//       width: 80px;
//       height: 80px;
//       border-radius: 8px;
//       img {
//         width: 100%;
//         height: 100%;
//         object-fit: cover;
//         border-radius: 8px;
//       }
//     }
//     .infor {
//       width: calc(100% - 80px);
//       p {
//         color: #b1b3b5;
//         font-size: 12px;
//         font-style: normal;
//         font-weight: 700;
//         line-height: 150%;
//       }
//       h5 {
//         color: ${(props) => props.isBlur ? '#27272A' : '#b1b3b5'} ;
//         font-size: 14px;
//         font-style: normal;
//         font-weight: 400;
//         line-height: 150%;
//         margin: 4px 0;
//         min-height: 48px;
//       }
//       button {
//         border: none;
//         background: none;
//         color: #0b74e5;
//         font-size: 12px;
//         font-weight: 400;
//         line-height: 150%;
//         text-decoration-line: underline;
//       }
//     }
//   }
// `;

// const LoadingWrapper = styled.div`
//   background-color: #ffe880;
//   border-radius: 40px;
//   padding: 4px 8px;
//   display: inline-flex;
//   margin-bottom: 8px;
//   img {
//     width: 16px;
//     height: 16px;
//     margin-right: 4px;
//   }
//   span {
//     color: #000;
//     font-size: 12px;
//     font-style: normal;
//     font-weight: 400;
//     line-height: 150%;
//     white-space: nowrap;
//   }
// `;

// const ErrorWrapper = styled(LoadingWrapper)`
//   background-color: #ffb8bc;
// `;

// const ValidWrapper = styled(LoadingWrapper)`
//   background-color: #78DA90;
// `

// export const InputShortList = (props) => {
//   const { item, record, setRecord, setActiveBusiness } = props;
//   const { self } = useSelector((state) => state.authorize);

//   const optionRef = useRef(null);
//   const [activeOption, setActiveOption] = handleOutSideClickMenu(
//     optionRef,
//     false
//   );

//   const getName = () => {
//     let item = Object.keys(Constant.job_business_type).find(
//       (key) => Constant.job_business_type[key].code == record.job_business_type
//     );
//     if (item) return Constant.job_business_type[item].name;
//   };

//   const changeBussiness = (code) => {
//     let temp = { ...record };
//     temp.job_business_type = code;
//     setRecord(temp);
//     if (!self.has_business && code == Constant.job_business_type.business.code) {
//       setActiveBusiness(true)
//     }
//     setActiveOption(false);
//   };

//   if (!record.job_business_type) return null;

//   if (record.is_anonymous)
//   return (
//     <ShortListWrapper>
//       <InputWrapper
//         className="disabled"
//         id={item.name}
//         ref={optionRef}
//       >
//         <InputPlaceholder isShow={true}>
//           {item.label}
//           {item.is_required && <span>*</span>}
//         </InputPlaceholder>
//         <InputSelectWrapper disabled>
//           <span className="value disabled">{getName()}</span>
//         </InputSelectWrapper>
//       </InputWrapper>
//     </ShortListWrapper>
//   )
//   return (
//     <ShortListWrapper>
//       <InputWrapper
//         id={item.name}
//         onClick={() => setActiveOption(!activeOption)}
//         ref={optionRef}
//       >
//         <InputPlaceholder isShow={true}>
//           {item.label}
//           {item.is_required && <span>*</span>}
//         </InputPlaceholder>
//         <InputSelectWrapper onClick={() => setActiveOption(true)} isDisable={false}>
//           <span className="value">{getName()}</span>
//           <IconArrow />
//         </InputSelectWrapper>
//         {activeOption && (
//           <SelectOption>
//             <button
//               type="button"
//               onClick={() =>
//                 changeBussiness(Constant.job_business_type.business.code)
//               }
//             >
//               {Constant.job_business_type.business.name}
//             </button>
//             <button
//               type="button"
//               onClick={() =>
//                 changeBussiness(Constant.job_business_type.personal.code)
//               }
//             >
//               {Constant.job_business_type.personal.name}
//             </button>
//           </SelectOption>
//         )}
//       </InputWrapper>
//       {record.job_business_type == Constant.job_business_type.business.code && (
//         <InforBusiness
//           callback={() => setActiveBusiness(true)}
//           self={self}
//         />
//       )}
//     </ShortListWrapper>
//   );
// };

// const InforBusinessBadge = ({ self }) => {
//   if (!self.has_business) return null

//   return (
//     <>
//       {self.business.is_approved ? (
//         <>
//           {self.business.is_invalid ? (
//             <ErrorWrapper>
//               <img
//                 src={`${Resources.images.staticUrl}/images/post/invalid.svg`}
//                 alt=""
//               />
//               <span>{self.business.invalid_label ?? ""}</span>
//             </ErrorWrapper>
//           ) : (
//             <ValidWrapper>
//               <img
//                 src={`${Resources.images.staticUrl}/images/post/valid.svg`}
//                 alt=""
//               />
//               <span>Đã được duyệt</span>
//             </ValidWrapper>
//           )}
//         </>
//       ) : (
//         <LoadingWrapper>
//           <img
//             src={`${Resources.images.staticUrl}/images/post/loading.svg`}
//             alt=""
//           />
//           <span>Đang chờ duyệt</span>
//         </LoadingWrapper>
//       )}
//     </>
//   )
// }

// export const InforBusiness = ({ callback, self, maxWidth, isNoMargin, showErrNote }) => {
//   const showErr = showErrNote && self.business?.is_approved && self.business?.is_invalid
//   const defaultImage = `${Resources.images.staticUrl}/images/account/default-business.png`
//   return (
//     <BusinessInformationBlock isNoMargin={isNoMargin}>
//       <BusinessInformationWrapper maxWidth={maxWidth} isBlur={self.business?.is_approved && self.business?.is_invalid}>
//         <div className="wrapper">
//           <div className="infor">
//             <InforBusinessBadge self={self}/>
//             <p>Thông tin doanh nghiệp</p>
//             <h5>{self.has_business ? self.business.name : ''}</h5>
//             {self.has_business && self.business?.is_approved &&
//               <button className="edit" type="button" onClick={callback}>
//                 Chỉnh sửa thông tin doanh nghiệp
//               </button>
//             }
//           </div>
//           <div className="image-wrapper">
//             <img src={self.has_business ? self.business.image || defaultImage : defaultImage} alt="" />
//           </div>
//         </div>
//       </BusinessInformationWrapper>
//       {showErr &&
//         <NoteErrorBlock>
//           <h5>Chi tiết lỗi:</h5>
//           <ul>
//             {self.business.invalid_msg.map((item, index) => {
//               return (
//                 <li key={index}>{item}</li>
//               )
//             })}
//           </ul>
//           <p className="notice">* Nếu thay đổi công ty, cần liên hệ nhân viên chăm sóc để được hỗ trợ</p>
//         </NoteErrorBlock>
//       }
//     </BusinessInformationBlock>
//   );
// };
