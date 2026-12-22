/* ============================================================
   RESEÑAS DE LA SALA INFANTIL
   ============================================================

   Este es el único archivo que necesitas editar para agregar,
   quitar o cambiar una reseña.

   Cada reseña es un bloque entre llaves { ... }. Copia uno de
   los ejemplos y cambia los datos:

     id:         nombre corto para el enlace (sin espacios ni tildes).
     frecuencia: número del dial. Mientras más grande, más a la derecha.
     titulo:     nombre del cuento.
     autor:      autor o autora.
     ilustrador: quien ilustró el libro (opcional).
     editorial:  nombre de la editorial (opcional).
     anio:       año de la edición, entre comillas (opcional).
     edad:       recomendación de edad (opcional).
     resena:     el texto que se lee en la ficha.
     audio:      ruta del MP3. Déjalo vacío ("") si aún no está grabado.

   Para agregar el audio:
     1. Copia el archivo MP3 en la carpeta "audios".
     2. Escribe aquí la ruta, por ejemplo: audio: "audios/mi-cuento.mp3"

   Después guarda los cambios. El sitio se actualiza solo en unos minutos.

   OJO: revisa que las frecuencias no se repitan y que el texto de cada
   reseña sea propio (no copies el texto de la contratapa del libro).
   ============================================================ */

const RESENAS = [
  {
    id: "elmer",
    frecuencia: "88.1",
    titulo: "Elmer",
    autor: "David McKee",
    ilustrador: "David McKee",
    editorial: "Norma",
    anio: "2005",
    edad: "Desde 4 años",
    resena:
      "Elmer no es un elefante como los demás: su piel es una manta de colores. Un día se cansa de llamar la atención y decide pintarse de gris para parecerse al resto. Lo que descubre al final nos encanta: sus amigos lo quieren tal como es, con sus chistes y sus colores. Un cuento lleno de humor para conversar sobre las diferencias y sobre lo aburrido que sería un mundo de elefantes todos iguales.",
    audio: "audios/elmer.mp3",
  },
  {
    id: "jirafo",
    frecuencia: "88.9",
    titulo: "Jirafo, el gato que quería alcanzar la luna",
    autor: "Myriam Yagnam",
    ilustrador: "Carmen Cardemil",
    editorial: "Zig Zag",
    anio: "2012",
    edad: "Desde 5 años",
    resena:
      "Jirafo es un gato que mira la Luna cada noche y se propone alcanzarla. Su empeño lo lleva a probar, a equivocarse y a volver a intentarlo, mientras descubre que el camino hacia lo que queremos también está lleno de hallazgos pequeños. Un cuento para conversar sobre los deseos grandes, la paciencia y las maneras de acortar las distancias.",
    audio: "audios/jirafo.mp3",
  },
  {
    id: "kiwala",
    frecuencia: "89.7",
    titulo: "Kiwala y la Luna",
    autor: "Ana María Pavez y Constanza Recart",
    ilustrador: "Paloma Valdivia",
    editorial: "Amanuta",
    anio: "2008",
    edad: "Desde 5 años",
    resena:
      "En la cordillera, la llama Kiwala y sus amigos —el cóndor, el puma y la serpiente— miran el cielo estrellado hasta que la Luna llena empieza a desaparecer. Convencidos de que alguien la está atacando, parten a rescatarla y descubren que las apariencias engañan. Un cuento andino para asombrarse con los eclipses y conversar sobre cómo se explican los fenómenos del cielo.",
    audio: "audios/kiwala-y-la-luna.mp3",
  },
  {
    id: "elal",
    frecuencia: "90.5",
    titulo: "Elal y los animales",
    autor: "Ana María Pavez",
    ilustrador: "Carmen Cardemil",
    editorial: "Amanuta",
    anio: "2011",
    edad: "Desde 4 años",
    resena:
      "Elal es un niño pequeño que crece en medio de la naturaleza del sur. En su camino se encuentra con distintos animales y, al mirarlos con atención, aprende de su fuerza, su astucia y su manera de vivir en la tierra. Un relato inspirado en tradiciones de los pueblos originarios de la Patagonia, que invita a escuchar, observar y conversar sobre el vínculo entre las personas y los animales.",
    audio: "audios/elal-y-los-animales.mp3",
  },
  {
    id: "luna",
    frecuencia: "91.5",
    titulo: "¿A qué sabe la Luna?",
    autor: "Michael Grejniec",
    ilustrador: "Michael Grejniec",
    editorial: "Kalandraka",
    anio: "1999",
    edad: "Desde 4 años",
    resena:
      "Los animales se preguntan a qué sabrá la Luna y quieren probarla, pero está muy lejos y ninguno llega solo. Uno sobre otro, arman una torre para alcanzarla. Un cuento sobre la curiosidad y el trabajo en equipo, ideal para conversar después: ¿a qué creen que sabe la Luna? ¿Y qué sabor tendrá el Sol?",
    audio: "audios/luna.mp3",
  },
  {
    id: "kiwala-selva",
    frecuencia: "92.3",
    titulo: "Kiwala va a la selva",
    autor: "Ana María Pavez",
    ilustrador: "Paloma Valdivia",
    editorial: "Amanuta",
    anio: "2009",
    edad: "Desde 4 años",
    resena:
      "Kiwala, la llama curiosa de los Andes, se anima a viajar hasta la selva. Entre hojas grandes, colores y ruidos nuevos, conoce animales muy distintos a los de su tierra y descubre que, aunque todo parezca raro al principio, se puede aprender mucho mirando y escuchando. Un cuento para conversar sobre la curiosidad, los viajes y la amistad entre seres diferentes.",
    audio: "audios/kiwala-va-a-la-selva.mp3",
  },
  {
    id: "beto-y-bella",
    frecuencia: "93.3",
    titulo: "Beto y Bella llegan a Chile",
    autor: "Gary Ramos M.",
    ilustrador: "Marianela Frank",
    editorial: "Zig Zag",
    anio: "2018",
    edad: "Desde 6 años",
    resena:
      "Beto y Bella son una pareja de guacamayas que vive tranquila en la selva amazónica hasta que los seres humanos empiezan a talar y quemar su hogar. Sin más remedio, emprenden un largo viaje hacia el sur de Chile, donde deberán ganarse la confianza de los animales del bosque. Una historia sobre migración, acogida y empatía, ideal para conversar sobre quienes llegan a un lugar nuevo buscando una vida mejor.",
    audio: "audios/beto-y-bella-llegan-a-chile.mp3",
  },
  {
    id: "el-calafate",
    frecuencia: "94.1",
    titulo: "El Calafate",
    autor: "Ana María Pavez",
    ilustrador: "Paloma Valdivia",
    editorial: "Amanuta",
    anio: "2005",
    edad: "Desde 5 años",
    resena:
      "Una anciana tehuelche ya no puede seguir la marcha de su pueblo por la estepa patagónica y se queda atrás, al cuidado del invierno. Cuando vuelve la buena estación, en ese lugar aparece una planta espinuda cargada de frutos morados: el calafate. Una leyenda del sur de Chile que explica el origen de esta fruta y guarda una promesa conocida: quien come calafate, siempre regresa.",
    audio: "audios/el-calafate.mp3",
  },
  {
    id: "papelucho",
    frecuencia: "95.3",
    titulo: "Papelucho",
    autor: "Marcela Paz",
    ilustrador: "Rommy Rivera",
    editorial: "Ediciones SM",
    anio: "2023",
    edad: "Desde 7 años",
    resena:
      "Papelucho cuenta su vida en un diario: la escuela, los hermanos, las travesuras y esas preguntas enormes que se le ocurren de repente. Es un clásico chileno que sigue haciendo reír y que funciona muy bien para leer por capítulos, una noche a la vez.",
    audio: "audios/papelucho.mp3",
  },
  {
    id: "pepito",
    frecuencia: "96.9",
    titulo: "Pepito y sus libruras",
    autor: "Pepe Pelayo",
    ilustrador: "Alex Pelayo",
    editorial: "Ediciones SM",
    anio: "2015",
    edad: "Desde 7 años",
    resena:
      "A Pepito le encargan una misión difícil: conseguir que su primo Patricio vuelva a leer cuentos clásicos, después de que una burla lo dejara desconfiado. Para lograrlo, Pepito inventa sus propias versiones de Caperucita Roja, El flautista de Hamelin y Blancanieves, con mucho humor y varios guiños al mundo de hoy. Un libro para reírse de los cuentos de siempre y descubrir que leer también puede ser una travesura.",
    audio: "audios/pepito-y-sus-libruras.mp3",
  },
  {
    id: "gatos-de-aurora",
    frecuencia: "97.7",
    titulo: "Los gatos de Aurora",
    autor: "Leslie Leppe",
    ilustrador: "Leslie Leppe",
    editorial: "Edebé",
    anio: "2008",
    edad: "Desde 4 años",
    resena:
      "Aurora comparte su mundo con gatos, y cada uno tiene su manera de moverse, de mirar y de pedir cariño. El cuento se detiene en esos gestos mínimos que convierten a un animal en compañero de juegos y de casa. Una invitación a observar con calma y a conversar sobre cómo cuidamos a los seres que viven con nosotros.",
    audio: "audios/los-gatos-de-aurora.mp3",
  },
  {
    id: "oruga",
    frecuencia: "98.7",
    titulo: "La oruga muy hambrienta",
    autor: "Eric Carle",
    ilustrador: "Eric Carle",
    editorial: "Philomel Books",
    anio: "2011",
    edad: "Desde 3 años",
    resena:
      "Una oruga pequeñita sale del huevo con mucha hambre. Come hojas, frutas y hasta un pastel… y después de tanto comer, algo mágico ocurre. Un cuento para los más pequeños de la casa: cuenta los días de la semana, los números y, de paso, la historia de una transformación.",
    audio: "",
  },
  {
    id: "bruja-aguja",
    frecuencia: "99.5",
    titulo: "La bruja aguja",
    autor: "Ana María Güiraldes",
    ilustrador: "Andrés Jullian",
    editorial: "Zig Zag",
    anio: "2018",
    edad: "Desde 6 años",
    resena:
      "Una bruja con nombre de costura: Aguja. Entre hilos, agujas y hechizos, el relato se mueve en el mundo de los cuentos de hadas con humor y un lenguaje que invita a jugar con las palabras. Una lectura para conversar sobre las brujas de siempre y descubrir que cambiar una historia también es cosa de imaginar.",
    audio: "audios/la-bruja-aguja.mp3",
  },
  {
    id: "don-croqueto",
    frecuencia: "100.3",
    titulo: "Don Croqueto",
    autor: "María José Floriano",
    ilustrador: "Marta Moreno",
    editorial: "Amigos de papel",
    anio: "2020",
    edad: "Desde 6 años",
    resena:
      "Don Croqueto es un payaso coqueto y pizpireto que recorre la ciudad con una calabaza en la cabeza, los bolsillos llenos de trucos y una croqueta por nariz. Su misión es seria: hacer reír a unos vecinos apurados que llevan horas sin sonreír. Un álbum escrito en rima, con humor y color, para recordar lo importantes que son las risas compartidas y mirarnos a los ojos de vez en cuando.",
    audio: "audios/don-croqueto.mp3",
  },
  {
    id: "ratita-marita",
    frecuencia: "101.9",
    titulo: "Ratita Marita",
    autor: "Ana María Güiraldes",
    ilustrador: "María José Arce",
    editorial: "Zig Zag",
    anio: "2018",
    edad: "Desde 4 años",
    resena:
      "Marita está invitada a la fiesta de laucha Monona y no sabe qué ponerse: le parece que no tiene nada lindo. Su abuela la tranquiliza y le recuerda que sus dientes color yeso y sus ojitos brillantes bastan para lucirse. Así, con más confianza que ropa, Marita llega a la fiesta y se lleva todas las miradas. Un cuento breve y tierno para conversar sobre la vergüenza, los apuros de último minuto y eso que nos hace lindos sin necesidad de un vestido nuevo.",
    audio: "audios/ratita-marita.mp3",
  },
  {
    id: "princesa-de-sal",
    frecuencia: "102.7",
    titulo: "La princesa de sal",
    autor: "Francesc Boada",
    ilustrador: "Xan López D.",
    editorial: "La Galera Popular",
    anio: "1997",
    edad: "Desde 6 años",
    resena:
      "¿Qué pasaría si una princesa estuviera hecha de sal? Este cuento toma esa idea y la convierte en una fábula sobre lo frágil, lo valioso y lo que ocurre cuando alguien quiere proteger demasiado aquello que quiere. Un relato breve, con giros inesperados, para conversar sobre los cuidados y las distintas maneras de querer.",
    audio: "audios/la-princesa-de-sal.mp3",
  },
  {
    id: "mampato",
    frecuencia: "103.7",
    titulo: "Las aventuras de Mampato en el Cruce de los Andes",
    autor: "Themo Lobos",
    ilustrador: "Oscar Vega",
    editorial: "Quebecor",
    anio: "2009",
    edad: "Desde 8 años",
    resena:
      "Mampato y Ogú viajan al Chile de la Independencia y se suman al Ejército de los Andes, justo cuando la columna cruza la cordillera rumbo a Chacabuco. En medio del frío y el cansancio, Mampato pierde su cinto espacio-temporal y queda atrapado en el pasado junto a su amigo. Una aventura histórica de Themo Lobos, con batallas, amistad y un montón de detalles para descubrir en cada página.",
    audio: "audios/mampato-cruce-de-los-andes.mp3",
  },
  {
    id: "adela",
    frecuencia: "104.5",
    titulo: "Adela y los calcetines desaparecidos",
    autor: "Florencia Herrera",
    ilustrador: "Bernardita Ojeda",
    editorial: "Amanuta",
    anio: "2018",
    edad: "Desde 5 años",
    resena:
      "Adela es una niña ciega y, como cualquiera, tiene sus calcetines preferidos. Cuando desaparecen, se lanza a buscarlos con la ayuda de sus otros sentidos y de quienes la acompañan. Contada con humor y ternura, con troqueles que ayudan a entender su forma de mirar el mundo, esta historia abre una conversación sobre la discapacidad visual, la autonomía y las muchas maneras de orientarse.",
    audio: "audios/adela-y-los-calcetines-desaparecidos.mp3",
  },
  {
    id: "ada",
    frecuencia: "105.1",
    titulo: "Las pesadillas de Ada",
    autor: "Isabel Córdova Rosas",
    ilustrador: "Chata Lucini",
    editorial: "Ediciones SM",
    anio: "2003",
    edad: "Desde 6 años",
    resena:
      "Ada es valiente de día, pero de noche los monstruos de sus pesadillas le quitan el sueño. Harta de tenerles miedo, decide enfrentarlos: los busca, los mira de cerca y hasta le planta una bofetada a un hombrecillo peludo. Un relato con humor sobre los miedos nocturnos, ideal para leer antes de dormir y conversar sobre esas cosas que se ven enormes cuando la pieza queda a oscuras.",
    audio: "audios/las-pesadillas-de-ada.mp3",
  },
  {
    id: "amigos",
    frecuencia: "106.1",
    titulo: "Amigos",
    autor: "Caro Celis",
    ilustrador: "Caro Celis",
    editorial: "Cocorocoq",
    anio: "2019",
    edad: "Desde 4 años",
    resena:
      "Un relato breve y cercano sobre la amistad, contado con la voz y la ternura que caracterizan a Caro Celis. Sus personajes descubren que estar con otros también es compartir juegos, escucharse y acompañarse en lo cotidiano. Una historia para conversar sobre lo que hacemos por quienes queremos y lo bien que se siente tener amigos.",
    audio: "audios/amigos.mp3",
  },
  {
    id: "travesuras-de-polita",
    frecuencia: "106.7",
    titulo: "Travesuras de Polita",
    autor: "Alicia Morel",
    ilustrador: "Andrés Jullian",
    editorial: "Zig Zag",
    anio: "2012",
    edad: "Desde 6 años",
    resena:
      "Polita no busca complicaciones, pero las travesuras le salen al encuentro en la casa, en la escuela o con sus amigos. Alicia Morel escribe con un humor cercano, de esos que reconocemos en la vida diaria, y deja espacio para reírnos de los enredos sin perder cariño por quienes los protagonizan. Un cuento para conversar sobre los errores, las risas compartidas y cómo se arreglan las cosas después.",
    audio: "audios/travesuras-de-polita.mp3",
  },
  {
    id: "copo-de-nieve",
    frecuencia: "107.3",
    titulo: "Copo de Nieve",
    autor: "Benji Davies",
    ilustrador: "Benji Davies",
    editorial: "Zig Zag",
    anio: "2020",
    edad: "Desde 4 años",
    resena:
      "Muy arriba, en una nube de invierno, nace un pequeño copo de nieve. Mientras cae dando tumbos por el cielo, en la tierra una niña llamada Noelia mira por la ventana y desea con todas sus ganas que nieve. Dos viajes se cruzan: el del copo, que baja sin apuro, y el de Noelia, que espera con paciencia. Un álbum delicado para leer en días fríos, conversar sobre el clima, la espera y la idea de que cada copo —como cada persona— es único.",
    audio: "audios/copo-de-nieve.mp3",
  },
];
