const message = `NYC, às vezes você olha para o próprio corpo
como quem observa um céu nublado
e acredita que não existe estrela alguma ali.
Mas existe.
E brilha — mesmo quando você não vê.\n\nVocê diz que não é lindo,
como se a beleza fosse uma moldura estreita demais
para caber o que você carrega.
Mas o universo, que você tanto ama,
existe justamente para provar
que o melhor das coisas
não está no formato —
está na luz.\n\nE a sua luz…
ah, ela aparece em cada parte sua.`;

function showLetter() {
  document.getElementById("introText").style.opacity = 0;
  document.querySelector(".btn").style.display = "none";

  setTimeout(() => {
    const letterBox = document.getElementById("letterBox");
    const typedText = document.getElementById("typedText");
    letterBox.style.display = "block";
    let i = 0;

    function typeWriter() {
      if (i < message.length) {
        typedText.innerHTML += message.charAt(i);
        i++;
        setTimeout(typeWriter, 30);
      }
    }

    typeWriter();
  }, 600);
}
