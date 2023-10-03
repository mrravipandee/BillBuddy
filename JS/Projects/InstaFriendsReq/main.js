const btn = document.querySelector("#btn");

let check = true;

btn.addEventListener("click", function() {
    if(check == true) {
        btn.innerHTML = 'Unfollow  <i class="fa-solid fa-user-group"></i>';
        check = false;
    } else {
        btn.innerHTML = 'Follow  <i class="fa-solid fa-user-plus"></i>';
        check = true;
    }

});