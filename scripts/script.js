
const products = {
  crazy: {
    name: 'Crazy',
    price: 31000,
    img: 'img/crazy.png',
    count: 0,
    get totalSum() {
      return this.price * this.count
    }
  },

  light: {
    name: 'Light',
    price: 26000,
    img: 'img/light.png',
    count: 0,
    get totalSum() {
      return this.price * this.count
    }
  },

  cheeseburger: {
    name: 'CheeseBurger',
    price: 29000,
    img: 'img/cheeseburger.png',
    count: 0,
    get totalSum() {
      return this.price * this.count
    }
  },

  dburger: {
    name: 'dBurger',
    price: 24000,
    img: 'img/dburger.png',
    count: 0,
    get totalSum() {
      return this.price * this.count
    }
  },
}


// Все кнопки в карточках товара
let cardBtns = document.querySelectorAll('.card__item_btn'),
  // Корзина
  menu = document.querySelector('.basket__inner'),
  // Содержимое корзины
  list = document.querySelector('.basket__list'),
  // кнопка закрыть
  close = document.querySelector('.close'),
  // Кнопка корзины
  basketBtn = document.querySelector('.basket'),
  // Общая сумма в корзине
  totalMenuSumm = document.querySelector('.basket__down_price'),
  // Общее кол-во в корзине товаров
  allCount = document.querySelector('.basket__span')


cardBtns.forEach(btn => {
  btn.addEventListener('click', () => plusOrMinus(btn))
})


function plusOrMinus(btn) {

  let product = btn.closest('.card').getAttribute('id')

  products[product].count++

  basket()
}


function basket() {

  let productsArr = []

  let totalCount = 0

  for (const key in products) {

    let pk = products[key]

    let productCard = document.querySelector(`#${pk.name.toLowerCase()}`)

    let cardCount = productCard.querySelector('.card__span')

    if (pk.count) {
      cardCount.classList.add('active')

      productsArr.push(pk)

      totalCount += pk.count

      allCount.classList.add('active')

      cardCount.innerHTML = pk.count
    }

    allCount.innerHTML = totalCount
  }

  list.innerHTML = productsArr.map((item) => menuItem(item)).join('')
  totalMenuSumm.innerHTML = totalItemSumm()
}



function menuItem({ img: pictures, totalSum, count, name }) {


  return `
  <div class="basket__list_item" id="${name.toLowerCase()}__card">
    <div class="basket__list_left">
    <img src="${pictures}" alt="crazy">
    <div class="basket__list_desc">
    <h4 class="basket__list_desc-title">${name}</h4>
     <p class="basket__list_desc-text">${totalSum} сум</p>
     </div>
    </div>
    <div class="basket__btns">
     <button class="basket__btn minus" data-symbol="-">-</button>
    <output class="basket__count">${count}</output>
    <button class="basket__btn plus" data-symbol="+">+</button>
     </div>
     </div>
  `
}



// function totalItemSumm() {
//   let allSumm = 0
//   for (const key in products) {
//     allSumm += products[key].totalSum
//   }
//   return allSumm
// }

const totalItemSumm = () => Object.values(products).reduce((acc, item) => acc + item.totalSum, 0)
basketBtn.addEventListener('click', () => menu.classList.toggle('active'))
close.addEventListener('click', () => menu.classList.remove('active'))



window.addEventListener('click', (e) => {

  let symbol = e.target.dataset.symbol

  let parent = e.target.closest('.basket__list_item')

  let id = parent?.getAttribute('id').split('__')[0]

  if (id) {

    if (symbol == '+') {
      products[id].count++
    } else if (symbol == '-' && products[id].count > 0) {
      products[id].count--
    }
    basket()
  }



})



