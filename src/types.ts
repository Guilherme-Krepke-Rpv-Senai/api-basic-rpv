//criar uma tipagem para o response que possua
//data que pode ser um objeto ou um array
//erro que devera ser um booleano
//exportar para utilizar na resposta do metodo

export interface IResponse<T>{
    data: T
    erro: boolean
}