import React from 'react';
import './Header.css';
import UserBox from './UserBox';
import logo from '../svg/logo.svg'

function Header({setPage, setModalBox}) {
  return (
    <div className="Header">
      <div className='logo'><img src={logo} alt=''/></div>
      <ul>
        <li onClick={() => setPage('Main')}>Главная</li>
        <li onClick={() => setPage('Applications')}>Заявки</li>
      </ul>
      <UserBox setModalBox={setModalBox}/>
    </div>
  );
}

export default Header;