"use client";

import { useEffect, useState, useMemo } from "react";
import GlobalStyle from "styles/global-style";
import { storage } from "browser/storage";
import { Constant, Resources } from "resources";
import { useAppContext } from "context";

const Login = () => {

  let token = storage.getCache("token");
  const [logged, setLogged] = useState(false);

  const { state } = useAppContext();
  const authorized = false;

  useEffect(() => {
    if (authorized && !logged) {
      setLogged(true);
    }
    if (config.auth) {
      setTimeout(() => {
        token = storage.getCache("token");
        if (!token && !authorized) {
          window.location.href = `${Resources.pages.login}?returnUrl=${window.location.href}`;
        }
      }, 100);
    } else {
      if (logged && !authorized) {
        location.reload();
      }
    }
  }, [token, authorized]);

  return (<></>);
};
export default Login;
