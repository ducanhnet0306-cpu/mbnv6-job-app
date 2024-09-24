import { Container } from 'components/common';
import { FooterWrapper, FooterContent } from './style';

const test = [
  {
    id: 34,
    parent_id: 0,
    link_type_id: 3,
    code: 'about',
    name: 'Tìm kiếm ứng viên',
    url: 'https://vieclam.net/candidates',
    ga_category: '',
    ga_action: '',
    publish: true,
    no_follow: true,
    target_blank: true,
    sort: 2,
    updated: '2024-02-16T16:02:32.378391+07:00'
  },
  {
    id: 35,
    parent_id: 0,
    link_type_id: 3,
    code: 'about',
    name: 'Quản lý ứng viên',
    url: 'https://vieclam.net/dashboard/candidates',
    ga_category: '',
    ga_action: '',
    publish: true,
    no_follow: true,
    target_blank: true,
    sort: 3,
    updated: '2024-02-16T16:02:49.059072+07:00'
  },
  {
    id: 36,
    parent_id: 0,
    link_type_id: 3,
    code: 'about',
    name: 'Quản lý tin tuyển dụng',
    url: 'https://vieclam.net/dashboard/manage-listing',
    ga_category: '',
    ga_action: '',
    publish: true,
    no_follow: true,
    target_blank: true,
    sort: 4,
    updated: '2024-02-16T16:03:07.305995+07:00'
  },
  {
    id: 37,
    parent_id: 0,
    link_type_id: 3,
    code: 'about',
    name: 'Mẹo tuyển dụng',
    url: 'https://vieclam.net/blog/meo-tuyen-dung/',
    ga_category: '',
    ga_action: '',
    publish: true,
    no_follow: true,
    target_blank: true,
    sort: 5,
    updated: '2024-02-16T16:03:35.429475+07:00'
  }
];

function Footer({ config, data }) {
  data = {
    ...data,
    about: test
  };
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
