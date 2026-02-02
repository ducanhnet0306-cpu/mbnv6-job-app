import React, { ButtonHTMLAttributes, FC } from 'react';

export type IconButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  icon: string;
  size?: number;
};

export const IconButton: FC<IconButtonProps> = ({
  icon,
  size = 24,
  className = '',
  ...props
}) => {
  return (
    <button
      type="button"
      className={`inline-flex items-center justify-center bg-center bg-no-repeat ${className}`}
      style={{
        width: size,
        height: size,
        backgroundImage: `url(${icon})`
      }}
      {...props}
    />
  );
};
