const buttonIndex = document.getElementById('buttonText');

buttonIndex.addEventListener("click", function() {

    localStorage.setItem('buttonIndex', inputText.value);
});