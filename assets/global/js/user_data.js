function displayUsers() {
  // Get the user data from local storage
  var users = JSON.parse(localStorage.getItem("user_data")) || [];

  // Create HTML elements for each user
  var userList = document.getElementById("user-list");
  for (var i = 0; i < users.length; i++) {
    var user = users[i];
    var userDiv = document.createElement("div");
    userDiv.className = "user-container";

    var userName = document.createElement("h2");
    userName.textContent = user.ime + " " + user.prezime;

    var userCountry = document.createElement("p");
    userCountry.textContent = "Država: " + user.država;

    var userMobile = document.createElement("p");
    userMobile.textContent = "Broj mobitela: " + user.mobilni_broj;

    var userDeleteButton = document.createElement("button");
    userDeleteButton.className = "delete-button";
    userDeleteButton.textContent = "Izbriši";
    userDeleteButton.onclick = (function(index) {
      return function() {
        // Remove the user from local storage and the HTML
        users.splice(index, 1);
        localStorage.setItem("user_data", JSON.stringify(users));
        userList.removeChild(userDiv);
      };
    })(i);

    userDiv.appendChild(userName);
    userDiv.appendChild(userCountry);
    userDiv.appendChild(userMobile);
    userDiv.appendChild(userDeleteButton);
    userList.appendChild(userDiv);
  }
}

// Call the function when the page loads
window.onload = displayUsers;
