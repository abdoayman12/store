const scriptURL = "https://script.google.com/macros/s/AKfycbyS7Nux2G6sfE_AOJkGOMnRmEI0Y71_l5LHjk-1fKch7qUY84OjJuTBnYmLS08On3v5bA/exec";
let formContact = document.getElementById("form-contact");
// في checkout.js
formContact.addEventListener("submit", (e)=>{
    e.preventDefault();
    fetch(scriptURL, {
        method: "POST",
        mode: 'no-cors',  // أضف هذا السطر
        body: new FormData(formContact),
    }).then(_ => {
        setTimeout(() => {
            localStorage.removeItem("item");
            location.reload();
        }, 2000);
        console.log('تم إرسال النموذج بنجاح!');
        // توجيه المستخدم أو إظهار رسالة نجاح
    }).catch((error)=>console.error("خطأ! ", error.message))
});