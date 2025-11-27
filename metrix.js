const para = document.querySelector("p")
const characters = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz";
const text = para.innerText

para.addEventListener('mouseenter', () => {
      
    const intervalID = setInterval(() => {

        const str = text.split("").map((char , index) => {
            return characters.split("")[Math.floor(Math.random()*53)]
        }).join("")

        para.innerText = str;
    },50)

    setTimeout(() => {
        clearInterval(intervalID)
        para.innerText = text
    },500)


    
})