function openModal() {
  document.getElementById("modalOverlay").classList.add("active");
}

function closeModal() {
  document.getElementById("modalOverlay").classList.remove("active");
  // document.getElementById("supprimer").classList.remove("active");
  resetForm();
}

function resetForm() {
  // console.log(document.getElementById("photoInput").files[0]);
  document.getElementById("personalInfoForm").reset();
  //   document.getElementById("photoPreview").innerHTML = "";
}

document.getElementById("open-modal").addEventListener("click", () => {
  openModal();
});

document.getElementById("close-modal").addEventListener("click", () => {
  closeModal();
});

document.getElementById("reset-form").addEventListener("click", () => {
  resetForm();
});

function dataFromServerConvertToObject() {
  return JSON.parse(localStorage.getItem("dataToutePersons"));
}

// let dataToutePersons = () => JSON.parse(localStorage.getItem("dataToutePersons"));
// console.log(dataToutePersons[0]);

const cardFather = document.getElementById("cardFather");

// let dataPersons;
if (localStorage.getItem("dataToutePersons")) {
  const dataToutePersons = JSON.parse(localStorage.getItem("dataToutePersons"));
  for (let i = 0; i < dataToutePersons.length; i++) {
    createCardPerson(dataToutePersons[i], dataToutePersons[i].id);
  }
}

document
  .getElementById("personalInfoForm")
  .addEventListener("submit", function (e) {
    e.stopPropagation();
    e.preventDefault();

    const file = document.getElementById("photoInput").files[0];

    // if (file) {
    const reader = new FileReader();

    reader.onload = function (event) {
      // photo =  localStorage.getItem("dataToutePersons");
      const dataPerson = {
        id: Date.now(),
        nom: document.getElementById("nom").value,
        prenom: document.getElementById("prenom").value,
        dateNaissance: document.getElementById("dateNaissance").value,
        adresse: document.getElementById("adresse").value,
        ville: document.getElementById("ville").value,
        photo: event.target.result, // ✅ Base64 image data
        // photo: photo;
      };
      // add new person
      let dataPersons;
      if (localStorage.getItem("dataToutePersons")) {
        dataPersons = JSON.parse(localStorage.getItem("dataToutePersons"));
      } else {
        dataPersons = [];
      }
      // const dataToutePersons = JSON.parse(localStorage.getItem("dataToutePersons")
      // const dataPersons = ;
      dataPersons.push(dataPerson);

      // save in localStorage
      localStorage.setItem("dataToutePersons", JSON.stringify(dataPersons));

      // create card in DOM
      createCardPerson(dataPerson, dataPerson.id);

      // close modal AFTER saving
      closeModal();
    };

    // ✅ this line actually triggers reading the image
    reader.readAsDataURL(file);
  });

function createCardPerson(dataPerson, id) {
  const imagePath = "mee.png";
  // createCard(dataPerson, id);
  const section = document.createElement("section");
  section.setAttribute("data-id", `${id}`);
  section.innerHTML = `
    <h1>IDENTIFICATION CARD</h1>
    <div class="container">
      <img src="${dataPerson.photo}" alt="">
      <div>
        <p>ID HH11111</p>
        <p>${dataPerson.prenom} ${dataPerson.nom}</p>
        <p>VILLE: ${dataPerson.ville}</p>
        <p>DATE DE NAISSANCE: ${dataPerson.dateNaissance}</p>
      </div>
    </div>
    <p>ADRESSE: ${dataPerson.adresse}</p>
  `;
  section.addEventListener("click", function () {
    openModal();
    moddifierPerson(searchPerson(this));
    supprimerPerson(this);
    moddifierPersonSubmit(searchPerson(this));
  });
  cardFather.appendChild(section);
  // const data = JSON.parse(localStorage.getItem("dataToutePersons"));
}

function moddifierPerson(indixPersonInLocaleStorage) {
  const person = dataFromServerConvertToObject();

  // document.getElementById("nom").value = dataToutePersons[indixPersonInLocaleStorage].nom;
  document.getElementById("nom").value = person[indixPersonInLocaleStorage].nom;
  document.getElementById("prenom").value =
    person[indixPersonInLocaleStorage].prenom;
  document.getElementById("dateNaissance").value =
    person[indixPersonInLocaleStorage].dateNaissance;
  document.getElementById("adresse").value =
    person[indixPersonInLocaleStorage].adresse;
  document.getElementById("ville").value =
    person[indixPersonInLocaleStorage].ville;
  // document.getElementById("photoInput").value = person[indixPersonInLocaleStorage].photo;
}

function moddifierPersonSubmit(indixPersonInLocaleStorage) {
  document.getElementById("moddifier").addEventListener("click", function (e) {
    e.stopPropagation();
    e.preventDefault();
    const person = dataFromServerConvertToObject();

    // const file = document.getElementById("photoInput").files[0];

    // if (file) {
    // const reader = new FileReader();

    // reader.onload = function (event) {
    person[indixPersonInLocaleStorage].nom = document.getElementById("nom").value;
    person[indixPersonInLocaleStorage].prenom = document.getElementById("prenom").value;
    person[indixPersonInLocaleStorage].dateNaissance = document.getElementById("dateNaissance").value;
    person[indixPersonInLocaleStorage].adresse = document.getElementById("adresse").value;
    person[indixPersonInLocaleStorage].ville = document.getElementById("ville").value;
    // person[indixPersonInLocaleStorage].photo = event.target.result;
    // closeModal();
    // };
    for (let i = 0; i < cardFather.childElementCount; i++) {
      if (Number(cardFather.children[i].getAttribute("data-id")) == person[indixPersonInLocaleStorage].id) {
        cardFather.children[i].innerHTML = `
          <h1>IDENTIFICATION CARD</h1>
          <div class="container">
            <img src="${person[indixPersonInLocaleStorage].photo}" alt="">
            <div>
              <p>ID HH11111</p>
              <p>${person[indixPersonInLocaleStorage].prenom} ${person[indixPersonInLocaleStorage].nom}</p>
              <p>VILLE: ${person[indixPersonInLocaleStorage].ville}</p>
              <p>DATE DE NAISSANCE: ${person[indixPersonInLocaleStorage].dateNaissance}</p>
            </div>
          </div>
          <p>ADRESSE: ${person[indixPersonInLocaleStorage].adresse}</p>
        `;
        break;
      }
    }
    localStorage.setItem("dataToutePersons", JSON.stringify(person));

    closeModal();
  });
}

function supprimerPerson(cardPerson) {
  document.getElementById("supprimer").addEventListener("click", function (e) {
    // e.stopPropagation();
    const data = JSON.parse(localStorage.getItem("dataToutePersons"));
    for (let i = 0; i < data.length; i++) {
      if (data[i].id === Number(cardPerson.getAttribute("data-id"))) {
        data.splice(i, 1);
        break;
      }
    }
    localStorage.setItem("dataToutePersons", JSON.stringify(data));
    cardPerson.remove();
    closeModal();
  });
}

function searchPerson(cardPerson) {
  const data = dataFromServerConvertToObject();
  for (let i = 0; i < data.length; i++) {
    if (data[i].id === Number(cardPerson.getAttribute("data-id"))) {
      // return data[i];
      return i;
    }
  }
  return -1;
}

// localStorage.clear();

// for (let i = 0; i < cardFather.children.length; i++) {

// }

// document.getElementsByTagName("button").addEventListener("click", function () {
//   console.log(0);
// });

// for (let i = 0; i < cardFather.childElementCount; i++) {
//   console.log("father count " + i);
//   cardFather.children[i].addEventListener("click", function () {
//     console.log(i);
//   });
// }

// document.getElementById("cardFather").addEventListener("click")

// function closeModalOnOverlay(event) {
//   if (event.target === event.currentTarget) {
//     closeModal();
//   }
// }

// function previewPhoto(event) {
//   const file = event.target.files[0];
//   const preview = document.getElementById("photoPreview");

//   if (file) {
//     const reader = new FileReader();
//     reader.onload = function (e) {
//       preview.innerHTML = `<img src="${e.target.result}" alt="Aperçu de la photo">`;
//     };
//     reader.readAsDataURL(file);
//   }
// }

// function handleSubmit(event) {
//   event.preventDefault();

//   const formData = new FormData(event.target);
//   const data = {};
//   formData.forEach((value, key) => {
//     data[key] = value;
//   });

//   console.log("Données du formulaire:", data);
//   alert("✅ Informations enregistrées avec succès!");
//   closeModal();
//   resetForm();
// }


// function openModal() {
//   document.getElementById("modalOverlay").classList.add("active");
// }

// function closeModal() {
//   document.getElementById("modalOverlay").classList.remove("active");
//   resetForm();
// }

// function resetForm() {
//   document.getElementById("personalInfoForm").reset();
// }

// document.getElementById("open-modal").addEventListener("click", () => {
//   openModal();
// });

// document.getElementById("close-modal").addEventListener("click", () => {
//   closeModal();
// });

// function dataFromServerConvertToObject() {
//   return JSON.parse(localStorage.getItem("dataToutePersons")) || [];
// }

// const cardFather = document.getElementById("cardFather");

// if (localStorage.getItem("dataToutePersons")) {
//   const dataToutePersons = JSON.parse(localStorage.getItem("dataToutePersons"));
//   for (let i = 0; i < dataToutePersons.length; i++) {
//     createCardPerson(dataToutePersons[i], dataToutePersons[i].id);
//   }
// }

// document
//   .getElementById("personalInfoForm")
//   .addEventListener("submit", function (e) {
//     e.stopPropagation();
//     e.preventDefault();

//     const file = document.getElementById("photoInput").files[0];

//     const reader = new FileReader();

//     reader.onload = function (event) {
//       const dataPerson = {
//         id: Date.now(),
//         nom: document.getElementById("nom").value,
//         prenom: document.getElementById("prenom").value,
//         dateNaissance: document.getElementById("dateNaissance").value,
//         adresse: document.getElementById("adresse").value,
//         ville: document.getElementById("ville").value,
//         photo: event.target.result,
//       };
      
//       let dataPersons = dataFromServerConvertToObject();
//       dataPersons.push(dataPerson);

//       localStorage.setItem("dataToutePersons", JSON.stringify(dataPersons));

//       createCardPerson(dataPerson, dataPerson.id);

//       closeModal();
//     };

//     reader.readAsDataURL(file);
//   });

// function createCardPerson(dataPerson, id) {
//   const section = document.createElement("section");
//   section.setAttribute("data-id", `${id}`);
//   section.innerHTML = `
//     <h1>IDENTIFICATION CARD</h1>
//     <div class="container">
//       <img src="${dataPerson.photo}" alt="">
//       <div>
//         <p>ID HH11111</p>
//         <p>${dataPerson.prenom} ${dataPerson.nom}</p>
//         <p>VILLE: ${dataPerson.ville}</p>
//         <p>DATE DE NAISSANCE: ${dataPerson.dateNaissance}</p>
//       </div>
//     </div>
//     <p>ADRESSE: ${dataPerson.adresse}</p>
//   `;
  
//   section.addEventListener("click", function () {
//     handleCardClick(this);
//   });
  
//   cardFather.appendChild(section);
// }

// // NEW: Single function to handle card clicks
// function handleCardClick(cardElement) {
//   openModal();
  
//   // Remove any existing event listeners first
//   const oldModifierBtn = document.getElementById("moddifier");
//   const oldSupprimerBtn = document.getElementById("supprimer");
  
//   const newModifierBtn = oldModifierBtn.cloneNode(true);
//   const newSupprimerBtn = oldSupprimerBtn.cloneNode(true);
  
//   oldModifierBtn.parentNode.replaceChild(newModifierBtn, oldModifierBtn);
//   oldSupprimerBtn.parentNode.replaceChild(newSupprimerBtn, oldSupprimerBtn);
  
//   // Set up modifier
//   const personIndex = searchPerson(cardElement);
//   moddifierPerson(personIndex);
  
//   newModifierBtn.addEventListener("click", function(e) {
//     e.preventDefault();
//     moddifierPersonSubmit(personIndex, cardElement);
//   });
  
//   // Set up delete
//   newSupprimerBtn.addEventListener("click", function(e) {
//     e.preventDefault();
//     supprimerPerson(cardElement);
//   });
// }

// function moddifierPerson(indixPersonInLocaleStorage) {
//   const person = dataFromServerConvertToObject();
  
//   if (person[indixPersonInLocaleStorage]) {
//     document.getElementById("nom").value = person[indixPersonInLocaleStorage].nom;
//     document.getElementById("prenom").value = person[indixPersonInLocaleStorage].prenom;
//     document.getElementById("dateNaissance").value = person[indixPersonInLocaleStorage].dateNaissance;
//     document.getElementById("adresse").value = person[indixPersonInLocaleStorage].adresse;
//     document.getElementById("ville").value = person[indixPersonInLocaleStorage].ville;
//   }
// }

// function moddifierPersonSubmit(indixPersonInLocaleStorage, cardElement) {
//   const person = dataFromServerConvertToObject();
  
//   if (person[indixPersonInLocaleStorage]) {
//     person[indixPersonInLocaleStorage].nom = document.getElementById("nom").value;
//     person[indixPersonInLocaleStorage].prenom = document.getElementById("prenom").value;
//     person[indixPersonInLocaleStorage].dateNaissance = document.getElementById("dateNaissance").value;
//     person[indixPersonInLocaleStorage].adresse = document.getElementById("adresse").value;
//     person[indixPersonInLocaleStorage].ville = document.getElementById("ville").value;
    
//     localStorage.setItem("dataToutePersons", JSON.stringify(person));
    
//     // Update the card display
//     cardElement.innerHTML = `
//       <h1>IDENTIFICATION CARD</h1>
//       <div class="container">
//         <img src="${person[indixPersonInLocaleStorage].photo}" alt="">
//         <div>
//           <p>ID HH11111</p>
//           <p>${person[indixPersonInLocaleStorage].prenom} ${person[indixPersonInLocaleStorage].nom}</p>
//           <p>VILLE: ${person[indixPersonInLocaleStorage].ville}</p>
//           <p>DATE DE NAISSANCE: ${person[indixPersonInLocaleStorage].dateNaissance}</p>
//         </div>
//       </div>
//       <p>ADRESSE: ${person[indixPersonInLocaleStorage].adresse}</p>
//     `;
    
//     closeModal();
//   }
// }

// function supprimerPerson(cardPerson) {
//   const data = dataFromServerConvertToObject();
//   const cardId = Number(cardPerson.getAttribute("data-id"));
  
//   for (let i = 0; i < data.length; i++) {
//     if (data[i].id === cardId) {
//       data.splice(i, 1);
//       break;
//     }
//   }
  
//   localStorage.setItem("dataToutePersons", JSON.stringify(data));
//   cardPerson.remove();
//   closeModal();
// }

// function searchPerson(cardPerson) {
//   const data = dataFromServerConvertToObject();
//   const cardId = Number(cardPerson.getAttribute("data-id"));
  
//   for (let i = 0; i < data.length; i++) {
//     if (data[i].id === cardId) {
//       return i;
//     }
//   }
//   return -1;
// }