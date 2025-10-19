import { useEffect, useState } from 'react'
import ItemLista from './components/itemLista'
import './App.css'
import ItemVenda from './components/itemVenda'
import lang from "./assets/ptbr.json"
import ListaHistorico from './components/itemHistorico'

const HOST=window.location.hostname
console.log(window.location.hostname)


function App() {
  const [db, setDb] = useState([])
  const [venda, setVenda] = useState([])
  const [finaliza, setFinaliza] = useState([])
  const [isOpen, setOpen] = useState(false)
  const [isOpenSucess, setOpenSucess] = useState(false)
  const [message, setMessage] = useState("")


  function addVenda(e){
    console.log(e)
    e.preventDefault()
    if(e.code == "Enter" ){
      fetch(`http://${HOST}:3000/${document.getElementById("ns").value}`).then((res)=>res.json()).then((result)=>{
      if(result.length>0){
          let rand=Math.floor(Math.random()*9999)
          let quantidade=parseInt(document.getElementById("quantidade").value)
          setFinaliza(arr => [...arr,{
          "filter":{"ns": result[0].ns},
          "set":{ 
            "$inc": { "quantidade": - quantidade,
              "total_vendido":quantidade},
            "$set":{"data_ultima_venda":Date.now()},
          },
          "id_venda":rand
          }
          ]) 
          result[0].qty=quantidade
          result[0].id_venda=rand
          setVenda(venda => [...venda, result[0]])

          document.getElementById("ns").value=''
          console.log(quantidade)
      }else{
        document.getElementById("ns").value=''
      }
    })
    }

                      
  }

  function removerVenda(x){
    var novoArrVenda = venda.filter(function(el) {
      return el.id_venda !== x;
    });
    var novoArrFinaliza = venda.filter(function(el) {
      return el.id_venda !== x;
    });
    setVenda(novoArrVenda)
    setFinaliza(novoArrFinaliza)
  }

  useEffect(()=>{
    fetch(`http://${HOST}:3000/`).then((res)=>res.json()).then((result)=>{
      setDb(result)
    })
  },[finaliza])
  return (
    <> 
    <div className=' static flex my-auto mx-auto justify-center h-svh bg-[#041122]'>
      {isOpen?<div className='absolute select-none animate-bounce  top-100 right-10 w-48 h-8 rounded bg-red-500 opacity-80 border-l-8 border-yellow-400 flex justify-start px-1 py-1 '>{message}</div>:<></>}
      {isOpenSucess?<div className='absolute select-none animate-bounce  top-100 right-10 w-48 h-8 rounded bg-green-500 opacity-80 border-l-8 border-yellow-400 flex justify-start px-1 py-1 '>{message}</div>:<></>}
            <div className=' basis-1/5 m-1 py-2 px-2 rounded inset-shadow-sm bg-gray-100 '>
              <h1 className='italic font-bold'>{lang.aside_Lirio_do_Vale}</h1>
              <hr />
              <div>
                <button onClick={()=>{
                  document.querySelectorAll(".hid").forEach((el)=>el.setAttribute("hidden",""))
                  document.getElementById("venda").removeAttribute("hidden")
                }} className='my-2 p-2 rounded hover:border-l-12 hover:border-[#7fda89] w-full  italic bg-[#259073] shadow-xl/30'>{lang.aside_Venda_Rapida}</button>
                <button onClick={(e)=>{
                  document.querySelectorAll(".hid").forEach((el)=>el.setAttribute("hidden",""))
                  document.getElementById("cadastrar").removeAttribute("hidden")
                }} className='my-2 p-2 rounded hover:border-l-12 hover:border-[#7fda89] w-full  italic bg-[#259073] shadow-xl/30'>{lang.aside_Cadastrar_produtos}</button>
               <button onClick={(e)=>{
                  document.querySelectorAll(".hid").forEach((el)=>el.setAttribute("hidden",""))
                  document.getElementById("historico").removeAttribute("hidden")
                }} className='my-2 p-2 rounded hover:border-l-12 hover:border-[#7fda89] w-full  italic bg-[#259073] shadow-xl/30'>{lang.Historico_de_Vendas}</button>
              </div>
              <div className='mt-30 select-none'>
                <img className='' src="https://cdn-icons-png.flaticon.com/512/6224/6224257.png" alt="" />
              </div>

            
            </div>
            <div className='inset-shadow-sm bg-gray-100 m-1 p-2  basis-4/5 rounded overflow-y-scroll '>
              {/* ///cadastrar */}
              <div hidden id='cadastrar' className='hid bg-gray-100 rounded '>
                  <h1 className='italic text-bold'>{lang.aside_Cadastrar_produtos}</h1>
                  <hr />
                  <div className='flex flex-row'>
                      <input pattern="[0-9]+$" id='cadns' type="number" placeholder={lang.N_Serie} className='rounded my-2 mx-2 outline-none focus:border-l-12  focus:border-[#7fda89] px-2 border-1 border-[#259073] shadow-xl/30 w-40'/>
                      <input  id='cadnome' type="text" placeholder={lang.nome} className='rounded my-2 mx-2 outline-none focus:border-l-12 focus:border-[#7fda89] px-2 border-1 border-[#259073] shadow-xl/30 '/>
                      <input  id='caddes' type="text" placeholder={lang.Descricao} className='rounded my-2 mx-2 outline-none focus:border-l-12 focus:border-[#7fda89] px-2 border-1 border-[#259073] shadow-xl/30 w-full'/>
                      <select name="departamento" id="caddep" className='rounded my-2 mx-2 outline-none focus:border-l-12 focus:border-[#7fda89] px-2 border-1 border-[#259073] shadow-xl/30 w-40'>
                        <option value="Cama">Cama</option>
                        <option value="Mesa">Mesa</option>
                        <option value="Banho">Banho</option>
                      </select>
                      <input  pattern="[0-9]+$" id='cadpreco' type="number" placeholder={lang.preco} className='rounded my-2 mx-2 outline-none focus:border-l-12 focus:border-[#7fda89] px-2 border-1 border-[#259073] shadow-xl/30 w-30'/>
                      <input pattern="[0-9]+$" id='cadqt' type="number" placeholder={lang.qty} className='rounded my-2 mx-2 outline-none focus:border-l-12 focus:border-[#7fda89] px-2 border-1 border-[#259073] shadow-xl/30 w-30'/>
                      <input  type='submit' value="Cadastar" onClick={()=>{
                        let produto={
                              nome: document.getElementById("cadnome").value,
                              descricao:document.getElementById("caddes").value,
                              quantidade:parseInt(document.getElementById("cadqt").value),
                              departamento:document.getElementById("caddep").value,
                              preco:document.getElementById("cadpreco").value,
                              total_vendido:0,
                              data_ultima_venda:Date.now(),
                              ns:document.getElementById("cadns").value
                        }
                        if(produto.nome== "" || produto.quantidade== "" || produto.descricao== "" || produto.departamento== "" || produto.preco== "" || produto.ns== "" ){
                          setMessage("Campos incopletos!!")
                          setOpen(true)
                          setTimeout(()=>{setOpen(false)},2000)
                   
                        }else{
                                 fetch(`http://${HOST}:3000`,{
                            method:"POST",
                            headers: {
                                'Content-Type': 'application/json'
                            },
                            body: JSON.stringify(produto)
                          }).then((res)=>res.json()).then((result)=>{
                            
                            if(result.message=="OK"){
                              setMessage("cadastrado")
                              setOpenSucess(true)
                              setTimeout(()=>{setOpenSucess(false)},2000)
                            }else{
                              setMessage("Ns ja existe!!!")
                              setOpen(true)
                              setTimeout(()=>{setOpen(false)},2000)
                            }
                          })
                        }

                      }} className='my-2 p-2 rounded hover:border-l-12 hover:border-[#7fda89]   italic bg-[#259073] shadow-xl/30 w-30'/>

                  </div>
                  <hr />
                  <div className=' px-2  '>
                    <h1 className='italic text-bold'>{lang.lista}</h1>
                    <div className="flex flex-row">
                        <p className="mx-1 w-full">{lang.N_Serie}</p>  <p className="mx-1 w-full">{lang.nome}</p>  <p className="mx-1 w-full">{lang.Descricao}</p>  <p className="mx-1 w-full">{lang.qty}</p>  <p className="mx-1 w-full">{lang.departamento}</p>  <p className="mx-1 w-full">{lang.preco}</p>  <p className="mx-1 w-full">{lang.T_vendido}</p>  <p className="mx-1 w-full">{lang.data_ultima_venda}</p>
                    </div>
                    {db.map((el,i)=><ItemLista key={i} odd={i} a={el}></ItemLista>)}
                  </div>
  
              </div>

              {/* ///venda */}
              <div  id='venda' className='hid bg-gray-100  rounded '>
                  <h1 className='italic text-bold'>{lang.aside_Venda_Rapida}</h1>
                  <hr />
                  <div className='flex flex-row'>
                    <div className='flex flex-row basis-2/4'>
                      <input type="number" pattern="[0-9]+$"  onKeyUpCapture={()=>{
                        console.log("press")

                      }} onKeyUp={addVenda} placeholder={lang.N_Serie} id='ns' className='rounded my-2 mx-2 outline-none focus:border-l-12  focus:border-[#7fda89] px-2 border-1 border-[#259073] shadow-xl/30 w-40'/>
                      <input type="number" pattern="[0-9]+$" id='quantidade' placeholder={lang.qty} defaultValue='1' className='rounded my-2 mx-2 outline-none focus:border-l-12 focus:border-[#7fda89] px-2 border-1 border-[#259073] shadow-xl/30 w-30'/>
                      <button onClick={()=>{
                        // {
                        //     "filter":{"nome": "toalha"},
                        //     "set":{ "$inc": { "quantidade": -1,"total_vendido":1} }
                        // }
                        finaliza.forEach((el)=>{
                          
                          fetch(`http://${HOST}:3000`,{
                            method:"PUT",
                            headers: {
                                'Content-Type': 'application/json'
                            },
                            body: JSON.stringify(el)
                          }).then((res)=>res.json()).then((result)=>{

                          })
                        })
                          setFinaliza([])
                          setVenda([])
                        document.getElementById("ns").value=''
                        document.getElementById("quantidade").defaultValue=""
                        alert(lang.finalizado)

                      }} className='my-2 p-2 rounded hover:border-l-12 hover:border-[#7fda89]   italic bg-[#259073] shadow-xl/30 w-30'>{lang.finalizar}</button>
                    </div>
                    <div className=' basis-2/4 flex flex-col'>
                      {/* <span>{Date()}</span> */}
                      <span className='text-5xl select-none text-bold italic text-red-500'>R${venda.reduce((acc,c)=>acc+c.preco*c.qty,0)},00</span>
                      {/* <span className='text-5xl text-bold italic text-red-500'>R${total}</span> */}
                    </div>

                  </div>
                  <hr />
                  <div className=' px-2 '>
                    <h1 className='italic text-bold'>{lang.lista}</h1>
                    <div className="flex flex-row">
                        <p className="mx-1 w-full">{lang.N_Serie}</p>  <p className="mx-1 w-full">{lang.nome}</p>  <p className="mx-1 w-full">{lang.Descricao}</p>  <p className="mx-1 w-full">{lang.departamento}</p>  <p className="mx-1 w-full">{lang.qty}</p>   <p className="mx-1 w-full">{lang.preco}</p>
                    </div>
                    {venda.map((el,i)=><ItemVenda remove={removerVenda} key={i} odd={i} a={el}></ItemVenda>)}
                  </div>
  
              </div>

              {/* ////Historico */}
              <div hidden  id='historico' className='hid bg-gray-100  rounded '>
                <h1 className='italic text-bold'>{lang.Historico_de_Vendas}</h1>
                  <hr />
                  <div className=' px-2 '>
                    <h1 className='italic text-bold'>{lang.lista}</h1>
                    <div className="flex flex-row">
                      <p className="mx-1 w-full">{lang.nome}</p>  <p className="mx-1 w-full">{lang.Descricao}</p> <p className="mx-1 w-full">{lang.qty}</p>   <p className="mx-1 w-full">{lang.data_ultima_venda}</p>
                    </div>
                      {/* {historyco.map((el)=><ListaHistorico item={el}/>)} */}
                  </div>
              </div>
            </div>

        </div>
    </>
  )
}

export default App

    // "nome": "toalha",
    // "descricao":"toalha de mesa verde",
    // "quantidade":10,
    // "departamento":"banho",
    // "preco":120,
    // "total_vendido":0,
    // "data_ultima_venda":"123",
    // "ns":"1",
    // "data": {{$timestamp}}