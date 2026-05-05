/* let's go! */
function getUserData(url,callback) {
  let xhr = new XMLHttpRequest();
  xhr.onreadystatechange = function() {
    if(xhr.readyState == 4 && xhr.status == 200) {
      let userData = JSON.parse(xhr.responseText)
      callback(userData)
    }  
  }
  xhr.open("GET", url , true)
  xhr.send()
}

function displayUserData(userData) {
  let container = document.querySelector("#github-user-repos")
  userData.forEach(function(repo) {
    let listItem = document.createElement("li")
    listItem.innerHTML = repo.name
    container.appendChild(listItem)
  })
}
let url = "https://api.github.com/users/ayashahwan/repos"
getUserData(url, displayUserData)