import { useEffect, useState } from 'react'
import './App.css'
import { useDispatch } from 'react-redux';
import authService from "./appwrite/auth"
import { login, logout } from "./store/authSlice.js";

import { Header,Footer } from './components';
import { Outlet } from 'react-router-dom';
function App() {
  // console.log(process.env.REACT_APP_APPWRITE_ULR); so like we are using vite here so we have to use its on rules like this is correct but it will not work for a project made using vite so we will use this 
  const[loading, setLoading] = useState(true);
  const dispatch = useDispatch()

  useEffect(() =>{
    authService.getCurrentUser()
    .then((userData)=>{
      if(userData){
        dispatch(login({userData}))
      }
      else{
        dispatch(logout())
      }
    })
    .finally(()=>setLoading(false))
  },[])
  
  

  return !loading ? (
    <div className='min-h-sc flex flex-wrap content-between bg-grey-400 '>
      <div className='w-full block'>
        <Header/>
        <main>
          {/* <Outlet/> */}
        </main>
        <Footer/>
      </div>
    </div>
  ) : null
}

export default App


/*
The console output appears twice because React 18 Strict Mode intentionally double-invokes components in development to detect side effects. This behavior does not occur in production.”




*/