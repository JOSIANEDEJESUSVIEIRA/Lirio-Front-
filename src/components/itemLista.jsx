import { format, differenceInDays, addDays } from 'date-fns';

function ItemLista(props){
    let p=props.a
    let odd=props.odd

    let classlist =`flex flex-row ${odd%2 == 0?"bg-gray-500":"bg-gray-100"}`
    let classP =`flex flex-row ${odd%2 == 0?"text-gray-100 mx-1 px-1 rounded overflow-hidden text-nowrap w-full":"text-gray-900 mx-1 px-1 rounded overflow-hidden text-nowrap w-full"}`
    
    return (<>
    <div className={classlist}>
        <p className={classP}>{p.ns}</p> | <p className={classP}>{p.nome}</p> | <p className={classP}>{p.descricao}</p> | <p className={classP}>{p.quantidade}</p> | <p className={classP}>{p.departamento}</p> | <p className={classP}>{p.preco}</p> | <p className={classP}>{p.total_vendido}</p> | <p className={classP}>{
        format((new Date(p.data_ultima_venda)), 'dd/MM/yyyy')
        }</p>
    </div>
    </>)
}

export default ItemLista

