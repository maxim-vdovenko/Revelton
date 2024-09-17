import { useId, useState, useEffect, useRef } from 'react';

const Language = ({...props}) => {
  const id = useId();
  const rootEl = useRef(null);
  const [active, setActive] = useState(false);
  const [currentName, setCurrentName] = useState(props.language);
  const name = ['EN', 'DE', 'PL', 'RU', 'CS'];

  useEffect(() => {
    const onClick = e => rootEl.current.contains(e.target) || setActive(false);
    document.addEventListener('click', onClick);
    return () => document.removeEventListener('click', onClick);
  }, []);

  return (
    <div className={`language ${active ? 'open' : ''}`} ref={rootEl}>
      <div className="language__head" onClick={() => active ? setActive(false) : setActive(true)}><span>{currentName}</span></div>
      <ul className="language__body">
        {name.map((element, index) => {
          return <li className={currentName === element ? 'active' : ''} onClick={() => {
            props.setLanguage(element);
            setCurrentName(element);
            setActive(false);
          }} key={`language-${index}-${id}`}><span>{element}</span></li>
        })}
      </ul>
    </div>
  ) 
}

export default Language;
