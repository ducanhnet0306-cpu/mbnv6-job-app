import { useCountdown } from '@/hooks/use-countdown';

export const OtpCountdown = ({ time, callback, StyledWrapper = <></> }) => {
  const { counter, resetCounter } = useCountdown(time);
  return (
    <StyledWrapper>
      {counter > 0 ? (
        <span>Gửi lại mã sau {counter} giây</span>
      ) : (
        <a
          role="button"
          onClick={e => {
            e.preventDefault();
            callback && callback();
            resetCounter(time);
          }}
        >
          Gửi lại mã
        </a>
      )}
    </StyledWrapper>
  );
};
