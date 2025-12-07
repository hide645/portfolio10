'use strict';
{
  const tabItemes = document.querySelectorAll('.tab li a');
  const contents = document.querySelectorAll('.content');

  tabItemes.forEach(clickItem => {
    clickItem.addEventListener('click', e => {
      e.preventDefault();

      tabItemes.forEach(item => {
        item.classList.remove('active');
      });
      clickItem.classList.add('active');

      //contentの設定
      contents.forEach(content => {
        content.classList.remove('active');
      });
      document.getElementById(clickItem.dataset.id).classList.add('active');
    });
  })
}

