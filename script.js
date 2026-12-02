function corrigirQuiz(){

    let pontos = 0;


    // Pergunta 1 - Múltipla escolha

    let p1 = document.querySelector(

        'input[name="Pergunta1"]:checked'

    );

    if(p1 && p1.value === "HTML") {

        pontos++;
    }



    //Pergunta 2 Texto 

    let p2 = document.getElementById("p2").value;


    if(p2.trim().toLowerCase() === "dominio") {
      
        pontos++;
     
    }

    
    

    

    // Pergunta 3 - Senha 
    let p3 = document.getElementById("p3").value;

    if(p3.length >= 8) {
        pontos++;
    }

    // Pergunta 4 - Data 

    let p4 = document.getElementById("p4").value;

    if(p4 === "1991-01-01") {
        pontos++;
    }

    // Pergunta 5 - Checkbox

    let p5 = document.querySelectorAll(
        'input[name="Pergunta 5"]:checked'
    );

      let respostas = Array.from(p5).map(item  => item.value);


      if (

        respostas.length === 2 && 
        respostas.includes("Javascript") &&
        respostas.includes("JAVA")


      ) {

        pontos++;
      }

      // Pergunta 6 - File 

      let p6 = document.getElementById("p6").files[0];


      if(p6){
        pontos++;
      }



      // Pergunta 7 - Select 

      let p7 = document.getElementById("p7").value


      if (p7 === "type") {
        pontos++;
      }

      // Pergunta 8 - Imagem

      let p8 = document.getElementById("p8").value;


      if (p8.trim().toLowerCase()  === "java") {
        pontos++;
      }

      


      // Mostrar Resultado
      document.getElementById("resultado").innerHTML = " Você conseguiu " + pontos + " pontos de 8!";


    }

