'use strict'


const revealButton = document.querySelector('.reveal-button');
const addToureBox = document.querySelector('.add-toure.hidden');
const submitButton = document.getElementById('add-toure-submit');


// prikazi dodaj turu

revealButton.addEventListener('click', function(){
    if(addToureBox.classList.contains('hidden')){
        addToureBox.classList.remove('hidden');
    }else{
        addToureBox.classList.add('hidden');
    }

});


submitButton.addEventListener('click', function(){
    addToureBox.classList.add('hidden');
});


// zatvori pomocu esc
document.addEventListener('keydown', function(e){
    if(e.key === 'Escape'){
        if(!addToureBox.classList.contains('hidden')){
            addToureBox.classList.add('hidden');
        }
    }
});

const inputIme = document.getElementById('ime-ture-input');
const inputUdaljenost = document.getElementById('udaljenost-ture-input');
const inputCijena = document.getElementById('cijena-ture-input');
const gridContainer = document.querySelector('.grid-container');

const counterTura = document.querySelector('.ture-counter');

// dodavanje ture
let info = [];

function dodavanjeTure(){
     if(inputIme.value.trim() === '' || inputUdaljenost.value.trim() === '' || inputCijena.value.trim() === ''){
        alert('Nedostaju Vam informacije!');
        return;
    }

    const informacijeTure = {
    id: generateId(),
    ime: inputIme.value,
    udaljenost: inputUdaljenost.value,
    cijena: inputCijena.value
    }



    const deleteBtn = document.createElement('button');
    deleteBtn.classList.add('delete-button');
    deleteBtn.innerText = 'Izbrišite ovu turu';
    const tekstItem = document.createElement('div');
    tekstItem.classList.add('tekst-item');
    const kartica = document.createElement('div');

    kartica.classList.add('item');
    kartica.dataset.id = informacijeTure.id;

    const slikaDiv = document.createElement('div');

    const uploadButton = document.createElement('button');
    uploadButton.classList.add('upload-button-slika');


    
    
    dodavanjeSlike(slikaDiv, uploadButton);



    slikaDiv.classList.add('item-image');
    slikaDiv.appendChild(uploadButton);
    kartica.appendChild(slikaDiv);
    kartica.appendChild(tekstItem);
    kartica.appendChild(deleteBtn);
    gridContainer.appendChild(kartica);

    uploadButton.innerText = 'Proslijedite svoju sliku';

    
    
    info.push(informacijeTure);

    const i = info.length - 1;
    const privremena = document.createElement('p');
    privremena.innerText = `Ime ture: ${info[i].ime} 
                            Udaljenost: ${info[i].udaljenost} 
                            Cijena: ${info[i].cijena}`;
    tekstItem.appendChild(privremena);

    inputIme.value = '';
    inputUdaljenost.value = '';
    inputCijena.value = '';

    counterTura.innerText = info.length;
}

submitButton.addEventListener('click', function(){

   dodavanjeTure();

});

document.addEventListener('keydown', function(e){
    if(e.key === 'Enter'){
        dodavanjeTure();
        addToureBox.classList.add('hidden');
    }
    
});

function dodavanjeSlike(slikaDiv, uploadButton){
     const fileInput = document.createElement('input');
    fileInput.type = 'file';
    fileInput.accept = 'image/*';
    fileInput.hidden = true;
    slikaDiv.appendChild(fileInput);

    uploadButton.addEventListener('click', function(){
        fileInput.click();
    })

    fileInput.addEventListener('change', function(){
    const file = fileInput.files[0];
    if(!file) return;
    const slikica = document.createElement('img');
    slikica.src = URL.createObjectURL(file);

    slikaDiv.appendChild(slikica);

    uploadButton.classList.add('hidden');
    fileInput.value = "";

    })

};

function generateId(){
    return Date.now().toString(36);
}

gridContainer.addEventListener('click', function(e){
    if(!e.target.classList.contains('delete-button')){
        return;
    }
    const kartica = e.target.closest('.item');
    const id = kartica.dataset.id;

    kartica.remove();

    info = info.filter(obavljenaTura => obavljenaTura.id !== id);
    counterTura.innerText = info.length;
});

const filtersBtn = document.querySelector('.reveal-button1');
const filtersDiv = document.querySelector('.filters');
filtersBtn.addEventListener('click', function(){
    filtersDiv.classList.toggle('hidden');
})

const imeFilter = document.querySelector('.ime-ture-filter');
const udaljenostFilter1 = document.querySelector('.udaljenost-ture-filter1');
const udaljenostFilter2 = document.querySelector('.udaljenost-ture-filter2');
const cijenaTureFilter1 = document.querySelector('.cijena-ture-filter1');
const cijenaTureFilter2 = document.querySelector('.cijena-ture-filter2');
const filterSubmit = document.querySelector('.filter-submit')

filterSubmit.addEventListener('click', function(){
    const unesenoImeFilter = imeFilter.value;
    const unesenoUdaljenostFilter1 = udaljenostFilter1.value;
    const unesenoUdaljenostFilter2 = udaljenostFilter2.value;
    const unesenoCijenaTureFilter1 = cijenaTureFilter1.value;
    const unesenoCijenaTureFilter2 = cijenaTureFilter2.value;

    const filterInfo = {
        ime: {
            unesenoImeFilter,
            active: false,
        },
        cijena: {
            min: unesenoCijenaTureFilter1,
            max: unesenoCijenaTureFilter2,
            active: false,
        },
        udaljenost: {
            min: unesenoUdaljenostFilter1,
            max: unesenoUdaljenostFilter2,
            active: false,
        }
    }

    if(filterInfo.ime.unesenoImeFilter !== ''){
        filterInfo.ime.active = true;
    }
    if(filterInfo.cijena.min !== '' || filterInfo.cijena.max !== ''){
        filterInfo.cijena.active = true;
        if(filterInfo.cijena.min === ''){
            filterInfo.cijena.min = -Infinity;
        }
        if(filterInfo.cijena.max === ''){
            filterInfo.cijena.max = Infinity;
        }
    }
    if(filterInfo.udaljenost.min !== '' || filterInfo.udaljenost.max !== ''){
        filterInfo.udaljenost.active = true;
        if(filterInfo.udaljenost.min === ''){
            filterInfo.udaljenost.min = -Infinity;
        }
        if(filterInfo.udaljenost.max === ''){
            filterInfo.udaljenost.max = Infinity;
        }
    }

    for(let i=0; i<info.length; i++){
        const temp = info[i].id; // privremeno uzima id iz objekta 1, 2, 3...

        const kartica = document.querySelector(`.item[data-id="${temp}"]`); // uzima element iz index.html koji ima klasu .item i atribut data-id= vrijednost temp-a.
        let tacnostCijene = false;      // da li ce kartica proci ili nece kroz filter // ako je true onda se prikaze ako je false hidden je
        let tacnostUdaljenosti = false;
        let tacnostImena = false;

        

        if(!info[i].ime.toLowerCase().includes( // provjerava da li objekat na indexu i iz niza info na kljucu ime sadrzi uneseno filter ime
            filterInfo.ime.unesenoImeFilter.toLowerCase()
        )){
            tacnostImena = false;
        }else{
            tacnostImena = true;
        }

        if(!filterInfo.ime.active){
            tacnostImena = true; // ako filter uopste nije upotrijebljen svako ime je true tj kartice prolaze bez obzira na ime
        }



        const cijenaTure = parseInt(info[i].cijena); // uzima cijenu ture iz objekta na indexu i niza info

        if(cijenaTure >= filterInfo.cijena.min && cijenaTure <= filterInfo.cijena.max){ // ako je cijena veca od min-a a manja od max-a prolazi, u suprotnom ne prolazi
            tacnostCijene = true;
        }else{
            tacnostCijene = false;
        }

        if(!filterInfo.cijena.active){
            tacnostCijene = true; // opet ako nista nije uneseno za cijenu kartice prolaze bez obzira na cijenu
        }


        
        const udaljenostTure = parseInt(info[i].udaljenost); // uzima vrijednost udaljenosti ture i pretvara je u broj indexa [i] key udaljenost

        if(udaljenostTure >= filterInfo.udaljenost.min && udaljenostTure <= filterInfo.udaljenost.max){ // ako spada pod vrijednosti prolazi, u suprotnom ne prolazi
            tacnostUdaljenosti= true;
        }else{
            tacnostUdaljenosti = false;
        }

        if(!filterInfo.udaljenost.active){
            tacnostUdaljenosti = true; // ako se ne koristi prolaze bez obzira na udaljenost
        }

        let passes = tacnostCijene && tacnostImena && tacnostUdaljenosti; // uzima vrijednosti svih tacnosti npr ako ime i cijenu koristimo nema veze sto udaljenost nista ne napisemo ono njega
                                                                            // stavlja true tako da nije bitna udaljenost. Znaci kartica ce se prikazat ako spada pod vrijednosti koje su ovdje unesene
                                                                            // ako je igdje false tj. kartica nema zeljene vrijednosti onda se hidda i tako ide od ID do ID kroz svaki objekat tj karticu

        if(!passes){ 
            kartica.classList.add('hidden');
        }else{
            kartica.classList.remove('hidden');
        }
        





    }


});