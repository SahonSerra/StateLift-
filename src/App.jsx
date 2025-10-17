import { useState } from 'react'
import './App.css'
import SeuNome from './components/SeuNome'
import Saudacao from './components/Saudacao'


function App(){

    const [nome, setNome ] = useState()

    

    return(

        <div className='hero'>

                <div className='content'>

                     <h1>State Lift</h1>

                        <SeuNome setNome ={setNome}/>
                         <Saudacao nome={nome}/>
                            {nome &&(
                            <p>O nome digitado foi: {nome}</p>
                         )}
                </div>

           
            
           



        </div>





    )
}
export default App