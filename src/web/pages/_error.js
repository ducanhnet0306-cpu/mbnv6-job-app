import ErrorComponent from '@/components/common/error-boundary/error';

const ErrorPage = () => {
  return <ErrorComponent />;
};

ErrorPage.config = {
  isError: true
};

export default ErrorPage;
