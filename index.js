const [ , , metodo ] = process.argv; //Al 3er argumento pasado en consola se lo asigno la variable "metodo". Este argumento son las peticiones HTTP a realizar (GET,POST,DELETE)

const URL_API = "https://fakestoreapi.com/products";

const gestionarPeticion = async () => {

    //Valido que se haya pasado un 3er argumento por consola, que será la solicitud HTTP
    if(!metodo){
        console.error("Error de peticion, indicar metodo");
        return;
    }
    try{
        //Uso un switch para filtrar las diferentes peticiones HTTP a realizar evaluando la variable "metodo". En caso de que en "metodo" no se haya pasado una solicitud HTTP, muestra un mensaje adviritiendo eso
        switch(metodo.toUpperCase()){
            case "GET": {

                console.log("Entrando a la opcion GET\n")

                //Si se decide pasar un id tambien como argumento al realizar la peticion GET, la asigno a la variable "id"
                const id = process.argv[3];

                //Operador ternario para determinar la url final con GET. Si existe id, se agrega a la url para extraer el producto con esa id. Caso contrario se traen todos los productos
                const url_final = id ? `${URL_API}/${id}` : `${URL_API}`;
                
                console.log(`Realizando conexion a ${url_final}\n`)

                //Realizo la conexion a la url de la API
                const respuesta = await fetch(url_final);
                
                //Verifica si la conexion fue exitosa o no
                if(!respuesta.ok){
                    throw new Error("Error en la conexion")
                }

                //Cargo los productos en la variable productos
                const productos = await respuesta.json();


                //Reviso si no se usó un id, verificando si de la API trajimos un array o un objeto. Si no se usó id, se trae un array con todos los productos, el cual recorremos con un for. Si se usó id, se trae un objeto, al cual accedo a la propiedad que quiera
                if(Array.isArray(productos)){
                    console.log("Accediendo a la lista de productos...\n\n----------LISTA DE PRODUCTOS---------");
                    for(let i = 0; i < productos.length ; i++){
                    let { id, title } = productos[i]
                    console.log(`Producto ${id}: ${title}`)
                }
                } else {
                    console.log(`Accediendo a producto con ID ${id}...\n\nProducto ${id}: ${productos.title}\n`)
                };
                break;
            }

            case "POST": {

                console.log("Accediendo a metodo POST\n");

                //Uso destructuring para asignarle variables a los datos del nuevo producto pasados como argumentos en consola y poder manipularlos
                const [ , , metodo , title , price , category ] = process.argv;

                if(!title||!price||!category){
                    console.log("Error al realizar la solicitud. Algun/os campo/s no fueron completados con datos\n");
                    break;
                }else if(isNaN(price)){
                    console.log("Error al realizar la solicitud. Poner precio en numeros\n");
                    break;
                }

                //Uso las variables para crear un objeto que será pasado a la API para crear el nuevo producto
                const nuevoProducto = {
                    title: title,
                    price: price,
                    category: category
                };

                console.log("Creando producto...\n")
                
                //Hago la conexion a la API, enviando en el body el nuevo producto como un string por medio de JSON.stringify() para que la API lo pueda recibir
                const respuesta = await fetch(URL_API, {
                    method: "POST",
                    headers: {
                        "content-type": "application/json"
                    },
                    body: JSON.stringify(nuevoProducto)});
                
                //Verifica si la conexion fue exitosa o no
                if(!respuesta.ok){
                    throw new Error("Error en la conexion")
                }
                
                //Ahora recibo el nuevo producto desde la API y por medio de .json() lo hago un objeto para poder manipularlo y extraer sus datos
                const nuevo = await respuesta.json();

                console.log(`Producto creado con exito! \nNombre: ${nuevo.title} \nPrecio: ${nuevo.price} \nCategoria: ${nuevo.category}\n`)
                break;
            }
            case "DELETE":{
                console.log("Entrando en opcion DELETE\n")

                //Asigno a la variable el id del producto a eliminar, pasado como 3er argumento en consola 
                const id_eliminar = process.argv[3];

                //Verifico si se pasó un ID y si se pasó un numero como ID
                if (!id_eliminar || isNaN(id_eliminar)){
                    console.log("Ingrese un ID en numeros para poder eliminar ese producto!\n");
                    break;
                }else{
                    console.log(`Buscando producto ID ${id_eliminar}...\n`);
                };
                
                //Armo la URL junto con el id del producto a eliminar
                const url_final = `${URL_API}/${id_eliminar}`

                //Realizo el fetch
                const respuesta = await fetch(url_final, {
                    method: "DELETE",
                });

                //Verifica si la conexion fue exitosa o no
                if(!respuesta.ok){
                    throw new Error("Error en la conexion")
                }
                
                //La API devuelve el producto eliminado como un objeto
                const eliminado = await respuesta.json();

                console.log(`Confirmado, producto con ID ${eliminado.id} eliminado!\nNombre: ${eliminado.title}\nPrecio: ${eliminado.price} \nCategoria: ${eliminado.category}\n`)

                break;
            }
            default:
                console.log("Por favor ingrese una solicitud HTTP valida; GET, POST o DELETE\n")
            };
        
    }catch(error){
        console.error(`Ocurrio un error al procesar la solicitud. Error: ${error}\n`);
    };
}

gestionarPeticion();