export const handleRedirect = (res, statusCode = 302, redirectPath) => {
  if (res) {
    res.writeHead(statusCode, {
      Location: redirectPath
    });
    res.end();
    return {
      redirect: true,
      redirectPath
    };
  } else {
    if (typeof window !== 'undefined') {
      window.location.replace(redirectPath);
    }
    return {
      redirect: true,
      redirectPath
    };
  }
};
