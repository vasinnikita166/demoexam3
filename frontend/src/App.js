import React, {useState} from 'react';
import './App.css';
import Header from './components/Header';
import Footer from './components/Footer';
import Main from './views/Main';
import AdminPanel from './components/Header';
import ModalBox from './components/ModalBox';
import Registration from './components/Registration';
import Login from './components/Login';
import Applications from './views/Applications';
import AddApplicationBox from './components/AddApplicationBox'

function App() {
  const [page, setPage] = useState('Main')
   const [modalBox, setModalBox] = useState('none')

   const pages = {
    Main: <Main/>,
    Applications: <Applications setModalBox={setModalBox}/>,
    AdminPanel: <AdminPanel/>
  }
  const modalBoxes = {
    none: null,
    Login: <ModalBox setModalBox={setModalBox}><Login setModalBox={setModalBox}/></ModalBox>,
    Registration: <ModalBox setModalBox={setModalBox}><Registration setModalBox={setModalBox}/></ModalBox>,
    AddApplicationBox: <ModalBox setModalBox={setModalBox}><AddApplicationBox setModalBox={setModalBox}/></ModalBox>
  }
  return (
    <div className="App">
      <Header setPage={setPage} setModalBox={setModalBox}/>
        {pages[page]}
        {modalBoxes[modalBox]}
      <Footer/>
    </div>
  );
}

export default App;

