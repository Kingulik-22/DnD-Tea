let page = 0
const present = [100, 80, 60, 40, 20, 0]
const buttonStatusClearer1 = new CustomEvent("clearStat1", { detail: { any: 'data' } });
const buttonStatusClearer2 = new CustomEvent("clearStat2", { detail: { any: 'data' } });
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





class ButtonPage1{
    constructor(txt){
        this.status = 0
        this.border = document.createElement("div")
        this.border.classList.add("content2__punct_border")
        this.button = document.createElement("button")
        this.border.appendChild(this.button)
        this.text = document.createElement("h2")
        this.text.textContent = txt
        this.button.appendChild(this.text)
        
        if (this.status == 0){
            this.button.classList.add("content2__punct")
        }
        else{
            this.button.classList.add("content2__punct__presed")
        }
        this.button.addEventListener("click", () => {
            constructUpdate(1)
            this.button.classList.remove("content2__punct")
            this.button.classList.add("content2__punct__presed")
            this.status = 1
        })
        document.addEventListener("clearStat1", () => {
            this.button.classList.remove("content2__punct__presed")
            this.button.classList.add("content2__punct")
            this.status = 0
        })
    }
}

class ButtonPage2{
    constructor(txt){
        this.status = 0
        this.border = document.createElement("div")
        this.border.classList.add("content2__punct_border")
        this.button = document.createElement("button")
        this.border.appendChild(this.button)
        this.text = document.createElement("h2")
        this.text.textContent = txt
        this.button.appendChild(this.text)
        
        if (this.status == 0){
            this.button.classList.add("content2__punct")
        }
        else{
            this.button.classList.add("content2__punct__presed")
        }
        this.button.addEventListener("click", () => {
            constructUpdate(2)
            this.button.classList.remove("content2__punct")
            this.button.classList.add("content2__punct__presed")
            this.status = 1
        })
        document.addEventListener("clearStat2", () => {
            this.button.classList.remove("content2__punct__presed")
            this.button.classList.add("content2__punct")
            this.status = 0
        })
    }
}

class ButtonPage3{
    constructor(txt){

        this.border = document.createElement("div")

        this.infoPage = document.createElement("div")

        this.controlPage = document.createElement("div")

        this.name = document.createElement("h2")
        this.name.textContent = txt

        this.value = document.createElement("p")
        this.value.textContent = "8"

        this.plusButton = document.createElement("button")
        this.plusButton.textContent = "+"

        this.digrButton = document.createElement("button")
        this.digrButton.textContent = "-"


        this.border.appendChild(this.infoPage)
        this.border.appendChild(this.controlPage)
        this.infoPage.appendChild(this.name)
        this.infoPage.appendChild(this.value)
        this.controlPage.appendChild(this.plusButton)
        this.controlPage.appendChild(this.digrButton)


    
        // this.button.addEventListener("click", () => {
        //     constructUpdate(2)
        //     this.button.classList.remove("content2__punct")
        //     this.button.classList.add("content2__punct__presed")
        //     this.status = 1
        // })
        // document.addEventListener("clearStat2", () => {
        //     this.button.classList.remove("content2__punct__presed")
        //     this.button.classList.add("content2__punct")
        //     this.status = 0
        // })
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

let p1b0 = new ButtonPage1("Артефактор")
page1_content.appendChild(p1b0.border)

let p1b1 = new ButtonPage1("Бард")
page1_content.appendChild(p1b1.border)

let p1b2 = new ButtonPage1("Варвар")
page1_content.appendChild(p1b2.border)

let p1b3 = new ButtonPage1("Воин")
page1_content.appendChild(p1b3.border)

let p1b4 = new ButtonPage1("Волшебник")
page1_content.appendChild(p1b4.border)

let p1b5 = new ButtonPage1("Друид")
page1_content.appendChild(p1b5.border)

let p1b6 = new ButtonPage1("Жрец")
page1_content.appendChild(p1b6.border)

let p1b7 = new ButtonPage1("Колдун")
page1_content.appendChild(p1b7.border)

let p1b8 = new ButtonPage1("Монах")
page1_content.appendChild(p1b8.border)

let p1b9 = new ButtonPage1("Паладин")
page1_content.appendChild(p1b9.border)

let p1b10 = new ButtonPage1("Плут")
page1_content.appendChild(p1b10.border)

let p1b11 = new ButtonPage1("Следопыт")
page1_content.appendChild(p1b11.border)

let p1b12 = new ButtonPage1("Чародей")
page1_content.appendChild(p1b12.border)




// 3я страница

const page2 = document.createElement("div")
page2.classList.add("construct__inputs")
page2.id = "construct__inputs"
const page2_title = document.createElement("div")
page2_title.classList.add("construct__title")
page2.appendChild(page2_title)
const page2_title_p = document.createElement("h2")
page2_title_p.textContent = "Вид"
page2_title.appendChild(page2_title_p)
const page2_content = document.createElement("div")
page2_content.classList.add("content2")
page2.appendChild(page2_content)

let p2b0 = new ButtonPage2("Аасимар")
page2_content.appendChild(p2b0.border)

let p2b1 = new ButtonPage2("Ведьмовская кровь")
page2_content.appendChild(p2b1.border)

let p2b2 = new ButtonPage2("Возрождённый")
page2_content.appendChild(p2b2.border)

let p2b3 = new ButtonPage2("Волколак")
page2_content.appendChild(p2b3.border)

let p2b4 = new ButtonPage2("Гном")
page2_content.appendChild(p2b4.border)

let p2b5 = new ButtonPage2("Голиаф")
page2_content.appendChild(p2b5.border)

let p2b6 = new ButtonPage2("Дампир")
page2_content.appendChild(p2b6.border)

let p2b7 = new ButtonPage2("Дварф")
page2_content.appendChild(p2b7.border)

let p2b8 = new ButtonPage2("Драконорождённый")
page2_content.appendChild(p2b8.border)

let p2b9 = new ButtonPage2("Калаштар")
page2_content.appendChild(p2b9.border)

let p2b10 = new ButtonPage2("Кованый")
page2_content.appendChild(p2b10.border)

let p2b11 = new ButtonPage2("Кхоравар")
page2_content.appendChild(p2b11.border)

let p2b12 = new ButtonPage2("Орк")
page2_content.appendChild(p2b12.border)

let p2b13 = new ButtonPage2("Полурослик")
page2_content.appendChild(p2b13.border)

let p2b14 = new ButtonPage2("Тифлинг")
page2_content.appendChild(p2b14.border)

let p2b15 = new ButtonPage2("Человек")
page2_content.appendChild(p2b15.border)

let p2b16 = new ButtonPage2("Ченжлинг")
page2_content.appendChild(p2b16.border)

let p2b17 = new ButtonPage2("Шифтер")
page2_content.appendChild(p2b17.border)

let p2b18 = new ButtonPage2("Эльф")
page2_content.appendChild(p2b18.border)



// 4я страница

const page3 = document.createElement("div")
page3.classList.add("construct__inputs")
page3.id = "construct__inputs"
const page3_title = document.createElement("div")
page3_title.classList.add("construct__title")
page3.appendChild(page3_title)
const page3_title_p = document.createElement("h2")
page3_title_p.textContent = "Характеристики"
page3_title.appendChild(page3_title_p)
const page3_content = document.createElement("div")
page3_content.classList.add("content3")
page3.appendChild(page3_content)

let p3b0 = new ButtonPage3("Сила")
page3_content.appendChild(p3b0.border)

let p3b1 = new ButtonPage3("Ловкость")
page3_content.appendChild(p3b1.border)

let p3b2 = new ButtonPage3("Телосложение")
page3_content.appendChild(p3b2.border)

let p3b3 = new ButtonPage3("Интелект")
page3_content.appendChild(p3b3.border)

let p3b4 = new ButtonPage3("Мудрость")
page3_content.appendChild(p3b4.border)

let p3b5 = new ButtonPage3("Харизма")
page3_content.appendChild(p3b5.border)





const page_index = [page0, page1, page2, page3, page0, page0]


function constructUpdate(paged){
    let construct__inputs = document.querySelector("#construct__inputs")

    construct__page.removeChild(construct__inputs)
    construct__page.appendChild(page_index[page])

    if (paged == 1){
        document.dispatchEvent(buttonStatusClearer1)
        console.log(paged)
    }
    else if (paged == 2){
        document.dispatchEvent(buttonStatusClearer2)
        console.log(paged)
    }
}



next.addEventListener("click", () => {
    if (page < 5){

        
        ++page

        // constructUpdate()

        construct__page.removeChild(construct__inputs)
        construct__page.appendChild(page_index[page])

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

