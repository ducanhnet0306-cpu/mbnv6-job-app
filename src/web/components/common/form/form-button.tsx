export type ButtonSize = 'large' | 'medium' | 'small';

export type ButtonVariant =
  | 'default'
  | 'outline'
  | 'solidGreen'
  | 'solidBlue'
  | 'ghost'
  | 'solidAqua'
  | 'ghostBlueColor'
  | 'outlineGray'
  | 'rounded'
  | 'blueRounded'
  | 'solidDarker'
  | 'outlineDarker'
  | 'outlineGreen'
  | 'outlineWhiteGreen';

const sizeClasses: Record<ButtonSize, string> = {
  large: 'h-10 px-4 text-[15px] leading-[22.5px] gap-2 [&>img]:w-6 [&>img]:h-6',
  medium: 'h-8 px-3 text-sm leading-[21px] gap-2 [&>img]:w-5 [&>img]:h-5',
  small:
    'h-6 px-2 py-[3px] text-xs leading-[18px] rounded-md gap-1 [&>img]:w-4 [&>img]:h-4'
};

const variantClasses: Record<ButtonVariant, string> = {
  default:
    'bg-[var(--gray30)] text-[#212325] border-0 disabled:bg-[var(--lighter)] disabled:cursor-not-allowed disabled:[&>img]:opacity-50',

  outline:
    'bg-[var(--state-white)] text-[var(--default)] border border-solid border-[var(--default)] hover:bg-[var(--cement-lightest)] disabled:bg-[var(--cement-lighter)] disabled:border-0 disabled:cursor-not-allowed disabled:[&>img]:opacity-50',

  outlineGray:
    'bg-white text-[#212325] border border-solid border-[#212325] hover:bg-[var(--cement-lightest)] disabled:bg-[var(--cement-lighter)] disabled:cursor-not-allowed disabled:[&>img]:opacity-50',

  solidGreen:
    'bg-[var(--green-default)] text-white hover:bg-[#23a95db3] disabled:bg-[#0000001f] disabled:text-[#00000026] disabled:border-0 disabled:cursor-not-allowed',

  solidBlue:
    'bg-[var(--default)] text-white hover:enabled:bg-[#043c9a] hover:enabled:shadow-[0px_1px_2px_1px_#00000029] disabled:opacity-40 disabled:bg-[#0671ca] disabled:cursor-not-allowed',

  ghost: 'bg-white text-black border-0',

  solidAqua: 'bg-[#dcf4fd] text-[var(--default)] border-0',

  ghostBlueColor: 'bg-white text-[var(--default)] border-0',

  rounded: 'rounded-full w-10 h-10 p-0 border border-[var(--cement-light)]',

  blueRounded:
    'rounded-full w-10 h-10 p-0 border border-solid border-[var(--default)] bg-white',

  solidDarker:
    'bg-[#02296a] text-white disabled:bg-[var(--cement-lighter)] disabled:border-0 disabled:cursor-not-allowed disabled:[&>img]:opacity-50',

  outlineDarker:
    'bg-white text-[#02296a] border border-solid border-[#02296a] hover:bg-[var(--cement-lightest)] disabled:bg-[var(--cement-lighter)] disabled:border-0 disabled:cursor-not-allowed disabled:[&>img]:opacity-50',

  outlineGreen:
    'bg-[#effff4] text-[#078959] border border-solid border-[#078959] hover:bg-[#d7fae0] disabled:bg-[var(--cement-lighter)] disabled:border-0 disabled:cursor-not-allowed disabled:[&>img]:opacity-50',

  outlineWhiteGreen:
    'bg-white text-[#078959] border border-solid border-[#078959] hover:bg-[#d7fae0] disabled:bg-[var(--cement-lighter)] disabled:border-0 disabled:cursor-not-allowed disabled:[&>img]:opacity-50'
};

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  spinner?: boolean;
  desktopSize?: ButtonSize;
  mobileSize?: ButtonSize;
}

export const Button: React.FC<ButtonProps> = ({
  variant = 'default',
  spinner = false,
  disabled = false,
  desktopSize = 'large',
  mobileSize = 'large',
  className,
  children,
  ...rest
}) => {
  return (
    <button
      {...rest}
      disabled={spinner || disabled}
      className={`relative flex items-center justify-center w-full font-bold whitespace-nowrap border box-border rounded-lg outline-none ${sizeClasses[desktopSize]} max-lg:${sizeClasses[mobileSize]} ${variantClasses[variant]} ${className}`}
    >
      {spinner && (
        <span className="absolute right-2 w-4 h-4 border-4 border-transparent border-t-white rounded-full animate-spin" />
      )}
      {children}
    </button>
  );
};
