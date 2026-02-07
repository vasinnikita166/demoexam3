import React from 'react';
import './Login.css';


function Login() {

  function Log(){
    const login = document.getElementById('login').value
    const password = document.getElementById('password').value
    const data = {
      login: login,
      password: password
    }
    console.log(data)

    const  api = 'http://localhost:9001/login'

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
    <div className="Login">
      <h1>Вход:</h1>
      <input id='login' placeholder='Логин' type='text' />
      <input id='password' placeholder='Пароль' type='password'/>
      <button id='send' onClick={Log}>Войти</button>
    </div>
  );
}

export default Login;
