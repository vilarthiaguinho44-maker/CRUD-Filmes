//Lista
// const listaNomes= ["Thiago","Isaac","Davi","Miguel"]

// console.log(listaNomes[0]);


//Objeto
// const Objeto =
// {
//     nome:"copo",
//     cor:"transparente",
//     conteudo:"café"
// }


const Filmes = [

{
    id:1,
    nome:"homem aranha-um novo dia",
    data:"30/7/2026",
    genero:"super-herói, ação, aventura e ficção científica",
},

{
    id:2,
    nome:"vingadores: ultimato",
    data:"25/05/2019",
    genero:"ação,filme de super-heroi,ficção"
}
]

//CREATE CRUD (C)
Filmes.push({id:3, nome:"Incriveis", genero:"ação,super-heroi", data:"10 de dezembro de 2004 " })

//UPDATE CRUD(U)
let movieToUpdate = Filmes.find(movie => movie.id === 1)
if (movieToUpdate) {
    movieToUpdate.nome = "homem aranha de volta ao lar"

}


//READ CRUD(R)
for (let Filme of Filmes){

    console.log(Filme.nome);
}
