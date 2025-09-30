var link = document.getElementById("a3");
var dropdown = document.getElementById("divdropdown");

// إظهار الـ dropdown عند تحويم الماوس على الرابط
link.onmouseenter = function() {
    dropdown.style.visibility = "visible";
}

// إخفاء الـ dropdown عند خروج الماوس من الرابط
link.onmouseleave = function() {
    dropdown.style.visibility = "hidden";
}

// لمنع الاختفاء عند تحويم الماوس على الـ dropdown نفسه
dropdown.onmouseenter = function() {
    dropdown.style.visibility = "visible";
}
dropdown.onmouseleave = function() {
    dropdown.style.visibility = "hidden";
}