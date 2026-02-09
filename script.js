const dropdown = document.querySelector('#dropDown');
const menu1 = document.querySelector('#dropDown_content1');

const dropdown2 = document.querySelector('#dropDown2');
const menu2 = document.querySelector('#dropDown_content2');

//Open drop down of features
dropdown2.addEventListener('click', () => {
  menu2.style.display =
  menu2.style.display === 'block' ? 'none' : 'block';
});

//Open drop down of company
dropdown.addEventListener('click', () => {
  menu1.style.display =
  menu1.style.display === 'block' ? 'none' : 'block';
});






const hamburger = document.querySelector('#hamburger');
const closeM = document.querySelector('#close');
const openMenu = document.querySelector('#navbar');
const over= document.querySelector('#overlay');
//Open Menu
hamburger.addEventListener('click', () => {
  openMenu.style.display =
    openMenu.style.display === 'block' ? 'none' : 'block';

    over.style.display =
    over.style.display === 'block' ? 'none' : 'block';
});

//Close Menu
closeM.addEventListener('click', () => {
  openMenu.style.display =
    openMenu.style.display === 'block' ? 'none' : 'block';

    over.style.display =
    over.style.display === 'block' ? 'none' : 'block';
});