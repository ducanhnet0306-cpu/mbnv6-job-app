export default function YahooProvider(options) {
  return {
    id: 'yahoo',
    name: 'yahoo',
    type: 'oauth',
    authorization: {
      url: 'https://api.login.yahoo.com/oauth2/request_auth'
      // params: { scope: 'openid profile' },
    },
    token: {
      url: 'https://api.login.yahoo.com/oauth2/get_token',
      async request(context) {
        const resp = await fetch(context.provider.token.url, {
          method: 'POST',
          headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
          body: new URLSearchParams({
            client_id: context.provider.clientId,
            client_secret: context.provider.clientSecret,
            redirect_uri: context.provider.callbackUrl,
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
      url: 'https://api.login.yahoo.com/openid/v1/userinfo',
      async request(context) {
        const resp = await fetch(context.provider.userinfo.url, {
          method: 'GET',
          headers: {
            Authorization: 'Bearer ' + context.tokens.access_token
          }
        });

        if (resp.status == 200) {
          const content = await resp.text();
          const json = content.length > 0 ? JSON.parse(content) : {};
          return { ...json, id: json.sub, image: json.picture };
        }
      }
    },
    profile(profile) {
      return profile;
    },
    options: options
  };
}
