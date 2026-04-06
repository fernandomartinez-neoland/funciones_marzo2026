
//////////////////////////////////////////
////////////////funcion de flecha//////////
//////////////////////////////////////////


// cuando le asignamos una funcion a una variable, no podemos llamar a la variable antes de la declarcion de la funcion
const imprimir = () => {//funcion de flecha
    console.log("hola")
}
// para ejecutar la funcion debemos llamar a la funcion en algun momento
// en este caso le asignamos una funciona  una variable y toca llamar a la variable para que ejecute a la funcione
// por norma general, cuando se lla a una funcion deben llevar parentesis al final, como a esta variable le asignamos una funcion, entonces toca llamar a la variable con los parentesis al final
imprimir();



//////////////////////////////////////////
////////////funcion autoejecutable//////////
//////////////////////////////////////////


// esta es una funcion autoejecutable, se ejecuta usando 2 parenteses, dentro de los primeros parentesis va una funcion de flecha que tendra las acciones a ejecutar
(
    ()=>{
        console.log("otra funcion")
    }
)();//al final se coloca un parentesis extra sin separacion de ningun tipo para asegurar la autoejecucion


//////////////////////////////////////////
////////////////funcion nombrada//////////
//////////////////////////////////////////

// con las funciones nombradas podemos llamarlas cuando nos de la gana, esta se salta la cascada y ejecutamos la funcion en donde sea que llamo a la funcion
nombre();
function nombre(){
    console.log("funcion nombrada")
}

//////////////////////////////////////////
////////////////parametros //////////
//////////////////////////////////////////

/////////////////un parametro////////////
saludo("fulanito")

function saludo(name){
    console.log(`hola ${name}`)
}



///////////// mas parametros///////////
function clase(alumnoA, alumnoB, alumnoC){
    console.log(`hola ${alumnoA}`)
    console.log(`hola ${alumnoB}`)
    console.log(`hola ${alumnoC}`)
}

const std="pepito"
clase("mario", std, "carlos")

