const name = document.querySelector('.name-login');
const id = document.querySelector('.id-login');
const bttnLogin = document.querySelector('.login-button');

const driverLogin = [
    
    {id: 1, name: 'ajdin'},
    {id: 2, name: 'tarik'}
    
    ];

function provjeraLogin () {
    
    const enteredId = Number(id.value);
    const enteredName = name.value.trim().toLowerCase();
    
    let login = false;

    for (let i = 0; i < driverLogin.length; i++) {
        if (
            enteredId === driverLogin[i].id &&
            enteredName === driverLogin[i].name
        ) {
            return login = true;
            break;
        }
    }


}
    

bttnLogin.addEventListener('click', function () {

    provjeraLogin();

    if (provjeraLogin() === true) {
        window.location.href = "index.html";
    } else {
        alert("Pogrešan unos");
    }

});

document.addEventListener('keydown', function(e){

    provjeraLogin()

    if(e.key === 'Enter'){
        if(provjeraLogin() === true) {
            window.location.href = "index.html";
        }else{
            alert('Pogrešan unos');
        }
    }
});
