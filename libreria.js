class Libro {
    constructor(titulo,autor,isbn){
        this.titulo=titulo;
        this.autor=autor;
        this.isbn=isbn;
        this.prestado="Disponible"
        }
        prestar =function(){
            return this.prestado="En uso"
        }
        devolver = function(){
             return this.prestado="Disponible"
        }
       get estado(){
        return this.prestado
       }
}

class Biblioteca {
    constructor(nombre){
        this.nombre=nombre;
        this.libros=[]
    }
    añadirLibros=function(libro){
            this.libros.push(libro)
        }
    buscarPorIsbn=function(buscado){
            this.libros.forEach(element => {
                if (element.isbn===buscado){
                    return console.log("el libro esta disponble")
                }
                
            })
        }
    prestarLibro=function(buscado){
                this.libros.forEach(element => {
                if (element.isbn===buscado){
                    element.prestar()
                    return console.log(`el estado del libro ha pasado a ${element.estado}`)
                }
                
            })

        }
    DevolverLibro=function(buscado){
                this.libros.forEach(element => {
                if (element.isbn===buscado){
                    element.devolver()
                    return console.log(`el estado del libro ha pasado a ${element.estado}`)
                }
                
            })

        }
    mostrarLibros=function(libros){
        this.libros.forEach(element => {
            console.log(`el libro ${element.titulo} con ibns ${element.isbn} del autor ${element.autor} se encuentra ${element.estado}`)
            
        });
    }



}
const libro = new Libro("Cien años de soledad", "Gabriel García Márquez", "11111");
let biblioteca= new Biblioteca("La mejor biblioteca")

biblioteca.añadirLibros(new Libro("Cien años de soledad", "Gabriel García Márquez", "11111"))
biblioteca.añadirLibros(new Libro("Docientos años de soledad", "Pepito Grillo", "10014"))
biblioteca.añadirLibros(new Libro("Dos piedras en la espalda", "Pedro Picapiedra", "11121"))
biblioteca.buscarPorIsbn("11111")
biblioteca.prestarLibro("11111")
biblioteca.mostrarLibros()



/* console.log(libro)
console.log(libro.estado)
console.log(libro.prestar())
console.log(libro.devolver()) */







