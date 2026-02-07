import React from 'react';
import './AddApplicationBox.css';

function AddApplicationBox() {
    function App(){
    const adress = document.getElementById('datetime').value
    const fio = document.getElementById('fio').value
    const phone = document.getElementById('phone').value
    const datetime = document.getElementById('datetime').value
    const lists = document.getElementById('datetime').value
    const data = {
      
      adress: adress,
      fio: fio,
      phone: phone,
      datetime: datetime,
      lists: lists
    }
    console.log(data)
  }
  return (
    <div className="AddApplicationBox">
        <h1>Новая заявка:</h1>
      <input id="adress" placeholder='Адрес' type="text" />
      <input id="fio" placeholder='ФИО' type="text" />
      <input id="phone" placeholder='Телефон' type="tel" />
      <input id="datetime" placeholder='Дата и время' type="datetime-local" />
      <input id="lists" placeholder='Выберите тип услуг' list='browsers' type="text" />
      <datalist id='browsers'>
        <option value="общий клининг"></option>
        <option value="генеральная уборка"></option>
        <option value="послестроительная уборка"></option>
        <option value="химчистка ковров и мебели"></option>
      </datalist>
      <button id='send' onClick={App}>Оформить заявку</button>
    </div>
  );
}

export default AddApplicationBox;