
// ================= Theme Toggle =================
function initThemeToggle() {
  var savedTheme = localStorage.getItem("theme");

  if (savedTheme !== "dark-theme" && savedTheme !== "light-theme") {
    savedTheme = "light-theme";
    localStorage.setItem("theme", savedTheme);
  }

  document.body.className = savedTheme;

  var btn = document.getElementById("themeToggleBtn");

  if (!btn) return;

  if (savedTheme === "dark-theme") {
    btn.innerHTML = "Switch to Light Theme";
  } else {
    btn.innerHTML = "Switch to Dark Theme";
  }

  btn.onclick = function () {
    if (document.body.className === "light-theme") {
      document.body.className = "dark-theme";
      btn.innerHTML = "Switch to Light Theme";
      localStorage.setItem("theme", "dark-theme");
    } else {
      document.body.className = "light-theme";
      btn.innerHTML = "Switch to Dark Theme";
      localStorage.setItem("theme", "light-theme");
    }
  };
}

window.onload = function () {
  initThemeToggle();
};



// ================= Back to Top Button =================
var backToTopBtn = document.getElementById("backToTopBtn");

if (backToTopBtn) {

  //update button visibility on scroll
  window.onscroll = function () {
    if (window.scrollY > 200) {
      backToTopBtn.classList.add("show");
    } else {
      backToTopBtn.classList.remove("show");
    }
  };

  //scroll to top on button click
  backToTopBtn.onclick = function () {
    window.scrollTo({
      top: 0,
    });
  };

}




// ================= Footer Real-Time Clock =================
function updateFooterClock() {
  var clock = document.getElementById("footerClock");
if (!clock) return;
  var now = new Date();

  var timeString = now.toLocaleTimeString([], {
    hour:   "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hour12: false
  });

  clock.innerHTML = "Real Time Clock " + timeString;
}

updateFooterClock();
setInterval(updateFooterClock, 1000);



// ================= Sort services on Services page =================
var sortSelect = document.getElementById("sortServices");
var servicesContainerList = document.getElementsByClassName("services");

if (sortSelect && servicesContainerList.length > 0) {

    var servicesContainer = servicesContainerList[0];
    var cardsNodeList = servicesContainer.getElementsByClassName("card__continer");

    var cards = [];
    for (var i = 0; i < cardsNodeList.length; i++) {
        cards.push(cardsNodeList[i]);
    }

    cards.sort(function () { return Math.random() - 0.5; });

    for (var j = 0; j < cards.length; j++) {
        servicesContainer.appendChild(cards[j]);
    }

    sortSelect.onchange = function () {
        var value = sortSelect.value;

        if (value === "price-asc" || value === "price-desc") {
            cards.sort(function (a, b) {
                var priceA = getPrice(a);
                var priceB = getPrice(b);

                if (value === "price-asc") {
                    return priceA - priceB;
                } else {
                    return priceB - priceA;
                }
            });
        }

        if (value === "name-asc" || value === "name-desc") {
            cards.sort(function (a, b) {
                var nameA = getName(a);
                var nameB = getName(b);

                if (nameA < nameB) {
                    return (value === "name-asc") ? -1 : 1;
                }
                if (nameA > nameB) {
                    return (value === "name-asc") ? 1 : -1;
                }
                return 0;
            });
        }

        for (var k = 0; k < cards.length; k++) {
            servicesContainer.appendChild(cards[k]);
        }
    };

    function getPrice(card) {
        var priceDiv = card.getElementsByClassName("card__price")[0];
        if (!priceDiv) return 0;

        var text = priceDiv.innerHTML;
        var number = parseFloat(text);

        if (isNaN(number)) {
            return 0;
        }
        return number;
    }

    function getName(card) {
        var title = card.getElementsByClassName("card__title")[0];
        if (!title) return "";
        return title.innerHTML.toLowerCase();
    }
}


// ================= Favorite Button ==================
var favButtons = document.getElementsByClassName("fav-btn");

for (var i = 0; i < favButtons.length; i++) {

    favButtons[i].onclick = function () {
        var heart = this.getElementsByTagName("img")[0];

        if (heart.src.includes("heart-empty.png")) {
            heart.src = "Images/heart-full.png"; 
        } else {
            heart.src = "Images/heart-empty.png";
        }
    };

}




//================== Service Request Form =================
var requestForm = document.getElementById("requestForm");

if (requestForm) {

    requestForm.onsubmit = function(event) {

        event.preventDefault(); 
         // check name
        var firstName = requestForm.elements["fName"].value;
        var lastName  = requestForm.elements["LName"].value;

        if (firstName === "" || lastName === "") {
            alert("Please enter your full name *first and last name*");
            return false;
        }

        var hasNumberInFirst = firstName.search(/[0-9]/) !== -1;
        var hasNumberInLast  = lastName.search(/[0-9]/) !== -1;

        if (hasNumberInFirst || hasNumberInLast) {
            alert("Name must not contain numbers.");
            return false;
        }

        var hasCharInFirst = firstName.search(/[?!@]/) !== -1;
        var hasCharInLast  = lastName.search(/[?!@]/) !== -1;

        if (hasCharInFirst || hasCharInLast) {
            alert("Name must not contain ?, !, or @ characters.");
            return false;
        }

        // check service
        var requestServiceValue = document.getElementById("serviceSelect").value;

        if (requestServiceValue === "Select Service") {
            alert("Please select a service ");
            return false;
        }
       // check date
        var dueDateValue = requestForm.elements["dueDate"].value;

        if (dueDateValue == "") {
            alert("Please select a due date.");
            return false;
        }

        var today = new Date();
        today.setHours(0, 0, 0, 0); 

        var selectedDate = new Date(dueDateValue);

        var diffTime = selectedDate.getTime() - today.getTime();
        var diffDays = diffTime / (1000 * 60 * 60 * 24);

        if (diffDays < 1) {
            alert("Due date is too soon Please choose a later date ");
            return false;
        }
        // check Description
        var descriptionValue = requestForm.elements["Request-Description"].value;

        if (descriptionValue.length < 100) {
            alert("Description must be at least 100 characters.");
            return false;
        }
        //confirm massage
     
        var confirmStay = confirm(
    "Your request has been submitted successfully.\nClick OK to stay on this page and add another request.\nClick Cancel to return to your dashboard."
      );


        if (confirmStay) {
         
              var container = document.getElementById("requestsContainer");

            container.innerHTML +=
                "<div class='request-item'>" +
                "<p><strong>Name:</strong> " + firstName + " " + lastName + "</p>" +
                "<p><strong>Service:</strong> " + requestServiceValue + "</p>" +
                "<p><strong>Due Date:</strong> " + dueDateValue + "</p>" +
                "<p><strong>Description:</strong> " + descriptionValue + "</p>" +
                "<hr>" +
                "</div>";

            requestForm.reset();

            return false;
        } else {
            window.location.href = "previousRequests.html";
            return false;
        }
        
    };
}

//================== Service Evaluation Form =================
var evalForm = document.getElementById("evalForm");

if (evalForm) {

    document.getElementById("service-eval").addEventListener("change", function () {
        this.classList.remove("error-border");
    });

    var ratingInputs = evalForm.elements["rating"];
    for (var r = 0; r < ratingInputs.length; r++) {
        ratingInputs[r].addEventListener("change", function () {
            document.querySelector(".rating").classList.remove("error-glow");
        });
    }

    evalForm.elements["feedback"].addEventListener("input", function () {
        this.classList.remove("error-border");
    });

    evalForm.onsubmit = function(event) {

        event.preventDefault(); 

        document.getElementById("service-eval").classList.remove("error-border");
        document.querySelector(".rating").classList.remove("error-glow");
        evalForm.elements["feedback"].classList.remove("error-border");

        var evalServiceValue = document.getElementById("service-eval").value;

        if (evalServiceValue === "choose a service") {
            document.getElementById("service-eval").classList.add("error-border");
            return false;
        }

        var selectedRating = "";
        var i;

        for (i = 0; i < ratingInputs.length; i++) {
            if (ratingInputs[i].checked) {
                selectedRating = ratingInputs[i].value;
                break;
            }
        }

        if (selectedRating === "") {
            document.querySelector(".rating").classList.add("error-glow");
            return false;
        }

        var feedbackValue = evalForm.elements["feedback"].value;

        if (feedbackValue == "") {
            evalForm.elements["feedback"].classList.add("error-border");
            return false;
        }

        var ratingNumber = parseInt(selectedRating, 10);

        if (ratingNumber >= 3) {
            alert("PureRide appreciates your positive feedback Your satisfaction means a lot to us!”");
        } else {
            alert("We are sorry that you are not fully satisfied We will work to improve our service ");
        }

        window.location.href = "previousRequests.html";
        return false;
    };
}



// ================= Join Our Team Form Validation =================
function validateForm() {

    var form = document.getElementById("joinTeamForm");

    var firstName = form.fName.value;
    var lastName = form.lName.value;
    var email = form.email.value;
    var dob = form.DOB.value;
    var area = form["Area-Expertise"].value;
    var skills = form.skills.value;
    var education = form.education.value;
    var message = form.message.value;
    var photoInput = form.photo;

    var errors = [];

   
    if (!firstName || !lastName || !email || !dob || !area || !skills || !education || !message || !photoInput.value) {
        errors.push("Please fill in all fields.");
    }

    
   if (firstName.search(/^\d/) !== -1 || lastName.search(/^\d/) !== -1) {
    errors.push("Names cannot start with a number.");
}

    
    if (education === "Choose Education Level") {
        errors.push("Please select an education level.");
    }

    
   
    if (photoInput.files.length === 0) {
        errors.push("Please upload a photo.");
    } 
    else {
        var fileName = photoInput.files[0].name.toLowerCase();

       
        if (fileName.search(/\.(jpg|jpeg|png|gif|webp)$/) === -1) {
            errors.push("Photo must be an image file (jpg, jpeg, png, gif, webp).");
        }
    }


     if (dob && dob > "2008-12-31") {
    errors.push("Date of birth must be 2008 or earlier.");
}


    if (errors.length > 0) {

        var messageText = "";
        for (var i = 0; i < errors.length; i++) {
            messageText += errors[i] + "\n";
        }

        alert(messageText);
        return false;
    }


    var fullName = firstName + " " + lastName;
    alert("Thank you, " + fullName + ". Your application has been submitted.");

    form.reset();
    document.getElementById("fileNameBox").style.display = "none";

    return false; 
}




//================= Display Selected File Name =================
function getFileName() {
    var input = document.getElementById('photo');
    var box = document.getElementById('fileNameBox');

    if (input.files.length > 0) {
        box.style.display = "block";
        box.textContent = input.files[0].name;
    } else {
        box.style.display = "none";
        box.textContent = "";
    }
}






// ================= Load services from localStorage and display =================

window.addEventListener("DOMContentLoaded", function () {
  var container = document.getElementById("dynamicServices");
  if (!container) return;

  var servicesJSON = localStorage.getItem("services");
  if (!servicesJSON) {
    container.innerHTML = "<p>No added services yet.</p>";
    return;
  }

  var services;
  try {
    services = JSON.parse(servicesJSON);
  } catch (e) {
    return;
  }

  if (!Array.isArray(services) || services.length === 0) {
    container.innerHTML = "<p>No added services yet.</p>";
    return;
  }

  services.forEach(function (srv) {
    var article = document.createElement("article");
    article.className = "card__continer";

   var imgSrc = "Images/" + srv.photoName;


    if (!srv.photoName) {
      imgSrc = "Images/default.png";
    }


    article.innerHTML = `
      <div class="card__media">
         <img src="${imgSrc}" alt="${srv.name}" onerror="this.src='Images/default.png'">
      </div>
      <div class="card__body">
        <h2 class="card__title">${srv.name}</h2>
        <p class="card__text">
          ${srv.description}
        </p>
        <div class="card__price">
          ${srv.price} SR
        </div>
      </div>
    `;

    container.appendChild(article);
  });
});

//================= Manage Team Page Functions =================

//================= Delete Selected Members Functions =================
var teamMembers = [
    { name: "Ahmed Khalid" },
    { name: "Omar Faisal" },
    { name: "Khalid Nasser" },
    { name: "Nasser Fahad" },
    { name: "Abdullah Saad" },
    { name: "Majed Salem" }
];

function handleDelete(event) {
    event.preventDefault();

    var checkboxes = document.querySelectorAll(".card__checkbox:checked");

    if (checkboxes.length === 0) {
        alert("Please select at least one member.");
        return;
    }

    var confirmDelete = confirm("Are you sure you want to delete selected members?");
    if (!confirmDelete) return;

    
    for (var i = checkboxes.length - 1; i >= 0; i--) {
        var checkbox = checkboxes[i];
        var card = checkbox.parentElement;

        
        var index = Array.from(document.querySelectorAll(".card__checkbox")).indexOf(checkbox);

        
        teamMembers.splice(index, 1);

       
        card.remove();
    }

    alert("Selected members have been deleted.");
}


//================== Add New Member Functions =================
function handleAddMember(event) {
  event.preventDefault();

    var firstNameInput = document.getElementById("firstName");
  var lastNameInput  = document.getElementById("lastName");
  var emailInput     = document.getElementById("email");
  var dobInput       = document.getElementById("dob");
  var areaInput      = document.getElementById("areaExpertise");
  var skillsInput    = document.getElementById("skills");
  var educationSelect = document.getElementById("education");
  var photoInput     = document.getElementById("photo");

  var firstName = firstNameInput.value;
  var lastName  = lastNameInput.value;
  var email     = emailInput.value;
  var dob       = dobInput.value;
  var area      = areaInput.value;
  var skills    = skillsInput.value;
  var education = educationSelect.value;
  var photoFiles = photoInput.files;

  var errors = [];

  if (!firstName || !lastName || !email || !dob || !area || !skills) {
    errors.push("Please fill in all fields.");
  }


   if (firstName && firstName.search(/^\d/) !== -1) {
    errors.push("First name cannot start with a number.");
  }
  if (lastName && lastName.search(/^\d/) !== -1) {
    errors.push("Last name cannot start with a number.");
  }

  if (education === "Choose Education Level") {
    errors.push("Please select an education level.");
  }

  if (email && email.indexOf("@") === -1) {
    errors.push("Please enter a valid email.");
  }

  if (!photoFiles || photoFiles.length === 0) {
    errors.push("Photo is required.");
  } 
  else {
      
      var fileName = photoFiles[0].name.toLowerCase();

      if (fileName.search(/\.(jpg|jpeg|png|gif|webp)$/) === -1) {
          errors.push("Photo must be an image file (jpg, jpeg, png, gif, webp).");
      }
  }

   if (errors.length > 0) {
    var messageText = "";
    for (var i = 0; i < errors.length; i++) {
      messageText += errors[i] + "\n";
    }
    alert(messageText);
    return;
  }

  var fullName = firstName + " " + lastName;

  var uploadedName = (photoFiles.length > 0 ? photoFiles[0].name : "");
  var imgSrc = "Images/" + uploadedName;

  var deleteForm = document.getElementById("deleteForm");
  var deleteButton = deleteForm.querySelector('button[type="submit"]');
  var newCard = document.createElement("article");
  newCard.className = "card__continer";

  newCard.innerHTML = ''
    + '<div class="card__media">'
    + '  <img src="' + imgSrc + '" alt="Staff Photo" onerror="this.src=\'Images/default.png\'">' 
    + '</div>'
    + '<div class="card__body">'
    + '  <h3 class="card__title">' + fullName + '</h3>'
    + '</div>'
    + '<input type="checkbox" class="card__checkbox">';

  deleteForm.insertBefore(newCard, deleteButton);



  alert("New member '" + fullName + "' added successfully.");

  document.getElementById("addMemberForm").reset();
  document.getElementById("fileNameBox").style.display = "none";
}

//================== Add Service Page Functions =================
function handleAddService(event) {
  event.preventDefault();

  let nameInput  = document.getElementById("serviceName");
  let priceInput = document.getElementById("servicePrice");
  let descInput  = document.getElementById("serviceDescription");
  let photoInput = document.getElementById("photo");

  let name  = nameInput.value
  let priceStr = priceInput.value
  let desc  = descInput.value
  let photoFiles = photoInput.files;

  let errors = [];

  if (name === "") {
    errors.push("Service name is required.");
  }
  if (priceStr === "") {
    errors.push("Service fee is required.");
  }
  if (desc === "") {
    errors.push("Service description is required.");
  }
  if (!photoFiles || photoFiles.length === 0) {
    errors.push("Service photo is required.");
} else {
    let fileName = photoFiles[0].name.toLowerCase();

    if (fileName.search(/\.(jpg|jpeg|png|gif|webp)$/) === -1) {
        errors.push("Photo must be an image file (jpg, jpeg, png, gif, webp).");
    }
}

  if (name !== "" && name.search(/^[0-9]/) !== -1) {
    errors.push("Service name cannot start with a number.");
}


  let price = Number(priceStr);
  if (priceStr !== "" && (isNaN(price) || price <= 0)) {
    errors.push("Service fee must be a positive number.");
  }

  if (desc !== "" && desc.length < 10) {
    errors.push("Service description must be at least 10 characters.");
  }


  if (errors.length > 0) {
    var messageText = "";
    for (var i = 0; i < errors.length; i++) {
      messageText += errors[i] + "\n";
    }
    alert(messageText);
    return;
  }
  
  

  let servicesJSON = localStorage.getItem("services");
  let services;

  if (servicesJSON) {
    services = JSON.parse(servicesJSON);
  } else {
    services = [];
  }

  let newService = {
    name: name,
    price: price,
    description: desc,
    photoName: (photoFiles.length > 0 ? photoFiles[0].name : "")
  };

  services.push(newService);

  localStorage.setItem("services", JSON.stringify(services));

  alert("Service '" + name + "' added and saved successfully.");
  document.getElementById("addServiceForm").reset();
  document.getElementById("fileNameBox").style.display = "none";
}