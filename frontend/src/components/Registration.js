import React from 'react';
import './Registration.css';


function Registration() {

  function Reg(){
    const login = document.getElementById('login').value
    const password = document.getElementById('password').value
    const fio = document.getElementById('fio').value
    const phone = document.getElementById('phone').value
    const email = document.getElementById('email').value
    const data = {
      login: login,
      password: password,
      fio: fio,
      phone: phone,
      email: email
    }
    console.log(data)

    const  api = 'http://localhost:9001/registration'

    fetch(api, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(data) 
    })
    .then(result => result.json())
    .then((result) => {
      console.log(result)
    })
  }

  return (
    <div className="Registration">
      <h1>Регистрация:</h1>
      <input id='login' placeholder='Логин' type='text' />
      <input id='password' placeholder='Пароль' type='password' />
      <input id='fio' placeholder='ФИО' type='text' />
      <input id='phone' placeholder='Телефон' type='tel' />
      <input id='email' placeholder='E-Mail' type='email' />
      <button id='send' onClick={Reg}>Зарегистрироваться</button>
    </div>
  );
}

export default Registration;