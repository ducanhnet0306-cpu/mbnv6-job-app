import Script from 'next/script';
import styled from 'styled-components';
import { device } from '@/styles/break-points';

const ChatWrapper = styled.div`
  ${device.down.md`
  iframe { bottom: 60px!important;}
  `}
`;

const ChatWidget = ({ user }) => {
  let name = '';
  if (user) {
    name = user?.full_name + (user.phone ? ` - ${user.phone}` : '');
    if (user.manage_name) {
      name += ` - NVCS: ${user.manage_name} - ${user.manage_mobile}`;
    }
  }

  return (
    <ChatWrapper id="chat-wrapper">
      <Script id="chat-tawk" key={'chat-tawk'}>
        {`
      var Tawk_API=Tawk_API||{}, Tawk_LoadStart=new Date();
      Tawk_API.visitor = {
        name  : '${name}'
      };
      (function(){
      var s1=document.createElement("script"),s0=document.getElementsByTagName("script")[0];
      s1.async=true;
      s1.src='https://embed.tawk.to/5fd6e557a8a254155ab3043b/1epfn0v61';
      s1.charset='UTF-8';
      s1.setAttribute('crossorigin','*');
      s0.parentNode.insertBefore(s1,s0);
      })();
      Tawk_API.customStyle = {
        visibility: {
          desktop: {
            position: 'br',
            xOffset: 20,
            yOffset: 30
          },
          mobile: {
            xOffset: 10,
            yOffset: 100
          }
        }
      }`}
      </Script>
    </ChatWrapper>
  );
};

export default ChatWidget;
