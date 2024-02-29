import React, { useEffect, useState } from 'react';
import { ManageListingListPCContainer, ManageListingListPCItem } from './style';
import { manageServices } from '@/services/manage-services';

const ManageListingListPC = ({ classifieds }) => {
  const [dataTracking, setDataTracking] = useState({});
  const [classifiedTracking, setClassifiedTracking] = useState([]);

  useEffect(() => {
    if (classifieds.length > 0) {
      let list = [];
      classifieds.forEach(item => list.push(item.id));
      getClassifiedsTracking(list);
    }
  }, [classifieds]);

  const getClassifiedsTracking = async list => {
    const resp = await manageServices.getClassifiedsTracking({
      classified_id: list
    });

    if (resp.success) {
      setClassifiedTracking(resp.data);
    }
  };

  const updateDataTracking = async id => {
    setDataTracking({
      is_updating: true,
      message: 'Đang cập nhật'
    });

    setTimeout(async () => {
      const resp = await manageServices.getClassifiedsTracking({
        classified_id: [id]
      });

      if (resp.success) {
        setDataTracking(resp.data[0]);
      }
    }, 5000);
  };

  console.log('classifieds', classifieds);

  return (
    <ManageListingListPCContainer>
      {classifieds &&
        classifieds.map(classified => (
          <ManageListingListPCItem
            item={classified}
            dataTracking={dataTracking}
            setDataTracking={setDataTracking}
            updateDataTracking={updateDataTracking}
            classifiedTracking={classifiedTracking}
          />
        ))}
    </ManageListingListPCContainer>
  );
};

export default ManageListingListPC;
