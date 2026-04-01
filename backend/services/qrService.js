import QRCode from 'qrcode';

export const generateTokenQrCode = async (tokenPayload) => {
  const dataString = JSON.stringify(tokenPayload);
  // Returns a data URL that can be used directly as an image src
  const dataUrl = await QRCode.toDataURL(dataString, { errorCorrectionLevel: 'H' });
  return dataUrl;
};

