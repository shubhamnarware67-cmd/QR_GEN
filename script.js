const qrText = document.getElementById('qr-text');
const sizes = document.getElementById('sizes');
const generateBtn = document.getElementById('generateBtn');
const downloadBtn = document.getElementById('downloadBtn');
const copyBtn = document.getElementById('copyBtn');
const qrContainer = document.querySelector('.qr-body');
const toast = document.getElementById('toast');

let size = sizes.value;

// Toast Function
function showToast(msg){
    toast.innerText = msg;
    toast.style.opacity = "1";
    setTimeout(()=> toast.style.opacity = "0",2000);
}

// Generate QR
function generateQRCode(){
    if(qrText.value.trim() === ""){
        showToast("Enter text or URL!");
        return;
    }

    qrContainer.innerHTML = "";

    new QRCode(qrContainer, {
        text: qrText.value,
        width: size,
        height: size,
        colorDark: "#000",
        colorLight: "#fff"
    });
}

// Auto Generate while typing
qrText.addEventListener("input", ()=>{
    if(qrText.value.length > 2){
        generateQRCode();
    }
});

// Button Click
generateBtn.addEventListener("click", generateQRCode);

// Change Size
sizes.addEventListener("change", (e)=>{
    size = e.target.value;
    generateQRCode();
});

// Download QR
downloadBtn.addEventListener("click", ()=>{
    let img = qrContainer.querySelector("img");
    let canvas = qrContainer.querySelector("canvas");

    if(img){
        window.open(img.src);
    } else if(canvas){
        window.open(canvas.toDataURL());
    } else{
        showToast("Generate QR first!");
    }
});

// Copy Text
copyBtn.addEventListener("click", ()=>{
    if(qrText.value === ""){
        showToast("Nothing to copy!");
        return;
    }

    navigator.clipboard.writeText(qrText.value);
    showToast("Copied!");
});
