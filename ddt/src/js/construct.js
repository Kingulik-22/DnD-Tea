let page = 0
const present = [0, 20, 40, 60, 80, 100]
const construct__page = document.querySelector("#construct__page")

const bar = document.querySelector("#scrol")
const next = document.querySelector("#next")
const prev = document.querySelector("#prev")

console.log(bar)



// 1я страница

const page0 = document.createElement("div")
page0.classList.add("construct__inputs")
page0.id = "construct__inputs"
const page0_title = document.createElement("div")
page0_title.classList.add("construct__title")
page0.appendChild(page0_title)
const page0_title_p = document.createElement("h2")
page0_title_p.textContent = "Имя и уровень"
page0_title.appendChild(page0_title_p)
const page0_content = document.createElement("div")
page0_content.classList.add("content")
page0.appendChild(page0_content)

const page0_input1 = document.createElement("input")
page0_input1.type = "text"
page0_input1.classList.add("content__input")
page0_content.appendChild(page0_input1)
const page0_text1 = document.createElement("p")
page0_text1.textContent = "Имя"
page0_content.appendChild(page0_text1)

const page0_input2 = document.createElement("input")
page0_input2.type = "text"
page0_input2.classList.add("content__input")
page0_content.appendChild(page0_input2)
const page0_text2 = document.createElement("p")
page0_text2.textContent = "Уровень"
page0_content.appendChild(page0_text2)


// 2я страница

const page1 = document.createElement("div")
page1.classList.add("construct__inputs")
page1.id = "construct__inputs"
const page1_title = document.createElement("div")
page1_title.classList.add("construct__title")
page1.appendChild(page1_title)
const page1_title_p = document.createElement("h2")
page1_title_p.textContent = "Класс"
page1_title.appendChild(page1_title_p)
const page1_content = document.createElement("div")
page1_content.classList.add("content2")
page1.appendChild(page1_content)

const page1_button1 = document.createElement("button")
page1_button1.classList.add("content2__punct")
page1_content.appendChild(page1_button1)
const page1_text1 = document.createElement("h2")
page1_text1.textContent = "Артефактор"
page1_button1.appendChild(page1_text1)

const page1_button2 = document.createElement("button")
page1_button2.classList.add("content2__punct")
page1_content.appendChild(page1_button2)
const page1_text2 = document.createElement("h2")
page1_text2.textContent = "Бард"
page1_button2.appendChild(page1_text2)

const page1_button3 = document.createElement("button")
page1_button3.classList.add("content2__punct")
page1_content.appendChild(page1_button3)
const page1_text3 = document.createElement("h2")
page1_text3.textContent = "Варвар"
page1_button3.appendChild(page1_text3)

const page1_button4 = document.createElement("button")
page1_button4.classList.add("content2__punct")
page1_content.appendChild(page1_button4)
const page1_text4 = document.createElement("h2")
page1_text4.textContent = "Воин"
page1_button4.appendChild(page1_text4)

const page1_button5 = document.createElement("button")
page1_button5.classList.add("content2__punct")
page1_content.appendChild(page1_button5)
const page1_text5 = document.createElement("h2")
page1_text5.textContent = "Волшебник"
page1_button5.appendChild(page1_text5)

const page1_button6 = document.createElement("button")
page1_button6.classList.add("content2__punct")
page1_content.appendChild(page1_button6)
const page1_text6 = document.createElement("h2")
page1_text6.textContent = "Друид"
page1_button6.appendChild(page1_text6)

const page1_button7 = document.createElement("button")
page1_button7.classList.add("content2__punct")
page1_content.appendChild(page1_button7)
const page1_text7 = document.createElement("h2")
page1_text7.textContent = "Жрец"
page1_button7.appendChild(page1_text7)

const page1_button8 = document.createElement("button")
page1_button8.classList.add("content2__punct")
page1_content.appendChild(page1_button8)
const page1_text8 = document.createElement("h2")
page1_text8.textContent = "Колдун"
page1_button8.appendChild(page1_text8)

const page1_button9 = document.createElement("button")
page1_button9.classList.add("content2__punct")
page1_content.appendChild(page1_button9)
const page1_text9 = document.createElement("h2")
page1_text9.textContent = "Монах"
page1_button9.appendChild(page1_text9)

const page1_button10 = document.createElement("button")
page1_button10.classList.add("content2__punct")
page1_content.appendChild(page1_button10)
const page1_text10 = document.createElement("h2")
page1_text10.textContent = "Паладин"
page1_button10.appendChild(page1_text10)

const page1_button11 = document.createElement("button")
page1_button11.classList.add("content2__punct")
page1_content.appendChild(page1_button11)
const page1_text11 = document.createElement("h2")
page1_text11.textContent = "Плут"
page1_button11.appendChild(page1_text11)

const page1_button12 = document.createElement("button")
page1_button12.classList.add("content2__punct")
page1_content.appendChild(page1_button12)
const page1_text12 = document.createElement("h2")
page1_text12.textContent = "Следопыт"
page1_button12.appendChild(page1_text12)

const page1_button13 = document.createElement("button")
page1_button13.classList.add("content2__punct")
page1_content.appendChild(page1_button13)
const page1_text13 = document.createElement("h2")
page1_text13.textContent = "Чародей"
page1_button13.appendChild(page1_text13)









next.addEventListener("click", () => {
    let construct__inputs = document.querySelector("#construct__inputs")
    if (page < 5){
        if (page == 0){
            construct__page.removeChild(construct__inputs)
            construct__page.appendChild(page1)
        }

        ++page
        bar.style.width = present[page]+'%'
        console.log(page)
    }
});

prev.addEventListener("click", () => {
    if (page > 0){
        if (page == 1){
            construct__page.removeChild(construct__inputs)
            construct__page.appendChild(page0)
        }

        --page
        bar.style.width = present[page]+'%'
        console.log(page)
    }
})

