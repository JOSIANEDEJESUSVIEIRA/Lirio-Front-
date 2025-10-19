
function ListaHistorico(props){
    let el = props.item
    return (<>
        <div className="flex flex-row">
            <p className="mx-1 w-full">{el.nome}</p> | <p className="mx-1 w-full">{el.descricao}</p> | <p className="mx-1 w-full">{el.quantidade}</p> | <p className="mx-1 w-full">{el.data_ultima_venda}</p>

        </div>
    </>)
}

export default ListaHistorico