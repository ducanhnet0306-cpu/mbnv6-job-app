import { Container } from "components/common";
import { FooterWrapper, FooterContent } from "./style";

function Footer({ config, data }) {
  return (
    <FooterWrapper config={config}>
      <Container>
        <FooterContent
          about={data?.about_us}
          help={data?.help}
          info={data?.info}
        />
      </Container>
    </FooterWrapper>
  );
}

export default Footer;
