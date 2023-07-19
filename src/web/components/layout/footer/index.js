import dynamic from "next/dynamic";
import { Container } from "components/common";
import { FooterWrapper, FooterContent } from "./style";
import { useAppContext } from "hooks";

const ChatWidgetScroll = dynamic(
  () => import("components/common/chat/chat-scroll"),
  { ssr: false }
);

function Footer() {
  const {
    state: {
      common: { footer },
      authorize: { authorized },
      layoutConfig
    }
  } = useAppContext();

  return (
    <FooterWrapper layoutConfig={layoutConfig}>
      <Container>
        <FooterContent
          about={footer.about}
          help={footer.help}
          info={footer.info}
        />
      </Container>
      {authorized && <ChatWidgetScroll />}
    </FooterWrapper>
  );
}

export default Footer;
