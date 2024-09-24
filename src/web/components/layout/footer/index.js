import { Container } from 'components/common';
import { FooterWrapper, FooterContent } from './style';

function Footer({ config, data }) {
  return (
    <FooterWrapper config={config}>
      <Container>
        <FooterContent
          support={data?.support}
          candidate={data?.candidate}
          employer={data?.employer}
          about={data?.about}
        />
      </Container>
    </FooterWrapper>
  );
}

export default Footer;
