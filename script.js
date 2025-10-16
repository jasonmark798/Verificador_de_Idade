

function cal() {
    var resultado = window.document.getElementById("res")
    var data = new Date()
    var ano = data.getFullYear()
    var nascimento = Number(window.document.getElementById("nasc").value)
    var sex = window.document.getElementsByName("radsex")
    var calculo = (ano - nascimento)
    var genero = ""
    var img = document.createElement('img')
    img.setAttribute('src', 'foto')


    if (nascimento > ano || nascimento < 0) {
        resultado.innerHTML = "[ERRO]"
    } else if (sex[0].checked) {
        genero = "Homem"
        
    
        if (calculo < 12) {
            img.setAttribute('src', 'img/criança.jpg')
        } else if (calculo < 24) {
            img.setAttribute('src', 'img/AdolescenteH.jpg')
        } else if (calculo < 55) {
            img.setAttribute('src', 'img/homem.jpg')
        } else {
            img.setAttribute('src', 'img/IDOSO.jpg')
        } 
       
    } else {
        genero = "Mulher"
        
        if (calculo < 12) {
            img.setAttribute('src', 'img/criançaF.jpg')
        } else if (calculo < 24) {
            img.setAttribute('src', 'img/AdolescenteM.jpg')
        } else if (calculo < 55) {
            img.setAttribute('src', 'img/mulher.jpg')
        } else {
            img.setAttribute('src', 'img/IDOSA.jpg')
        } 
       
    }
      resultado.style.textAlign = "center"
      resultado.innerHTML = "Detectado " + genero +  " com idade de: " + calculo
      resultado.appendChild(img)

    




}