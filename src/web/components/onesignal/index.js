const injectOneSignal = () => {
  if (window && document) {
    const d = document;
    const id = '___oneSignal';
    const e = d.getElementById(id);
    if (e) return;
    const s = document.createElement('script');
    s.async = true;
    s.id = id;
    s.src = `https://cdn.onesignal.com/sdks/OneSignalSDK.js`;
    s.type = 'text/javascript';
    d.head.appendChild(s);
  }
};

const OneSignalScript = () => {
  injectOneSignal();
  return null;
}

export default OneSignalScript;