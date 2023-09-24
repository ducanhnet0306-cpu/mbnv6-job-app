import { method, privateApi, publicApi } from './api';

const token =
  'eyJhbGciOiJkaXIiLCJlbmMiOiJBMTI4Q0JDLUhTMjU2IiwidHlwIjoiSldUIn0..6zmT96DuBAoEtDi_LPI0IA.NR-ITPEJMRwfko9aBAXpnLFDkwmfDB0pOoc8V5C9Ed3FXAf3z9vpx_A05b0496oHJdEYT0mo1-xUMZIp79NlDoeUNz_SjBvDYcjXW9PMUK5N2DJGi6c57gcH7CCtn2gR2zgVSm79HNlykseKmXUD9-bv1QIfxn4GhOudYXQSic8pDlixvNIRt_1UemdkjDYs2VTqtPK8EsvxSkvstX9azJ7of4Ogm0HzFnZLBOXtM8IUjO3L1CVGfUDSV5pE1_f937p-8iQyqSylRUgKTdT7UCAUPqLuhUO91cglJgwhct9lOauHgMA5CAv7-ExGdELh558UtlsBkEhMKWW8zaPffxe9nZaO2QGjmYWil6j8jdNbRzkD9WYTfC8GMkZTFK3cGs9YcISxCttT4LF4JHjrw1LSY5JQhLQkYHi-7QX6J1bP-5jDpBpSMXJoOujjasd8-L5M-Z2n9_sWQBKRkOie_TtR2I0j_3FxxAwFT4juNzeT6_6EnRxT1I4woFTlUR9pGEbcxCpjJ0ZBy7F70FroOcbIAjPdPwAjHH1xmjMzrejFmrDdQ5SEQp38ShfGDy3u9DgFHTLNENumq_t-7Z33nPsHNmWBfbFv1aCNIfi1_Ya8nivYVykQSen3G4K6Kpt1eL6HadH2VIdbHl8XztNjwWvhn5FSpdP6tZtNtgXij9xm5fz36fTfl91qifZyWJuo.0dnz6OXpz_t7cXZu-ToY4g';

const self = {
  id: 1015,
  user_name: 'huandc221',
  user_uid: '69b043b9-411a-47b8-81d8-b04858b4b575',
  birthday: '1999-01-11T00:00:00+07:00',
  birthday_display: '11/01/1999',

  full_name: 'Đàm Văn Huấn',
  gender: 0,
  image_url:
    'https://scontent-hkt1-1.xx.fbcdn.net/v/t1.6435-9/175894449_1889040824607668_611803982542617100_n.jpg?_nc_cat=102&ccb=1-5&_nc_sid=09cbfe&_nc_ohc=YFtFhraqoFUAX_WW2Xa&_nc_ht=scontent-hkt1-1.xx&oh=00_AT-d2KQygR-UhS8ttiQFGbSY4uA3CX-V3CApEDveNbz3CA&oe=61E41165',
  is_locked: false,
  user_type_id: 1,
  account_expired_at: '2023-08-02T00:00:00+07:00',
  account_expired_display: '02/08/2023',
  service_expired_at: '2022-07-25T00:00:00+07:00',
  service_expired_display: '25/07/2022',
  post_hidden_microsite: true,
  post_auto_approved: true,
  post_hidden_phone: true,
  is_operator: false,
  is_cpanel: false,
  is_agent: false,
  parent_id: 0,
  manage_by: 1032,
  manage_name: 'string',
  manage_mobile: '0123456',
  manage_zalo: '0123456',
  created_display: '08/2021',
  created: '2021-08-04T10:03:32.5656182+07:00',
  url: '/trang-ca-nhan/1015',
  auth_type: 'user'
};

export const userServices = {
  getUserProfile: p => publicApi(`/identity/v1/users/${p.id}/profile`),
  getFavoriteClassifieds: p =>
    privateApi(`/tracking/v1/favorites?offset=${p.offset}`),
  addFavoriteClassified: p =>
    privateApi('/tracking/v1/favorites', method.post, p),
  deleteFavoriteClassified: p =>
    privateApi(`/tracking/v1/favorites/${p.id}`, method.delete),
  getFavoriteCandidates: p => privateApi(''),
  addFavoriteCandidate: p => privateApi(''),
  deleteFavoriteCandidate: p => privateApi(''),
  checkPhoneExist: p => {
    // return new Promise(resolve => {
    //   resolve({ success: true, data: true });
    // });
    return publicApi(`/identity/v1/users/phone-exist?phone=${p.phone}`);
  },
  addPhone: p => privateApi('/identity/v1/users/phone', method.post, p),
  register: p => {
    // return new Promise(resolve =>
    //   resolve({
    //     success: true,
    //     data: { access_token: token, is_exists_candidate: false }
    //   })
    // );
    return publicApi('/identity/v1/users/register', method.post, p);
  },
  getSelf: () => {
    // return new Promise(resolve => resolve({ success: true, data: self }));
    return privateApi('/identity/v1/users/self');
  },
  getUID: () => publicApi('/identity/v1/users/new-guid'),
  resetPassword: p =>
    publicApi('/identity/v1/users/reset-password', method.put, p),
  login: p => publicApi('/identity/v1/users/login', method.post, p),
  validToken: () => {
    // return new Promise(resolve => resolve({ success: true, data: self }));

    return privateApi('/identity/v1/users/valid-token');
  }
};
