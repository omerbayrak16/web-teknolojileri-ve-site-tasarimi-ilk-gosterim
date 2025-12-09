function mesajGonder(event) {
    event.preventDefault();
    var isim = document.getElementById("isim").value;
    if(isim==""){
        alert("Lütfen isminizi giriniz!");
    }
    else{
        alert("Mesajınız başarıyla gönderildi!");
        document.getElementById("iletisimFormu").reset();
    }
}

var modal = document.getElementById("imageModal");
var modalImg = document.getElementById("buyukResim");
var captionText = document.getElementById("caption");
var span = document.getElementsByClassName("close")[0];

var images = document.querySelectorAll('.galeri-item');

images.forEach(function(img) {
    img.addEventListener('click', function(){
        modal.style.display = "block";
        modalImg.src = this.src;
        captionText.innerHTML = this.alert;
    });
});

span.onclick = function() {
    modal.style.display = "none";
}

window.onclick = function(event) {
    if(event.target == modal){
        modal.style.display = "none";
    }
}