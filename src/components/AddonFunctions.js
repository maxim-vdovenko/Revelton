import Cookies from 'js-cookie';

const hotelInformation = [
  { 
    id: 'ReveltonStudiosFrantiskovyLazne1', 
    name: 'Revelton Studios Františkovy Lázně',
    address: 'Ruská 433/6, Františkovy Lázně',
    map: 'https://maps.app.goo.gl/ryX1jbnjQQw2KB4C8',
    video: 'https://www.youtube.com/watch?v=7A4trnzs68E'
  },
  { 
    id: 'ReveltonSuitesTallinn1', 
    name: 'Revelton Suites Tallinn',
    address: 'Eha 6, Tallinn',
    map: 'https://maps.app.goo.gl/ApRUcKB2xXMEecw48',
    video: 'https://youtu.be/QuY-zpqdDFU'
  },
  { 
    id: 'ReveltonSuitesRiga1', 
    name: 'Revelton Suites Riga',
    address: 'Kalēju iela 59, Rīga',
    map: 'https://maps.app.goo.gl/oCfLQZGMBdCNMPiH7',
    video: 'https://youtu.be/IxlvICvxAKQ'
  },
  { 
    id: 'ReveltonSuitesKarlovyVary1', 
    name: 'Revelton Suites Karlovy Vary',
    address: 'T.G. Masaryka 825/45, Karlovy Vary',
    map: 'https://maps.app.goo.gl/sjCobKFsDR6ezQTn8',
    video: 'https://youtu.be/zvz-4O0ah60'
  },
  { 
    id: 'ReveltonStudiosPrague1', 
    name: 'Revelton Studios Prague',
    address: 'Nuselská 214/124, Prague 4 ',
    map: 'https://maps.app.goo.gl/viLeDijmFM7osynY6',
    video: 'https://youtu.be/I4roi53qp0g'
  },
  { 
    id: 'ReveltonStudiosMarianskeLazne1', 
    name: 'Revelton Studios Marianske Lazne',
    address: 'Lužická 410/11, Mariánské Lázně',
    map: 'https://maps.app.goo.gl/JNJnwVaJF8tUgesg7',
    video: 'https://youtu.be/qjF_jqlR4is'
  },
  { 
    id: 'ReveltonStudiosKarlovyVary1', 
    name: 'Revelton Studios Karlovy Vary',
    address: 'Jaltská 1052/9, Karlovy Vary',
    map: 'https://maps.app.goo.gl/Hpjsdnn1ghFFs6gD6',
    video: 'https://youtu.be/Vb1XNiFUCC8'
  }
];

const optionsCountry = [
  { value: 'en', label: 'US' },
  { value: 'cs', label: 'CS' },
  { value: 'de', label: 'DE' },
  { value: 'ru', label: 'RU' },
  { value: 'uk', label: 'UK' },
  { value: 'ee', label: 'EE' },
  { value: 'lv', label: 'LV' }
];

const getQueryParameter = value => {
  let paramToken = '';

  const searchParams = new URLSearchParams(window.location.search);
  const param = searchParams.get(value);

  if (param) {
    Cookies.set(value, param, { expires: 7 });
    return param;
  } 

  if (Cookies.get(value)) {
    paramToken = Cookies.get(value);
  }
  
  // /?token=a98e3df2-09bb-4865-a0da-b1f50160839d 
  // /?token=95ee46af-357c-4b36-a8e7-b22e0138bf11

  return paramToken;
}

const getWithoutSpaces = value => {
  const regExp = /\*|-|\$/g;
  return value.replace(regExp, '');
}

const transformDateTime = value => {
  const dateValue = new Date(value);
  const dt = dateValue.toDateString().split(' ');
  const ho = dateValue.getHours();
  const mi = dateValue.getMinutes();
  const se = dateValue.getSeconds();
  const hours = ho < 10 ? `0${ho}` : ho;
  const minutes = mi < 10 ? `0${mi}` : mi;
  const seconds = se < 10 ? `0${se}` : se;

  const date = dt[0] + ' ' + dt[2] + ' ' + dt[1];
  const time = se ? (hours + ':' + minutes + ':' + seconds) : (hours + ':' + minutes);

  return {date, time}
}

const wifiInfo = value => {

}

export { optionsCountry, getQueryParameter, getWithoutSpaces, transformDateTime, wifiInfo, hotelInformation };
