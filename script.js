// Fill the product drop-down from the cards on the page
function fillProducts() {
  var cards = document.getElementsByClassName("card");
  var list = "";
  for (var i = 0; i < cards.length; i++) {
    var name = cards[i].getElementsByTagName("h3")[0].innerHTML;
    list = list + "<option>" + name + "</option>";
  }
  if (document.getElementById("product")) {
    document.getElementById("product").innerHTML = list;
  }
}

// Filter buttons: all, nails or jewelry
function showCategory(category) {
  var cards = document.getElementsByClassName("card");
  for (var i = 0; i < cards.length; i++) {
    if (category == "all" || cards[i].className.indexOf(category) != -1) {
      cards[i].style.display = "inline-block";
    } else {
      cards[i].style.display = "none";
    }
  }
}

// Cart: how many of each product, for example {"Golden Hoops": 2}
var cart = {};

// Total number of items in the cart
function totalItems() {
  var total = 0;
  for (var name in cart) {
    total = total + cart[name];
  }
  return total;
}

// Add to cart: the product picture flies into the cart icon
function orderNow(productName, button) {
  var card = button.parentNode;
  var pics = card.getElementsByTagName("img");
  var pic = pics[0];
  for (var i = 0; i < pics.length; i++) {
    if (pics[i].style.display != "none") {
      pic = pics[i];
    }
  }
  var cartIcon = document.getElementById("cartBox");
  var start = pic.getBoundingClientRect();
  var end = cartIcon.getBoundingClientRect();

  var fly = document.createElement("img");
  fly.src = pic.src;
  fly.className = "fly";
  fly.style.left = start.left + "px";
  fly.style.top = start.top + "px";
  fly.style.width = start.width + "px";
  fly.style.height = start.height + "px";
  document.body.appendChild(fly);

  // wait a moment so the browser notices the start position, then move
  setTimeout(function () {
    fly.style.left = end.left + "px";
    fly.style.top = end.top + "px";
    fly.style.width = "25px";
    fly.style.height = "25px";
    fly.style.opacity = "0.3";
  }, 30);

  // when the picture arrives: remove it and update the cart
  setTimeout(function () {
    document.body.removeChild(fly);
    changeQty(productName, 1);
    document.getElementById("product").value = productName;
    cartIcon.className = "";
    void cartIcon.offsetWidth;
    cartIcon.className = "bump";
  }, 950);
}

// -1 and +1 in the cart list (at 0 the item is removed)
function changeQty(productName, change) {
  if (cart[productName] == undefined) {
    cart[productName] = 0;
  }
  cart[productName] = cart[productName] + change;
  if (cart[productName] <= 0) {
    delete cart[productName];
  }
  document.getElementById("cartCount").innerHTML = totalItems();
  showCart();
}

// Remove a product completely
function removeItem(productName) {
  delete cart[productName];
  document.getElementById("cartCount").innerHTML = totalItems();
  showCart();
}

// Show the items in the cart list
function showCart() {
  var html = "";
  for (var name in cart) {
    html = html + '<div class="cartrow"><span class="cartname">' + name + '</span>' +
      '<span class="qty">' +
      '<button type="button" onclick="changeQty(\'' + name + '\', -1)">&minus;</button>' +
      '<span class="num">' + cart[name] + '</span>' +
      '<button type="button" onclick="changeQty(\'' + name + '\', 1)">+</button>' +
      '</span>' +
      '<button type="button" class="removebtn" onclick="removeItem(\'' + name + '\')">Remove</button>' +
      '</div>';
  }
  if (html == "") {
    html = "<p>Your cart is empty.</p>";
  }
  document.getElementById("cartList").innerHTML = html;
}

// Photo slider: show the next or previous photo (1/2, 2/2)
function moveSlide(button, direction) {
  var slider = button.parentNode;
  var pics = slider.getElementsByTagName("img");
  var current = 0;
  for (var i = 0; i < pics.length; i++) {
    if (pics[i].style.display != "none") {
      current = i;
    }
  }
  pics[current].style.display = "none";
  var next = (current + direction + pics.length) % pics.length;
  pics[next].style.display = "block";
  slider.getElementsByClassName("counter")[0].innerHTML = (next + 1) + "/" + pics.length;
}

// Show or hide the review box under a product
function toggleReviews(button) {
  var box = button.parentNode.getElementsByClassName("reviewbox")[0];
  if (box.style.display == "block") {
    box.style.display = "none";
  } else {
    box.style.display = "block";
  }
}

// Post a review under a product
function addReview(button) {
  var box = button.parentNode;
  var name = box.getElementsByClassName("revname")[0];
  var text = box.getElementsByClassName("revtext")[0];
  if (name.value == "" || text.value == "") {
    alert("Please write your name and your review.");
    return;
  }
  var list = box.getElementsByClassName("reviewlist")[0];
  var empty = list.getElementsByClassName("empty");
  if (empty.length > 0) {
    list.removeChild(empty[0]);
  }
  list.innerHTML = list.innerHTML +
    '<p class="myreview"><strong>' + name.value + ':</strong> ' + text.value + '</p>';
  name.value = "";
  text.value = "";
}

// Order form submit
function sendOrder() {
  var name = document.getElementById("name").value;
  var email = document.getElementById("email").value;
  var phone = document.getElementById("phone").value;
  var address = document.getElementById("address").value;
  var product = document.getElementById("product").value;
  var quantity = document.getElementById("quantity").value;

  if (name == "" || email == "" || phone == "" || address == "") {
    alert("Please fill in your name, email, phone number and address.");
    return false;
  }

  var items = "";
  for (var item in cart) {
    items = items + item + " x" + cart[item] + ", ";
  }
  if (items == "") {
    items = product + " x" + quantity;
  }

  document.getElementById("message").innerHTML =
    "Thank you " + name + "! Your order (" + items + ") will be sent to: " +
    address + ". We will call you on " + phone + ".";
  return false;
}

fillProducts();

// Big photo: click a product photo to see it large
function openPhoto(source) {
  document.getElementById("bigPhoto").src = source;
  document.getElementById("photoBox").style.display = "flex";
}

function closePhoto() {
  document.getElementById("photoBox").style.display = "none";
}

function enableZoom() {
  var sliders = document.getElementsByClassName("slider");
  for (var i = 0; i < sliders.length; i++) {
    var pics = sliders[i].getElementsByTagName("img");
    for (var j = 0; j < pics.length; j++) {
      pics[j].onclick = function () {
        openPhoto(this.src);
      };
    }
  }
}

// the Esc key also closes the big photo
document.onkeydown = function (event) {
  if (event.key == "Escape") {
    closePhoto();
  }
};

enableZoom();