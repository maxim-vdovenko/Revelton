const ChatWidget = language => {
  switch (language) {
    case 'EN':
      return `!function(t,n,r,e,s){function o(){try{var e;if((e='string'==typeof this.response?JSON.parse(this.response):this.response
      ).url&&e.options&&e.isActive){t[r].o=e.options;var s=n.getElementsByTagName('script')[0],o=n.createElement('script');o.async=!0,o.src=e.url,
      s.parentNode.insertBefore(o,s)}}catch(e){console.error('BookboostLoaderError:',e)}}s=s||'https://app.bookboost.io',
      t.BookboostWebMessengerObject=r,t[r]=function(){t[r].f.apply(this,arguments)},t[r].f=function(){t[r].q.push(arguments)},t[r].q=[]
      ;var i=new XMLHttpRequest;i.addEventListener('load',o),i.open('GET',s+'/api/v2/websites/'+e+'/settings/web-messenger'),i.responseType='json'
      ,i.send()}(window,document,'bb','470b9211');`;
      break;
    case 'CS':
      return `!function(t,n,r,e,s){function o(){try{var e;if((e='string'==typeof this.response?JSON.parse(this.response):this.response
      ).url&&e.options&&e.isActive){t[r].o=e.options;var s=n.getElementsByTagName('script')[0],o=n.createElement('script');o.async=!0,o.src=e.url,
      s.parentNode.insertBefore(o,s)}}catch(e){console.error('BookboostLoaderError:',e)}}s=s||'https://app.bookboost.io',
      t.BookboostWebMessengerObject=r,t[r]=function(){t[r].f.apply(this,arguments)},t[r].f=function(){t[r].q.push(arguments)},t[r].q=[]
      ;var i=new XMLHttpRequest;i.addEventListener('load',o),i.open('GET',s+'/api/v2/websites/'+e+'/settings/web-messenger'),i.responseType='json'
      ,i.send()}(window,document,'bb','0be897ea');`;
      break;
    case 'DE':
      return `!function(t,n,r,e,s){function o(){try{var e;if((e='string'==typeof this.response?JSON.parse(this.response):this.response
      ).url&&e.options&&e.isActive){t[r].o=e.options;var s=n.getElementsByTagName('script')[0],o=n.createElement('script');o.async=!0,o.src=e.url,
      s.parentNode.insertBefore(o,s)}}catch(e){console.error('BookboostLoaderError:',e)}}s=s||'https://app.bookboost.io',
      t.BookboostWebMessengerObject=r,t[r]=function(){t[r].f.apply(this,arguments)},t[r].f=function(){t[r].q.push(arguments)},t[r].q=[]
      ;var i=new XMLHttpRequest;i.addEventListener('load',o),i.open('GET',s+'/api/v2/websites/'+e+'/settings/web-messenger'),i.responseType='json'
      ,i.send()}(window,document,'bb','cb323bb9');`;
      break;
    case 'RU':
      return `!function(t,n,r,e,s){function o(){try{var e;if((e='string'==typeof this.response?JSON.parse(this.response):this.response
      ).url&&e.options&&e.isActive){t[r].o=e.options;var s=n.getElementsByTagName('script')[0],o=n.createElement('script');o.async=!0,o.src=e.url,
      s.parentNode.insertBefore(o,s)}}catch(e){console.error('BookboostLoaderError:',e)}}s=s||'https://app.bookboost.io',
      t.BookboostWebMessengerObject=r,t[r]=function(){t[r].f.apply(this,arguments)},t[r].f=function(){t[r].q.push(arguments)},t[r].q=[]
      ;var i=new XMLHttpRequest;i.addEventListener('load',o),i.open('GET',s+'/api/v2/websites/'+e+'/settings/web-messenger'),i.responseType='json'
      ,i.send()}(window,document,'bb','176b5fb9');`;
      break;
    default: return ``;
  }
} 

export { ChatWidget };
