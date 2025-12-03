const scriptURL = "https://script.google.com/macros/s/AKfycbyg6O7cUnyRSSxblVOla1zxBHiA9E_ATAvPxBBa7qcuvMhZVaYI4ylEjTC7h-aXYOVj8A/exec";

let form = document.getElementById("form_contact");

form.addEventListener("submit", (e) => {
    e.preventDefault();

    fetch(scriptURL, {
        method: "POST",
        body: new FormData(form),
    }).then((response)=>{
        setTimeout(()=>{
            localStorage.removeItem('cart');
            window.location.reload()
        },3000)
    })
    .then(res => res.json())
    .then(data => console.log(data))
    .catch(err => console.error("Error!", err.message));
});
