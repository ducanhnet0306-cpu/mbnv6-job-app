import NextAuth from 'next-auth';
import GoogleProvider from 'next-auth/providers/google';
import FacebookProvider from 'next-auth/providers/facebook';
import ZaloProvider from './provider/zalo-provider';
import YahooProvider from './provider/yahoo.provider';
import { createHash } from 'crypto';
import { serialize } from 'cookie';
export default async function auth(req, res) {
  // For more information on each option (and a full list of options) go to
  // https://next-auth.js.org/configuration/options
  return await NextAuth(req, res, {
    // https://next-auth.js.org/configuration/providers
    providers: [
      FacebookProvider({
        clientId: process.env.FACEBOOK_CLIENT_ID,
        clientSecret: process.env.FACEBOOK_CLIENT_SECRET
      }),
      GoogleProvider({
        clientId: process.env.GOOGLE_CLIENT_ID,
        clientSecret: process.env.GOOGLE_CLIENT_SECRET
      }),
      ZaloProvider({
        clientId: process.env.ZALO_CLIENT_ID,
        clientSecret: process.env.ZALO_CLIENT_SECRET
      }),
      YahooProvider({
        clientId: process.env.YAHOO_CLIENT_ID,
        clientSecret: process.env.YAHOO_CLIENT_SECRET
      })
    ],
    // The secret should be set to a reasonably long random string.
    // It is used to sign cookies and to sign and encrypt JSON Web Tokens, unless
    // a separate secret is defined explicitly for encrypting the JWT.
    secret: process.env.NEXT_AUTH_SECRET,
    trustHost: true,
    session: {
      // Use JSON Web Tokens for session instead of database sessions.
      // This option can be used with or without a database for users/accounts.
      // Note: `strategy` should be set to 'jwt' if no database is used.
      strategy: 'jwt'

      // Seconds - How long until an idle session expires and is no longer valid.
      // maxAge: 30 * 24 * 60 * 60, // 30 days

      // Seconds - Throttle how frequently to write to database to extend a session.
      // Use it to limit write operations. Set to 0 to always update the database.
      // Note: This option is ignored if using JSON Web Tokens
      // updateAge: 24 * 60 * 60, // 24 hours
    },

    // JSON Web tokens are only used for sessions if the `jwt: true` session
    // option is set - or by default if no database is specified.
    // https://next-auth.js.org/configuration/options#jwt
    jwt: {
      // You can define your own encode/decode functions for signing and encryption
      // if you want to override the default behaviour.
      // encode: async ({ secret, token, maxAge }) => {},
      // decode: async ({ secret, token, maxAge }) => {},
    },

    // You can define custom pages to override the built-in ones. These will be regular Next.js pages
    // so ensure that they are placed outside of the '/api' folder, e.g. signIn: '/auth/mycustom-signin'
    // The routes shown here are the default URLs that will be used when a custom
    // pages is not specified for that route.
    // https://next-auth.js.org/configuration/pages
    pages: {
      // signIn: '/auth/signin',  // Displays signin buttons
      // signOut: '/auth/signout', // Displays form with sign out button
      // error: '/auth/error', // Error code passed in query string as ?error=
      // verifyRequest: '/auth/verify-request', // Used for check email page
      // newUser: null // If set, new users will be directed here on first sign in
    },

    // Callbacks are asynchronous functions you can use to control what happens
    // when an action is performed.
    // https://next-auth.js.org/configuration/callbacks
    callbacks: {
      async signIn({ user, account, profile, email, credentials }) {
        process.env.NODE_TLS_REJECT_UNAUTHORIZED = '0';

        if (!account.id) {
          account.id = user.id;
          profile.id = user.id;
        }

        let sha1_key = process.env.NEXT_AUTH_SHA1_KEY;
        let data = `${account.provider}|${account.id}|${account.access_token}|${sha1_key}`;
        let mac = createHash('sha1').update(data).digest('hex');
        let p = { account, profile, mac };
        const v = req.cookies['next-auth-user'] || '';
        if (v !== '') {
          const items = v.split('|');
          if (items.length === 2) {
            p.join_id = items[0];
            p.join_mac = items[1];
          }
        }
        const cookieOptions = {
          domain: process.env.NEXT_PUBLIC_DOMAIN_COOKIE,
          path: '/',
          maxAge: 0,
          httpOnly: true
        };

        res.setHeader(
          'Set-Cookie',
          serialize('next-auth-user', '', cookieOptions)
        );

        const resp = await fetch(
          process.env.NEXT_PUBLIC_IDENTITY_OAUTH_SIGNIN,
          {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(p)
          }
        );

        if (resp.status == 200) {
          const content = await resp.text();
          const json = content.length > 0 ? JSON.parse(content) : {};

          let url =
            process.env.NEXT_PUBLIC_API_ROOT +
            '/identity/v1/users/oauth/callback/?state=';
          url +=
            json.state +
            '&callback_url=' +
            encodeURI(process.env.NEXT_PUBLIC_ROOT + '/account/callback');

          return url;
        }

        return process.env.NEXT_PUBLIC_BASE_PATH;
      }
      // async redirect({ url, baseUrl }) { return baseUrl },
      // async session({ session, token, user }) {
      //   return session;
      // },
      // async jwt({ token, user, account, profile, isNewUser }) {
      //   return token;
      // },
    },

    // Events are useful for logging
    // https://next-auth.js.org/configuration/events
    events: {},

    // You can set the theme to 'light', 'dark' or use 'auto' to default to the
    // whatever prefers-color-scheme is set to in the browser. Default is 'auto'
    theme: {
      colorScheme: 'light'
    },

    // Enable debug messages in the console if you are having problems
    debug: false
  });
}
