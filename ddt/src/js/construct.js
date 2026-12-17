let page = 0
const present = [0, 20, 40, 60, 80, 100]
const buttonStatusClearer = new CustomEvent("clearStat", { detail: { any: 'data' } });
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





class ButtonPage{
    constructor(txt){
        this.button = document.createElement("button")
        this.button.classList.add("content2__punct")
        this.text = document.createElement("h2")
        this.text.textContent = txt
        this.button.appendChild(this.text)
        this.button.addEventListener("click", () => {
            constructUpdate()
            this.button.classList.remove("content2__punct")
            this.button.classList.add("content2__punct__presed")
        })
        document.addEventListener("clearStat", () => {
            this.button.classList.remove("content2__punct__presed")
            this.button.classList.add("content2__punct")
        })
    }
}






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

let p1b0 = new ButtonPage("Артефактор")
page1_content.appendChild(p1b0.button)

let p1b1 = new ButtonPage("Бард")
page1_content.appendChild(p1b1.button)

let p1b2 = new ButtonPage("Варвар")
page1_content.appendChild(p1b2.button)

let p1b3 = new ButtonPage("Воин")
page1_content.appendChild(p1b3.button)

let p1b4 = new ButtonPage("Артефактор")
page1_content.appendChild(p1b4.button)

let p1b5 = new ButtonPage("Друид")
page1_content.appendChild(p1b5.button)

let p1b6 = new ButtonPage("Жрец")
page1_content.appendChild(p1b6.button)

let p1b7 = new ButtonPage("Колдун")
page1_content.appendChild(p1b7.button)

let p1b8 = new ButtonPage("Монах")
page1_content.appendChild(p1b8.button)

let p1b9 = new ButtonPage("Паладин")
page1_content.appendChild(p1b9.button)

let p1b10 = new ButtonPage("Плут")
page1_content.appendChild(p1b10.button)

let p1b11 = new ButtonPage("Следопыт")
page1_content.appendChild(p1b11.button)

let p1b12 = new ButtonPage("Чародей")
page1_content.appendChild(p1b12.button)




// 3я страница

const page2 = document.createElement("div")
page2.classList.add("construct__inputs")
page2.id = "construct__inputs"
const page2_title = document.createElement("div")
page2_title.classList.add("construct__title")
page2.appendChild(page2_title)
const page2_title_p = document.createElement("h2")
page2_title_p.textContent = "Виды"
page2_title.appendChild(page2_title_p)
const page2_content = document.createElement("div")
page2_content.classList.add("content2")
page2.appendChild(page2_content)

let p2b0 = new ButtonPage("Аасимар")
page2_content.appendChild(p2b0.button)

let p2b1 = new ButtonPage("Ведьмовская кровь")
page2_content.appendChild(p2b1.button)

let p2b2 = new ButtonPage("Возрождённый")
page2_content.appendChild(p2b2.button)

let p2b3 = new ButtonPage("Волколак")
page2_content.appendChild(p2b3.button)

let p2b4 = new ButtonPage("Гном")
page2_content.appendChild(p2b4.button)

let p2b5 = new ButtonPage("Голиаф")
page2_content.appendChild(p2b5.button)

let p2b6 = new ButtonPage("Дампир")
page2_content.appendChild(p2b6.button)

let p2b7 = new ButtonPage("Дварф")
page2_content.appendChild(p2b7.button)

let p2b8 = new ButtonPage("Драконорождённый")
page2_content.appendChild(p2b8.button)

let p2b9 = new ButtonPage("Калаштар")
page2_content.appendChild(p2b9.button)

let p2b10 = new ButtonPage("Кованый")
page2_content.appendChild(p2b10.button)

let p2b11 = new ButtonPage("Кхоравар")
page2_content.appendChild(p2b11.button)

let p2b12 = new ButtonPage("Орк")
page2_content.appendChild(p2b12.button)

let p2b13 = new ButtonPage("Полурослик")
page2_content.appendChild(p2b13.button)

let p2b14 = new ButtonPage("Тифлинг")
page2_content.appendChild(p2b14.button)

let p2b15 = new ButtonPage("Человек")
page2_content.appendChild(p2b15.button)

let p2b16 = new ButtonPage("Ченжлинг")
page2_content.appendChild(p2b16.button)

let p2b17 = new ButtonPage("Шифтер")
page2_content.appendChild(p2b17.button)

let p2b18 = new ButtonPage("Эльф")
page2_content.appendChild(p2b18.button)






const page_index = [page0, page1, page2, page0, page0, page0]


function constructUpdate(){
    let construct__inputs = document.querySelector("#construct__inputs")

    construct__page.removeChild(construct__inputs)
    construct__page.appendChild(page_index[page])

    document.dispatchEvent(buttonStatusClearer)
}



next.addEventListener("click", () => {
    if (page < 5){

        
        ++page

        constructUpdate()

        bar.style.width = present[page]+'%'
        console.log(page)
    }
});

prev.addEventListener("click", () => {
    if (page > 0){

        
        --page

        construct__page.removeChild(construct__inputs)
        construct__page.appendChild(page_index[page])

        bar.style.width = present[page]+'%'
        console.log(page)
    }
})

