
function ItemVenda(props){
    let p=props.a
    let odd=props.odd
    let removerVenda=props.remove

    let classlist =`flex flex-row ${odd%2 == 0?"bg-gray-400":"bg-gray-100"}`
    let classP =`flex flex-row ${odd%2 == 0?"text-gray-100 mx-1 px-1 rounded overflow-hidden text-nowrap w-full":"text-gray-900 mx-1 px-1 rounded overflow-hidden text-nowrap w-full"}`
    
    return (<>
    <div className={classlist}>
        <p className={classP}>{p.ns}</p> | <p className={classP}>{p.nome}</p> | <p className={classP}>{p.descricao}</p> | <p className={classP}>{p.departamento}</p> | <p className={classP}>{p.qty}</p> | <p className={classP}>{p.preco}</p> <button onClick={()=>{
            removerVenda(p.id_venda)
        }} className="text-red-500 px-1 bg-gray-100 border-1 border-red-500">X</button>
    </div>
    </>)
}

export default ItemVenda

