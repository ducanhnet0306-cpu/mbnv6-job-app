// import { useEffect, useState } from 'react';

// import { InputPlaceholder, InputWrapper, Input, InputSelect } from './style';
// import ModalMultiCheckBox from 'components/post/block/block-item/modal/modal-multicheckbox';
// import { validationsPostings } from 'utils/validation';
// import { Constant } from 'resources';

// export const InputMultiCheckbox = props => {
//   const {
//     item,
//     register,
//     setValue,
//     errors,
//     dataListAPI,
//     setDataListAPI,
//     config,
//     record,
//     setRecord,
//     modalLoading,
//     setModalLoading,
//     clearErrors,
//     isEdit
//   } = props;

//   const [active, setActive] = useState(false);
//   const [label, setLabel] = useState('');
//   const data = item.options ?? [];

//   useEffect(() => {
//     if (record[item.name] && record[item.name].length > 0) {
//       let temp = record[item.name];
//       let listTemp = [];
//       data.forEach(ele => {
//         temp.forEach(item => {
//           if (ele.id == item) {
//             listTemp.push(ele.name);
//           }
//         });
//       });
//       setLabel(listTemp.join(', '));
//       setValue(item.name, record[item.name]);
//     } else {
//       setLabel('');
//     }
//   }, [record]);

//   const openModal = () => {
//     if (isEdit ? !item.is_editable : false) return;
//     setActive(true);
//   };

//   const clearData = event => {
//     if (event.target == event.currentTarget) {
//       event.stopPropagation();
//       let temp = { ...record };
//       delete temp[item.name];
//       setRecord(temp);
//       setValue(item.name, []);
//     }
//   };

//   return (
//     <>
//       <InputWrapper
//         aria-invalid={!!errors[item.name]}
//         id={item.name}
//         widthItem={item.width}
//         fullWidth={record?.flow_id === Constant.subcategory_id.find_job}
//       >
//         <InputPlaceholder isShow={label != ''} error={!!errors[item.name]}>
//           {item.label} {item.is_required && <span>*</span>}
//         </InputPlaceholder>
//         <Input
//           {...register(item.name, validationsPostings(item))}
//           type="hidden"
//         />
//         <InputSelect
//           value={label}
//           handler={openModal}
//           clearData={clearData}
//           aria-invalid={item.is_required ? !!errors[item.name] : false}
//         />
//       </InputWrapper>
//       {active && (
//         <ModalMultiCheckBox
//           active={active}
//           setActive={setActive}
//           item={item}
//           setValue={setValue}
//           record={record}
//           setRecord={setRecord}
//           options={data}
//           config={config}
//           modalLoading={modalLoading}
//           setModalLoading={setModalLoading}
//           clearErrors={clearErrors}
//           dataListAPI={dataListAPI}
//           setDataListAPI={setDataListAPI}
//         />
//       )}
//     </>
//   );
// };
