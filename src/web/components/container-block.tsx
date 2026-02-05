import React, { ReactNode } from 'react';

const ContainerWrapperV3 = ({ children }: { children: ReactNode }) => {
  return (
    <div
      className="
        relative
        w-full
        mx-auto
        p-0
        lg:max-w-[1240px]
      "
    >
      {children}
    </div>
  );
};

export default ContainerWrapperV3;
