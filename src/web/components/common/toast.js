import dynamic from 'next/dynamic';
import ToastifyStyle from '@/styles/toastify';

const ToastContainer = dynamic(
  async () => {
    const { ToastContainer, toast } = await import('react-toastify');
    window.toast = toast;
    return ToastContainer;
  },
  { ssr: false }
);

const Toast = () => {
  return (
    <>
      <ToastifyStyle />
      <ToastContainer
        position="bottom-right"
        autoClose={5000}
        hideProgressBar={true}
        newestOnTop={false}
        closeOnClick
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
        theme="colored"
        limit={3}
      />
    </>
  );
};

export default Toast;
