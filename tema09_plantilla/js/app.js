/*
  Tarea 9 · DWEC · [German Galvez Aranda]
  Laboratorio de eventos.

  Cómo usar esta plantilla:
  · El HTML ya está hecho. Escribe tu código donde pone TODO y, cuando termines, borra el TODO.
  · Los eventos, con addEventListener. El atributo onclick y la propiedad .onclick solo salen
    en el ejercicio 1, para compararlos.
  · Flechas en los callbacks; declaración, function nombre() { ... }, para las funciones con nombre.
    Dentro de una flecha, this NO es el elemento: usa e.target o e.currentTarget.
  · Los resultados se pintan en la página con createElement, textContent, classList y append.
    Nada de alert().
  · Cada ejercicio deja también su rastro en la consola con console.log().
  · let y const, nunca var. Compara siempre con ===. Comillas rectas.
  · El ejercicio 6 (cookies) solo funciona con Live Server, no abriendo el archivo con doble clic.
*/

console.log("app.js cargado");

// ============================================================
// Ejercicio 1 · Tres formas de enganchar un evento
// ============================================================

const registro1 = document.querySelector("#registro1");

// Ya está hecha: escribe una línea en el registro del ejercicio 1
function anotar1(forma, texto) {
  const li = document.createElement("li");
  li.classList.add("list-group-item", "py-1");
  const negrita = document.createElement("strong");
  negrita.textContent = forma;
  li.append(negrita, `: ${texto}`);
  registro1.append(li);
  console.log(`Ejercicio 1 · ${forma}: ${texto}`);
}

// Forma 1: el atributo onclick del HTML llama a esta función. Ya está hecha: es el modelo
function formaAtributo() {
  anotar1(
    "atributo onclick",
    "mezcla HTML y JavaScript; solo se ve en código antiguo",
  );
}

//Seleccionamos el boton con el id
const btnPropiedad = document.getElementById("btnPropiedad");

//1º Manejador del evento click

btnPropiedad.onclick = function () {
  anotar1("propiedad .onclick", "Pimer manejador");
};

//2º Manejador del evento click

btnPropiedad.onclick = function () {
  anotar1("propiedad .onclick", "Segundo manejador");
};

// Forma 3: addEventListener

const btnListener = document.getElementById("btnListener");

//1º Manejador

btnListener.addEventListener("click", () => {
  anotar1("addEventListener", "Primer manejador");
});

// Añadimos un segundo manejador.
// Los dos se mantienen y se ejecutan al pulsar

btnListener.addEventListener("click", () => {
  anotar1("addEventListener", "segundo manejador");
});

//Boton q solo responde 1 vez

//Seleccionamos el boton
const btnUnaVez = document.getElementById("btnUnaVez");

//Añadimos el evento click
btnUnaVez.addEventListener(
  "click",
  (e) => {
    //Escribimos una linea en el registro
    anotar1("addEventListener", "boton pulsado solo una vez");

    //cambiamos el texto del boton
    e.currentTarget.textContent = "Ya no responde";

    //Mostramos en consola los dos elementos

    console.log("e.target: ", e.target);
    console.log("e.currentTarget: ", e.currentTarget);
  },
  { once: true },
);

//LIMPIAR REGISTRO

//Seleccionamos el enlace para limpiar
document.getElementById("limpiar1").addEventListener("click", (e) => {
  e.preventDefault();

  //Limpiamos el registro
  document.getElementById("registro1").textContent = "";
});

function limpiarRegistro1() {
  registro1.textContent = "";
}

// TODO: que #limpiar1 llame a limpiarRegistro1() al pulsarlo.

// ============================================================
// Ejercicio 2 · Teclado
// ============================================================

const teclas = document.querySelector("#teclas");
const tecla = document.querySelector("#tecla");
const codigo = document.querySelector("#codigo");

// Ya está hecha: enciende (verde) o apaga la etiqueta de una tecla modificadora
function marcar(etiqueta, pulsada) {
  etiqueta.classList.toggle("text-bg-success", pulsada);
  etiqueta.classList.toggle("text-bg-light", !pulsada);
}

//Q TECLAS PULSAMOS

teclas.addEventListener("keydown", (e) => {
  //Mostramos la tecla a la q le hemos dado

  tecla.textContent = e.key;

  //Codigo fisico de esa tecla

  codigo.textContent = e.code;

  //Cmprobamos si pulsamos MAYUS,CTRL O ALT
  marcar(document.querySelector("#mayus"), e.shiftKey);
  marcar(document.querySelector("#ctrl"), e.ctrlKey);
  marcar(document.querySelector("#alt"), e.altKey);

  //Mostramos en consola
  console.log("Tecla pulsada: ", e.key);
  console.log("Codigo de la tecla: ", e.code);
});

//Escribir cifras

//casilla y aviso

const soloCifras = document.querySelector("#soloCifras");
const aviso2 = document.querySelector("#aviso2");

//Escuchamos cada tecla q se pulsa
soloCifras.addEventListener("keydown", (e) => {
  if (e.key.length === 1 && !/[0-9]/.test(e.key) && !e.ctrlKey) {
    e.preventDefault();

    //Mensaje explicando pq no se escribe

    aviso2.textContent = `${e.key} no es una cifra.`;

    //Mostramos error en consola
    console.log("Tecla rechazada: ", e.key);
  } else {
    aviso2.textContent = "";
  }
});

//ATAJO TECLADO

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    //Limpiamos el registro del ejercicio 1
    document.querySelector("#registro1").textContent = "";

    //Limpiamos el registro del ejercicio 3
    document.querySelector("#registro3").textContent = "";

    //Vaciamos la casilla
    teclas.value = "";

    //Devolvemos a su estado inicial

    tecla.textContent = "";
    codigo.textContent = "-";

    marcar(document.querySelector("#mayus"), false);
    marcar(document.querySelector("#ctrl"), false);
    marcar(document.querySelector("#alt"), false);

    //Limpiamos el aviso d las cifras
    aviso2.textContent = "";

    //Mostramos en consola
    console.log("Atajo de teclado: Escape. Todo limpio.");
  }
});

// ============================================================
// Ejercicio 3 · Captura y burbujeo
// ============================================================

const registro3 = document.querySelector("#registro3");
const verCaptura = document.querySelector("#verCaptura");
const pararEnMedio = document.querySelector("#pararEnMedio");
let ultimoEvento = null;

// Ya está hecha: escribe en #registro3 la fase y la caja que está escuchando (e.currentTarget).
// El MISMO objeto event viaja por las tres cajas: si llega otro, es un clic nuevo y la lista empieza de cero.
function anotar3(e, fase) {
  if (e !== ultimoEvento) {
    registro3.textContent = "";
    ultimoEvento = e;
  }
  const li = document.createElement("li");
  li.textContent = `${fase} en ${e.currentTarget.id} (target: ${e.target.id})`;
  registro3.append(li);
  console.log(`Ejercicio 3 · ${li.textContent}`);
}

//Seleccionar las 3 cajas

const cajas = document.querySelectorAll("#exterior, #medio, #interior");

//Añadir los dos manejadores

cajas.forEach((caja) => {
  caja.addEventListener(
    "click",
    (e) => {
      if (verCaptura.checked) {
        anotar3(e, "captura");
      }
    },
    true,
  );

  caja.addEventListener("click", (e) => {
    anotar3(e, "burbujeo");

    if (pararEnMedio.checked && e.currentTarget.id === "medio") {
      e.stopPropagation();

      registro3.lastElementChild.append(" stopPropagation()");

      console.log("Propagación detenida en medio");
    }
  });
});

// ============================================================
// Ejercicio 4 · Delegación: un solo manejador para toda la lista
// ============================================================

const ideas = document.querySelector("#ideas");
const idea = document.querySelector("#idea");

// Ya está hecha: cuenta las ideas tachadas y escribe «1 de 3» en #totalIdeas
function actualizarTotal() {
  const hechas = ideas.querySelectorAll(".text-decoration-line-through").length;
  document.querySelector("#totalIdeas").textContent =
    `${hechas} de ${ideas.children.length}`;
}



function crearIdea(texto) {

const li=document.createElement("li");

li.className="list-group-item d-flex align-items-center gap-2";

//Creamos un span para guardar el texto

const span=document.createElement("span");

//hacemos q el txto ocupe el espacio disponible

span.className="flex-grow-1";

//Introducir texto recbido en la funcion

span.textContent=texto;

//Boton borrar idea

const boton=document.createElement("button");


//Para q no envie ningun formulario

boton.type="button";

boton.className="btn-close";

//Descripcion boton

boton.setAttribute("aria-label","Borrar");

//texto y boton dntro de LI
li.append(span, boton);

//añadir nueva idea

ideas.append(li);

console.log("Nueva idea creada:",texto);

}

//FORM

//seleccionamos el formulario
const formIdea=document.querySelector("#formIdea");

formIdea.addEventListener("submit",(e)=>{
    e.preventDefault();
    const texto=idea.value.trim();

    //comprobamos si esta vacio

    if(texto===""){
      idea.classList.add("is-invalid");
      return;
    }

    //si es correcto quitamos el error

    idea.classList.remove("is-invalid");

    crearIdea(texto);

    e.target.reset();

    actualizarTotal();

    console.log("Formulario enviado correctamente");
});


//Quitar error al escribir


idea.addEventListener("input",()=>{

  //Quitamos la marca de error del campo
  idea.classList.remove("is-invalid");
});


//DELEGACION EVENTOS


ideas.addEventListener("click",(e)=>{

  const li=e.target.closest("li");

  if(li===null){
    return;
  }

  //Comprobamos si se ha pulsado el boton de borrar

  if(e.target.classList.contains("btn-close")){

    li.remove();

    console.log("IDEA ELIMINADA");
  }else{
    li.classList.toggle("text-decoration-line-through");

    //Cambiamos el color del texto
    li.classList.toggle("text-body-secondary");

    console.log("ESTADO DE LA IDEA CAMBIADO");
  }


  actualizarTotal();
});


actualizarTotal();

// ============================================================
// Ejercicio 5 · Comprobador con expresiones regulares
// ============================================================

// ^ y $: la expresión tiene que cubrir el texto entero, no solo un trozo
const REGLAS = {
  dni: /^[0-9]{8}[A-Z]$/i, // ya está hecha: es el modelo
  cp: /^(0[1-9]|[1-4][0-9]|5[0-2])[0-9]{3}$/,
  telefono: /^[6789][0-9]{8}$/,
  matricula: /^[0-9]{4}[BCDFGHJKLMNPRSTVWXYZ]{3}$/i,
  correo: /^[^\s@]+@[^\s@]+\.[A-Z]{2,}$/i
};



// ============================================================
// Ejercicio 6 · Preferencias en cookies
// ============================================================

const TREINTA_DIAS = 60 * 60 * 24 * 30; // max-age va en segundos
const formPrefs = document.querySelector("#formPrefs");
const nombre6 = document.querySelector("#nombre6");

// Ya está hecha: crea o cambia UNA cookie (las demás siguen ahí). Es el modelo para escribirlas
function guardarCookie(nombre, valor) {
  document.cookie = `${nombre}=${encodeURIComponent(valor)}; max-age=${TREINTA_DIAS}; path=/; SameSite=Lax`;
}

// TODO: devuelve el valor de la cookie con ese nombre, decodificado con decodeURIComponent(), o null si no está.
//       document.cookie es un texto: "tema=oscuro; nombre=Luc%C3%ADa". Trocéalo con split("; ") y busca con
//       find() el trozo que empieza (startsWith) por `${nombre}=`. El valor es todo lo que va detrás de ese "=":
//       no uses split("="), que se pierde lo que haya detrás de un segundo "=".
function leerCookie(nombre) {
  let cookies= document.cookie.split("; ");
  let cookie=cookies.find(elemento=>elemento.startsWith('${nombre}='));

  if(!cookie){
    return null;
  }

  return decodeURIComponent(cookie.substring(nombre.length+1));
}

// TODO: vuelve a escribir la cookie vacía, con max-age=0 y el mismo path=/.
function borrarCookie(nombre) {
  document.cookie=`${nombre}=; max-age=0; path=/`;
}

// Ya está hecha: pone toda la página en tema claro u oscuro (el atributo data-bs-theme de Bootstrap)
function aplicarTema(tema) {
  document.documentElement.setAttribute(
    "data-bs-theme",
    tema === "oscuro" ? "dark" : "light",
  );
}

// TODO: lee las cookies "nombre" y "tema" y:
//       · aplica el tema (si no hay cookie, el claro) y marca su botón: #temaClaro o #temaOscuro (checked);
//       · pon el nombre en #nombre6 (o vacía la casilla si no hay);
//       · escribe en #saludo «Hola, Lucía. Tu tema es el oscuro.» o «No hay preferencias guardadas.»;
//       · enseña en #verCookies lo que hay en document.cookie, o «(vacío)».


function mostrarPreferencias() {
//leer cookies
let nombre=leerCookie("nombre");
let tema=leerCookie("tema");

//Aplicar tema
let temaActual=tema ||"claro";
aplicarTema(temaActual);

//Marcar boton

document.querySelector("#temaClaro").checked=temaActual==="claro";

document.querySelector("#temaOscuro").checked=temaActual==="oscuro";

//nombre en la casilla

document.querySelector("#nombre6").value=nombre || "";

//saludo
if(nombre && tema){
  document.querySelector("#saludo").textContent=`Hola, ${nombre} Tu tema es el ${tema}`;
}else{
  document.querySelector("#saludo").textContent="No hay preferencias guardadas";
}

//Mostrar cookies

document.querySelector("#verCookies").textContent=document.cookie || "(vacio)";

}

// TODO: submit de #formPrefs: cancela el envío. Si #nombre6 está vacío (trim), "is-invalid" y no sigas.
//       Si no, guarda las cookies "nombre" y "tema" (el valor del radio marcado: [name='tema']:checked)
//       y llama a mostrarPreferencias().

// TODO: clic en #borrarPrefs: borra las dos cookies, vacía el formulario con reset() y llama a mostrarPreferencias().

// Al cargar la página: lo que haya guardado de la otra vez

document.querySelector("#formPrefs").addEventListener("submit",function(event){
  event.preventDefault();

    let nombre=document.querySelector("#nombre6");
    let tema=document.querySelector("[name='tema']:checked");

    if(nombre.value.trim()===""){
      nombre.classList.add("is-invalid");
      return;
    }

    nombre.classList.remove("is-invalid");

    //guardar cookie

    document.cookie=`nombre=${encodeURIComponent(nombre.value.trim())}; path=/`;

    document.cookie = `tema=${encodeURIComponent(tema.value)}; path=/`;

    mostrarPreferencias();
});


    document.querySelector("#borrarPrefs").addEventListener("click",function(){

      borrarCookie("nombre");
      borrarCookie("tema");

      document.querySelector("#formPrefs").reset();

      mostrarPreferencias();
    });




mostrarPreferencias();
