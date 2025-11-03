var bookmarkNameInput = document.getElementById("bookmarkName");
var bookmarkLinkInput = document.getElementById("bookmarkLink");
var submitBtn = document.getElementById("submitButton");

var bookmarkInfo = [];
if (JSON.parse(localStorage.getItem("bookmarks")) != null) {
  
  bookmarkInfo = JSON.parse(localStorage.getItem("bookmarks"))
  displayBookmark()
}

// ============= Adding Event and Functions =================
submitBtn.addEventListener("click", function (e) {
  e.preventDefault();
  addBookmark();
});


function addBookmark() {
  if (!validateName()) {
    Swal.fire({
      icon: "error",
      title: "Oops...",
      text: "The website name must have between 5 and 10 characters.",
    });
    return;
  }

  if (!validateLink()) {
    Swal.fire({
      icon: "error",
      title: "Oops...",
      text: "Please enter a valid URL for example ( https://www.google.com )",
    });
    return;
  }

  var row = {
    name: bookmarkNameInput.value,
    link: bookmarkLinkInput.value,
  };
  
  bookmarkInfo.push(row);
  localStorage.setItem("bookmarks", JSON.stringify(bookmarkInfo));
  displayBookmark();
  clearForm();
  
  Swal.fire({
    position: "center",
    icon: "success",
    title: "Your Bookmark has been added",
    showConfirmButton: false,
    timer: 1500,
  });
}
// ================ clearForm Function ==================

function clearForm() {
  bookmarkNameInput.value = ""
  bookmarkLinkInput.value = ""
}

//================= display Function ==================

function displayBookmark() {
  box = ``
  for (var i = 0; i < bookmarkInfo.length; i++) {
    box += `
        <tr>
          <td>${i + 1}</td>
          <td class="text-capitalize">${bookmarkInfo[i].name}</td>
          <td><a href="${bookmarkInfo[i].link}" target="_blank" class="btn btn-success"><i class="fa-solid fa-eye pe-2"></i>Visit</a></td>
          <td><button  class="btn btn-danger"data-index="${i}"><i class="fa-solid fa-trash-can pe-2" ></i>Delete</button></td>
        </tr>
    `
  }
  document.getElementById('formBody').innerHTML = box
  addingDeleteEvent()
}

// ================ Deleting Event and Functions =================
function addingDeleteEvent() {
  var deleteBtns = document.getElementsByClassName("btn-danger")
  
    for (var i = 0; i < deleteBtns.length; i++) {
      deleteBtns[i].addEventListener('click',function (e) {
        var index = e.target.getAttribute('data-index')
        deleteBookmark(index)
      })
    }
}
function deleteBookmark(index) {
  bookmarkInfo.splice(index,1)
  localStorage.setItem('bookmarks',JSON.stringify(bookmarkInfo))
  displayBookmark()
}

// =============== Validation Functions ==================
function validateName() {
  var regex = /^[a-zA-Z]{3,15}$/
  if (regex.test(bookmarkNameInput.value)) {
    bookmarkNameInput.classList.add("is-valid")
    bookmarkNameInput.classList.remove("is-invalid")
    return true
  }else{
    bookmarkNameInput.classList.add("is-invalid")
    bookmarkNameInput.classList.remove("is-valid")
    return false
  }
}
function validateLink() {
  var regex =/^(https?:\/\/)[\w\-]+(\.[\w\-]+)+[/#?]?.*$/;
  if (regex.test(bookmarkLinkInput.value)) {
    bookmarkLinkInput.classList.add("is-valid")
    bookmarkLinkInput.classList.remove("is-invalid")
    return true
  }else{
    bookmarkLinkInput.classList.add("is-invalid")
    bookmarkLinkInput.classList.remove("is-valid")
    return false
  }
}