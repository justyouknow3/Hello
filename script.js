const modal = document.getElementById("modal");
const title = document.getElementById("modal-title");
const message = document.getElementById("modal-message");
const extraContent = document.getElementById("extra-content");

const music = document.getElementById("bgMusic");

function toggleMusic(){
  if(music.paused) music.play();
  else music.pause();
}

/* MODAL */
function openModal(type){

  modal.style.display = "flex";

  if(type === "sad"){

    title.innerHTML = "💖 Hey, it's okay.";

    message.innerHTML = "Loading a quote... 🌧️";
    extraContent.innerHTML = "";

    fetch("https://api.quotable.io/random")
      .then(res => res.json())
      .then(data => {

        message.innerHTML = `
          <em>"${data.content}"</em>
          <br><br>
          — ${data.author}
          <br><br>
          You are stronger than you think. 💖
        `;

        extraContent.innerHTML = `
          <iframe width="100%" height="300"
          src="https://www.youtube.com/embed/2Vv-BfVoq4g"
          frameborder="0"
          allowfullscreen></iframe>
        `;

      })
      .catch(() => {
        message.innerHTML = "You are not alone. Keep going 💖";
      });

  }

  else if(type === "miss"){

    title.innerHTML = "🌙 Missing Me?";
    message.innerHTML = "Imagine us together, laughing and talking.";
    extraContent.innerHTML = "";
  }

  else if(type === "motivation"){

    title.innerHTML = "🔥 You Got This.";
    message.innerHTML = "Every step forward matters. Keep going.";
    extraContent.innerHTML = "";
  }

  else if(type === "sleep"){

    title.innerHTML = "🌌 Can't Sleep?";
    message.innerHTML = "Relax… breathe… everything will be okay.";
    extraContent.innerHTML = "";
  }
}

function closeModal(){
  modal.style.display = "none";
}

window.onclick = function(e){
  if(e.target === modal){
    closeModal();
  }
}

/* SECRET */
function checkPass(){
  const pass = document.getElementById("secretPass").value;

  if(pass === "forever"){
    alert("❤️ I love you endlessly.");
  }else{
    alert("Wrong password.");
  }
}