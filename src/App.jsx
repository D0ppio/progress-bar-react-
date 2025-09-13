import './App.css'
import React from 'react';
import AppLayout from "@/components/layout/AppLayout";
import {ProgressContextProvider} from "@/context/progressContext";


function App() {


  return (
    <>
      <ProgressContextProvider>
        <AppLayout />
      </ProgressContextProvider>
    </>
  )
}

export default App
