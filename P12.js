// 12. Simulación de API
// Crea un arreglo posts. Implementa funciones con promesas que simulen:
// •	Obtener todos los posts.
// •	Obtener un post por id.
// •	Agregar un nuevo post.

const posts = [                         // Arreglo inicial de posts
  { id: 1, titulo: "Primer post" },
  { id: 2, titulo: "Segundo post" }
];

function obtenerPosts() {               // Función que devuelve una promesa con todos los posts
  return new Promise((resolve) => {     // Nueva promesa
    resolve(posts);                 // Resuelve la promesa con el arreglo de posts
  });
}


function obtenerPostPorId(id) {                             // Función que devuelve una promesa para buscar un post por id
  return new Promise((resolve, reject) => {                 // Nueva promesa
    const post = posts.find(p => p.id === id);              // Busca el post por id
    post ? resolve(post) : reject("Post no encontrado");    // Resuelve o rechaza según si se encuentra o no
  });
}

function agregarPost(nuevoPost) {               // Función que devuelve una promesa para agregar un nuevo post  
  return new Promise((resolve) => {             // Simula agregar el post
    posts.push(nuevoPost);                      // Agrega el nuevo post al arreglo
    resolve(nuevoPost);                         // Resuelve la promesa con el nuevo post
  });   
}

obtenerPosts()                  // Llama a la función para obtener todos los posts
  .then(data => console.log("Todos los posts:", data)); // Muestra todos los posts

obtenerPostPorId(2)     // Llama a la función para obtener el post con id 2
  .then(post => console.log("Post encontrado:", post))  // Muestra el post encontrado
  .catch(error => console.log("Error:", error));    //  Manejo de error si no se encuentra

obtenerPostPorId(5)     // Intenta obtener un post con id 5 que no existe
  .then(post => console.log("Post encontrado:", post))
  .catch(error => console.log("Error:", error));    // Muestra el error

agregarPost({ id: 3, titulo: "Tercer post" })   // Agrega un nuevo post
  .then(post => console.log("Post agregado:", post));   // Muestra el post agregado