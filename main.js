const form = document.getElementById('form-listaTelefonica');
const brlRegex = /^(?:(?:\+|00)?(55)\s?)?(?:\(?([1-9][0-9])\)?\s?)?(?:((?:9\d|[2-9])\d{3})\-?(\d{4}))$/


let nomes = [];
let numeros = [];
let numeroFormato = '';
var linha = '';
form.addEventListener('submit', function (e) {
    e.preventDefault();

    const inputNome = document.getElementById('InputNome');
    const inputNumber = document.getElementById('InputNumero');
    if (validaTelefone(inputNumber.value)){
            numeroFormato = telefoneFormat(inputNumber.value)
            console.log(nomes);
            console.log(numeros);
        if (!(nomes.includes(inputNome.value)) || !(numeros.includes(numeroFormato))){
            nomes.push(inputNome.value);
            numeros.push(numeroFormato);    
            criarLinha(inputNome, numeroFormato)
        } else {
            alert("Este contato já está na lista")
        }
    } else {
            alert("O numero de telefone está incorreto")
    }
})
    

function criarLinha(nome, number){
    linha += '<tr>';
    linha += `<td> ${nome.value} </td>`;
    linha += `<td> ${number} </td>`;
    linha += '</tr>';
    console.log(linha)
    const tbody = document.querySelector('tbody');
    tbody.innerHTML = linha;
}

function validaTelefone(telefone){
    return brlRegex.test(telefone);
}

function telefoneFormat(telefone){
    let phoneGroup = []
    let string = ''
    phoneGroup = brlRegex.exec(telefone)
    if (phoneGroup[1] != null) {string += "+" +  phoneGroup[1] + " "} else {string += "+-- "}
    if (phoneGroup[2] != null) {string += "(" + phoneGroup[2] + ") "} else {string += "(--) "}
    if (phoneGroup[3] != null) {string += phoneGroup[3] + "-"}
    if (phoneGroup[4] != null) {string += phoneGroup[4]}
    return string
}
