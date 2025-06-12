export const handleRedirect = async (res, statusCode = 301, redirectPath) => {
  if (res) {
    res.writeHead(statusCode, {
      Location: redirectPath
    });
    res.end();
    return;
  } else {
    if (typeof window !== 'undefined') {
      //to remove fail url from history
      window.location.replace(redirectPath);
      return;
    }
  }
};
