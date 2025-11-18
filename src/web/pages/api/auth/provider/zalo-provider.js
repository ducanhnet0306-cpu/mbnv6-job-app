export default function ZaloProvider(options) {
  return {
    id: 'zalo',
    name: 'zalo',
    type: 'oauth',
    authorization: {
      url: 'https://oauth.zaloapp.com/v4/permission',
      params: { app_id: options.clientId }
    },
    token: {
      url: 'https://zalo-oauth.muaban.net/v4/access_token',
      async request(context) {
        const resp = await fetch(context.provider.token.url, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/x-www-form-urlencoded',
            secret_key: context.provider.clientSecret
          },
          body: new URLSearchParams({
            app_id: context.provider.clientId,
            code: context.params.code,
            grant_type: 'authorization_code'
          })
        });

        if (resp.status == 200) {
          const content = await resp.text();
          const json = content.length > 0 ? JSON.parse(content) : {};
          return { tokens: json };
        }
      }
    },
    userinfo: {
      url: 'https://zalo-graph.muaban.net/v2.0/me?fields=id%2Cname%2Cpicture',
      async request(context) {
        const resp = await fetch(context.provider.userinfo.url, {
          method: 'GET',
          headers: {
            access_token: context.tokens.access_token
          }
        });

        if (resp.status == 200) {
          const content = await resp.text();
          const json = content.length > 0 ? JSON.parse(content) : {};
          return { ...json, image: json.picture?.data?.url };
        }
      }
    },
    profile(profile) {
      return profile;
    },
    options: options
  };
}
// 'https://oauth.zaloapp.com/v4/access_token'
// 'https://graph.zalo.me/v2.0/me?fields=id%2Cname%2Cpicture'
