import React, {useState, useEffect} from 'react';
import './Applications.css';
import TableBox from '../components/TableBox';



function Applications({ setModalBox }) {

  const[tables, setTables] = useState([])

 useEffect(() => {

  const  api = 'http://localhost:9001/tablebox'

  fetch(api)
  .then(result => result.json())
  .then((result) => {
    console.log(result)
    setTables(result.data)
  })

 }, [])

  return (
    <div className="Applications">
      <button className="AddApplication" onClick={() => setModalBox('AddApplicationBox')}>Новая заявка</button>
      { tables.map((item) => <TableBox key={item.id} fio={item.fio} adress={item.adress} phone={item.phone} uslugi={item.uslugi}/>) }
    </div>
  );
}

export default Applications;