const { createServer } = require('https');
const fs = require('fs');

require('dotenv').config();
// may config in .env or pass via command line params
const port = parseInt(process.env.PORT, 10) || 443;
const dev = process.env.NODE_ENV !== 'production';
const express = require('express');
const next = require('next');
const cookieParser = require('cookie-parser');

const app = next({ dev }); // dev: false by default
const handle = app.getRequestHandler();
const ts = Date.now();

const loginEndpoint = `${process.env.NEXT_PUBLIC_BASE_PATH}/login`;
const signupEndpoint = `${process.env.NEXT_PUBLIC_BASE_PATH}/signup`;
const callbackEndpoint = encodeURIComponent(
  `${process.env.NEXT_PUBLIC_ROOT}/login?action=openid`
);

app.prepare().then(() => {
  const server = express();
  server.use(cookieParser());

  server.get('/hello', (req, res) => {
    return res.send(ts.toString());
  });

  server.get('/health', (req, res) => {
    res.status(200).send('OK');
  });

  server.get(loginEndpoint, async (req, res) => {
    res.header('Cache-Control', 'no-cache, no-store, private');
    const { action, token } = req.query;

    if (token) {
      try {
        const resp = await openid.openIdLogin(
          `${process.env.NEXT_PUBLIC_SERVER_API_ROOT}api/user/openid-login?token=${token}`
        );
      } catch (ex) {}
      let returnUrl = req.cookies.returnUrl || '';
      if (returnUrl === '') returnUrl = process.env.NEXT_PUBLIC_ROOT;
      res.cookie('returnUrl', '', {
        domain: process.env.NEXT_PUBLIC_DOMAIN_COOKIE,
        maxAge: 0,
        httpOnly: true
      });
      res.redirect(302, returnUrl);
      res.end();
    } else {
      //const callbackUrl = encodeURIComponent(req.protocol + '://' + req.get('host') + '/login?action=openid')
      const callbackUrl = !dev
        ? callbackEndpoint
        : encodeURIComponent(
            req.protocol +
              '://' +
              req.get('host') +
              process.env.NEXT_PUBLIC_BASE_PATH +
              '/login?action=openid'
          );
      const openUrl = `${process.env.OPENID_LOGIN_URL}${callbackUrl}`;
      const { returnUrl } = req.query;
      res.cookie('returnUrl', returnUrl, {
        domain: process.env.NEXT_PUBLIC_DOMAIN_COOKIE,
        maxAge: 900000,
        httpOnly: true
      });
      res.redirect(302, openUrl);
      res.end();
    }
  });

  server.get(signupEndpoint, async (req, res) => {
    res.header('Cache-Control', 'no-cache, no-store, private');
    const callbackUrl = encodeURIComponent(
      req.protocol + '://' + req.get('host') + '/login?action=openid'
    );
    const openUrl = `${process.env.OPENID_SIGNUP_URL}${callbackUrl}`;
    const { returnUrl } = req.query;

    res.cookie('returnUrl', returnUrl, {
      domain: process.env.NEXT_PUBLIC_DOMAIN_COOKIE,
      maxAge: 900000,
      httpOnly: true
    });
    res.redirect(302, openUrl);
    res.end();
  });

  server.all('*', (req, res) => {
    return handle(req, res);
  });

  if (dev || port == 443) {
    let httpsOptions = {
      key: fs.readFileSync('./certificates/localhost.key'),
      cert: fs.readFileSync('./certificates/localhost.crt')
    };
    const devServer = createServer(httpsOptions, server);
    devServer.listen(port, 'dev.muaban.net', function () {
      console.log(`the current env is ${process.env.NODE_ENV}`);
      console.log(
        `> Ready on https://dev.muaban.net:${port}${
          process.env.NEXT_PUBLIC_BASE_PATH || ''
        }`
      );
    });
  } else {
    server.listen(port, err => {
      if (err) throw err;
      console.log(`the current env is ${process.env.NODE_ENV}`);
      console.log(
        `> Ready on http://localhost:${port}${
          process.env.NEXT_PUBLIC_BASE_PATH || ''
        }`
      );
    });
  }
});
