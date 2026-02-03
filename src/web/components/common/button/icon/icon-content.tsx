import { ButtonHTMLAttributes, FC } from 'react';

type IconProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  icon: string;
  size?: number;
};

export const IconContent: FC<IconProps> = ({
  icon,
  size = 24,
  className = '',
  ...props
}) => {
  return (
    <span
      className={`
        inline-flex items-center justify-center
        bg-center bg-no-repeat bg-contain
        ${className}
      `}
      style={{
        width: size,
        height: size,
        minWidth: size,
        backgroundImage: `url(${icon})`
      }}
      {...props}
    />
  );
};
