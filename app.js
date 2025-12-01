//Muestra un mensaje de bienvenisa en la consola
console.log("Sistema EBAC de Registro de Alumnos");


//Se define un arreglo de registro con datos de alumnos en EBAC
var registro = [

    //Se muestra lista de alumnos por medio de objetos
    {nombre: "Salvador Mora", edad: "30", zonaResidencia: "CDMX", nombrePrograma:"Desarrollador Front End de Cero a Pro", email: "salvadormora@ebac.mx"},
    {nombre: "María  Hubert", edad: "34", zonaResidencia: "Edo Mex", nombrePrograma:"Desarrollador Back End con Python", email: "maria@ebac.mx"},
    {nombre: "Fernanda Cortez", edad: "81", zonaResidencia: "Cancun", nombrePrograma:"Ingles", email: "fercortez@ebac.mx"},
    {nombre: "Heber Martinez", edad: "41", zonaResidencia: "Ecatepec", nombrePrograma:"Marketing", email: "heber@ebac.mx"},
    {nombre: "Dulce López", edad: "20", zonaResidecia: "Puebla", nombrePrograma: "Diseño", email: "dulce@ebac.mx"},
];

//Función que permite agregar un nuevo alumno al arreglo de registro
function agregarAlumno(){

    //Se le solicita información al usuario para el registro de un nuevo alumno
    var nombre = prompt("Ingresa el nombre del nuevo alumno");
    var zonaResidencia = prompt("Ingresa la zona de residencia del alumno");
    var edad = prompt("Ingresa la edad del alumno");
    var nombrePrograma = prompt("Ingresa el nombre del programa a estudiar");
    var email = prompt("Ingresa el correo email del alumno");

    //Crea un objeto que se llama nuevoAlumno con los datos ingresados
    var nuevoAlumno = {nombre: nombre, edad: edad, zonaResidencia: zonaResidencia, nombrePrograma: nombrePrograma, email: email};

    //Almacenar por el método push la información de un nuevo alumno en nuestro arreglo registro
    registro.push(nuevoAlumno);
}


//Función para consultar los registros de los alumnos
function consultarRegistros(){

    //Este ciclo for itera sobre cada uno de los registros del arreglo
    for(var i = 0; i < registro.length; i++){

        //Esta lista de console,log permite ver al usuario el registro en la consola
        console.log("Nombre: " + registro[i].nombre);
        console.log("Edad: " + registro[i].edad);
        console.log("Zona de residencia: " + registro[i].zonaResidencia);
        console.log("Nombre del programa: " + registro[i].nombrePrograma);
        console.log("Email: " + registro[i].email);
    };

}

//Esta funcion `permite generar un nuevo arreglo que no contenga la información del alumno deseado
function eliminarAlumno(){

    //Solicita al usuario el nombre del alumno a eliminar
var nombreAeliminar = prompt("Ingresa el nombre del alumno a eliminar");


//Utiliza el metodo filter para crear un nuevo arreglo sin el alumno a eliminar
registro = registro.filter(alumno => alumno.nombre !== nombreAeliminar);


}


//Ciclo do while permite repetir el menú cuando es indicado hasta que no se cumpla la condición
do{ 

 //Variable que toma la elección del usuario para ejecutar la función indicada
var opcion = prompt("Seleccione una opción: \n1. Agregar registro \n2. Consultar registros de los nuevos alumnos \n3. Eliminar registro \n4. Salir");


//Se declara este if para dar a elegir al usuario la opción que quiera
if(opcion === "1"){
agregarAlumno();
} else if(opcion === "2"){
    consultarRegistros();
}else if(opcion === "3"){
    eliminarAlumno();
}else if("Salida"){
    alert("Salir del sistema");
}else{
    alert("Opción inválida, elige otra");
}

//Esta variable nos permite elegir si hacemos otra acción o cerramos el ciclo
var continuar = prompt("¿Deseas hacer otra acción?(S/N)");


//while que se encarga de cerrar el ciclo
} while(continuar === "s");





