const mostrarData = document.getElementById('data');
const dataLocalStorage = window.localStorage.getItem('buttonIndex');

mostrarData.innerHTML = dataLocalStorage + " ";
