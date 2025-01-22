export const rsa = {
  key: process.env.NEXT_PUBLIC_RSA_KEY,
  toBase64: function (buffer) {
    let binary = '';
    let bytes = new Uint8Array(buffer);
    for (let i = 0, l = bytes.byteLength; i < l; i++) {
      binary += String.fromCharCode(bytes[i]);
    }
    return btoa(binary);
  },
  ab2str: function (buf) {
    return String.fromCharCode.apply(null, new Uint8Array(buf));
  },
  str2ab: function (str) {
    const buf = new ArrayBuffer(str.length);
    const bufView = new Uint8Array(buf);
    for (let i = 0, strLen = str.length; i < strLen; i++) {
      bufView[i] = str.charCodeAt(i);
    }
    return buf;
  },
  encrypt: async function (message) {
    const k = this.str2ab(atob(this.key));
    const pubKey = await window.crypto.subtle.importKey(
      'spki',
      k,
      { name: 'RSA-OAEP', hash: 'SHA-256' },
      false,
      ['encrypt']
    );
    const encoded = new TextEncoder().encode(message);
    const encrypted = await window.crypto.subtle.encrypt(
      { name: 'RSA-OAEP' },
      pubKey,
      encoded
    );
    return this.toBase64(new Uint8Array(encrypted));
  }
};
