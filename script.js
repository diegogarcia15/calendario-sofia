const calendario = document.getElementById("calendario");

for (let i = 1; i <= 24; i++) {
    const boton = document.createElement("button");
    boton.className = "dia";
    boton.textContent = i + " 🎁";
const hoy = new Date();
const fechaActual = new Date(2026, 11, hoy.getDate());
const diaDesbloqueado = hoy.getMonth() === 11 && hoy.getFullYear() === 2026;

if (!diaDesbloqueado || i > hoy.getDate()) {
    boton.disabled = true;
    boton.classList.add("bloqueado");
}

    boton.addEventListener("click", function() {
        const modal = document.getElementById("sorpresa");
        const titulo = document.getElementById("titulo-sorpresa");
        const contenido = document.getElementById("contenido-sorpresa");

        titulo.textContent = "Día " + i + " ♡";

     if (i % 2 !== 0) {
    const recuerdos = {
        1: {
            titulo: "Mi persona favorita ♡",
            texto: "Desde que llegaste a mi vida, muchas cosas son más bonitas."
        },
        3: {
            titulo: "Tu sonrisa",
            texto: "Una de las cosas que más me gustan de ti es tu sonrisa. Nunca quiero que te falten motivos para sonreír."
        },
        5: {
            titulo: "Nuestro primer beso",
            texto: "Un recuerdo que siempre voy a guardar con muchísimo cariño."
        },
        7: {
            titulo: "Tú y yo",
            texto: "Me encanta compartir momentos contigo, incluso los más sencillos."
        },
        9: {
            titulo: "Mi suerte",
            texto: "Qué suerte haber coincidido contigo."
        },
        11: {
            titulo: "Tus ojitos",
            texto: "Podría pasarme horas mirándote y seguirían pareciéndome preciosos."
        },
        13: {
            titulo: "Nuestros recuerdos",
            texto: "Cada momento contigo se convierte en algo que quiero recordar."
        },
        15: {
            titulo: "Un año juntos",
            texto: "Gracias por todo lo que hemos vivido y por todo lo que nos queda."
        },
        17: {
            titulo: "Mi lugar favorito",
            texto: "No importa dónde estemos, si estoy contigo ya es un buen sitio."
        },
        19: {
            titulo: "Lo que más quiero",
            texto: "Me encanta tu forma de quererme, de bromear conmigo y de ser tú."
        },
        21: {
            titulo: "Siempre tú",
            texto: "Si tuviera que volver a elegir, volvería a elegirte a ti."
        },
        23: {
            titulo: "Un día más contigo",
            texto: "Ojalá nos queden muchísimos recuerdos más por crear."
        }
    };

    contenido.innerHTML = `
        <h3>${recuerdos[i].titulo}</h3>
        <img src="fotos/dia${i}.jpg">
        <p>${recuerdos[i].texto}</p>
    `;
} else {
    const sorpresas = {
        2: {
            titulo: "Una pequeña carta 💌",
            texto: "Quiero que sepas que eres una persona increíble y que me siento muy afortunado de tenerte en mi vida."
        },
       4: {
    titulo: "Nuestra primera canción ♡",
    texto: "Nuestra primera canción, con esto empezó todo.",
    spotify: "6T6Pu6rbrQJDhDjReKk3wJ"
},
        6: {
            titulo: "Un recuerdo especial",
            texto: "¿Te acuerdas de nuestros primeros momentos juntos? Son recuerdos que siempre voy a guardar."
        },
       8: {
    titulo: "Un vídeo para ti ♡",
    texto: "Quería guardar este vídeo para que lo vieras.",
    video: "video1.mp4"
},
        10: {
            titulo: "Lo que más me gusta de ti",
            texto: "Tu sonrisa, tus ojos, tu forma de quererme y esa manera tan tuya de hacerme feliz."
        },
        12: {
    titulo: "Otro recuerdo nuestro ♡",
    texto: "Un vídeo más para guardar entre nuestros recuerdos.",
    video: "video2.mp4"
},
       14: {
    titulo: "Wonderwall ♡",
    texto: "Es tan tú, sé que te encanta escucharla.",
    spotify: "7dPd3dx4ipBe10xKuhj9eY"
},
        16: {
    titulo: "Un momento especial ♡",
    texto: "Porque me encanta tener recuerdos contigo.",
    video: "video4.mp4"
},
        18: {
            titulo: "Nuestro futuro",
            texto: "Todavía nos quedan muchísimas cosas por vivir y me hace mucha ilusión imaginarlo contigo."
        },
       20: {
    titulo: "Perfect ♡",
    texto: "Hacía tanto que no la escuchaba, cada vez que pienso en ella te imagino a ti.",
    spotify: "3bABLjd9kmYt68u8pbx5jt"
},
       22: {
    titulo: "Una sorpresa especial",
    texto: "Este calendario está llegando a su final, pero todavía queda lo mejor.",
    video: "video5.mp4"
},
        24: {
            titulo: "Feliz Navidad, mi niña ♡",
            texto: "Este es mi último regalo del calendario. Te quiero muchísimo y espero que te haya gustado cada pequeño detalle."
        }
    };

   if (i === 24) {
    contenido.innerHTML = `
       <h2 class="titulo-navidad">Feliz Navidad, mi niña ♡</h2>

       <p class="frase-final">Y para terminar… un pedacito de nosotros ♡</p>

        <div class="final-fotos">
            <img src="fotos/dia24.jpg">
            <img src="fotos/dia24_2.jpg">
            <img src="fotos/dia24_3.jpg">
        </div>

        <h3>Un recuerdo más para nosotros ♡</h3>
<details class="sobre-navidad">
   <summary>💌 Abrir mi carta <span>♡</span></summary>

    <div class="carta">
        <p>Bueno, mi amor, no sé si hoy estaremos juntos, pero lo que sí sé es que te quiero como cualquier otro día, incluso más, ¡que es nuestra segunda Navidad juntos!</p>

        <p>Gracias por todo este tiempo, por todos estos recuerdos y por todo lo que me has enseñado durante estos meses. Ojalá todo siga así, e incluso mejor. Quiero toda una vida a tu lado, nunca lo dudes.</p>

        <p>Gracias por incluirme en todo, con tus amigas, tu familia y en tantos momentos de tu vida. Me siento súper agradecido por todo y, créeme, te mereces todo lo mejor que pueda existir.</p>

        <p>Eres la mejor, y es que hazme caso, eres lo mejor que se puede ser. Eres literalmente perfecta y espero que siempre quieras seguir conmigo, porque yo tengo clarísimo que quiero seguir contigo.</p>

        <p>En unos meses viviendo juntos y en unos añitos Martín y Chloe, un BMW para ti y un Alfa para mí. ¿Trato?</p>

        <p>Te adoro muchísimo, gordita. Nunca lo dudes. ♡</p>
    </div>
</details>
        <video controls width="100%">
            <source src="videos/video3.mp4" type="video/mp4">
        </video>

       
    `;
} else {
    contenido.innerHTML = `
        <h3>${sorpresas[i].titulo}</h3>
        <p>${sorpresas[i].texto}</p>

        ${sorpresas[i].video ? `
    <video controls width="100%">
        <source src="videos/${sorpresas[i].video}" type="video/mp4">
    </video>
` : ""}

       ${sorpresas[i].youtube ? `
    <iframe
        width="100%"
        height="220"
        src="https://www.youtube-nocookie.com/embed/${sorpresas[i].youtube}"
        title="Canción para ti"
        frameborder="0"
        allowfullscreen>
    </iframe>
` : ""}

${sorpresas[i].spotify ? `
    <iframe
        style="border-radius:12px"
        src="https://open.spotify.com/embed/track/${sorpresas[i].spotify}"
        width="100%"
        height="152"
        frameborder="0"
        allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
        loading="lazy">
    </iframe>
` : ""}
`;
}
}        modal.style.display = "flex";
    });

    calendario.appendChild(boton);
}

const botonCerrar = document.getElementById("cerrar");
const ventanaSorpresa = document.getElementById("sorpresa");

botonCerrar.onclick = function() {
    ventanaSorpresa.style.display = "none";
};