let inp = document.getElementsByTagName("input")[0];
let sub = document.getElementsByTagName("button")[0];
let img = document.getElementsByTagName("img")[0];
img.style.display = "none";

sub.addEventListener("click", () => {
  // alert("submtedd")
  // console.log(inp.value)
  let con = confirm("do you want to generate QR code?");
  if (con == true) {
    if (inp.value) {
      img.style.display = "block";
      img.src = `https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=${inp.value}`;
    //   img.style.display="block"
    } else {
      alert("please enter value");
    }
  } else {
    alert("cancelled");
  }
});