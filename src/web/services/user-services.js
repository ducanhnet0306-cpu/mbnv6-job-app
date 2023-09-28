import { method, privateApi, publicApi } from './api';

// const token =
//   'eyJhbGciOiJkaXIiLCJlbmMiOiJBMTI4Q0JDLUhTMjU2IiwidHlwIjoiSldUIn0..kSWoLFxQdKj85CDvMr0VLA.cmWk3d2Sn-pYnwv3-_akc1yda73DZaj6hRoSi-OhVzOuHZm48PoVTHFm-5Trlz40PlSPeavRuHJb2QEaX3Io5YEN0lKxbEKjIBehYsInnBTkt6w-cm4qbhn6kJpurOM6uKFOfNqQzU36jhWkx8tBigMJ-oZ1pNjWbepBt_wIf6S2VZzhw3NXD-NAZ1bneYPSMB3d2NsSWcIlSnw5E60x51Uy7j8inemUVH9m5lOnf3km_c8EtvI_ECTyaattZ-n-eKsGhSCEeFol6HSuc1PAdrV1C_a6Ud1kLO6AG8xsFm0fF1MwNgl3gXqCkg1nuSAxq6Jc4nSMQ9iSxo2EnnfR7ivmbbAGB3gMbIhI95am2XRQPNWCeI-L424K82f-CtPKxBDbcnmn3EKGP0QQ8ibZbD_pqAD78qHjYJRLtal0eOlK9eNo7O0C5VIbeS31nDgy-2qWvD6aF9uOGVvNK_fLvlDxnEp4Z_gSnLIEnCLSCxN-jQ-gdi5ke7jyxDYz3VhL4NEXvaiygsGaTJoSM-fprANiwKf5Xqa-lI5TIhPS6ugX-WINWmpfmKoQe6eggX-MxgL12js6YvAPOEXkM91_E_o1Fu7ZUiU-hC0UUK_mP-FoWky7KcCTIcijcrVvuCkVFFN8UV6DguJHUT701VRFXKKp6SkfEWS9pSeeUDpIDvYyW8hZfMeIyV47P0IMABqo.ugwEBemrgEzKz3KaZEeWPw';

// const self = {
//   id: 1015,
//   user_name: 'huandc221',
//   user_uid: '69b043b9-411a-47b8-81d8-b04858b4b575',
//   birthday: '1999-01-11T00:00:00+07:00',
//   birthday_display: '11/01/1999',

//   full_name: 'Đàm Văn Huấn',
//   gender: 0,
//   image_url:
//     'https://scontent-hkt1-1.xx.fbcdn.net/v/t1.6435-9/175894449_1889040824607668_611803982542617100_n.jpg?_nc_cat=102&ccb=1-5&_nc_sid=09cbfe&_nc_ohc=YFtFhraqoFUAX_WW2Xa&_nc_ht=scontent-hkt1-1.xx&oh=00_AT-d2KQygR-UhS8ttiQFGbSY4uA3CX-V3CApEDveNbz3CA&oe=61E41165',
//   is_locked: false,
//   user_type_id: 1,
//   account_expired_at: '2023-08-02T00:00:00+07:00',
//   account_expired_display: '02/08/2023',
//   service_expired_at: '2022-07-25T00:00:00+07:00',
//   service_expired_display: '25/07/2022',
//   post_hidden_microsite: true,
//   post_auto_approved: true,
//   post_hidden_phone: true,
//   is_operator: false,
//   is_cpanel: false,
//   is_agent: false,
//   parent_id: 0,
//   manage_by: 1032,
//   manage_name: 'string',
//   manage_mobile: '0123456',
//   manage_zalo: '0123456',
//   created_display: '08/2021',
//   created: '2021-08-04T10:03:32.5656182+07:00',
//   url: '/trang-ca-nhan/1015',
//   auth_type: 'user'
// };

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
