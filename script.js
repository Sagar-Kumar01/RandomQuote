let showquote = document.querySelector("#showquote");
let showauthor = document.querySelector("#showauthor");
let Next = document.querySelector("#Next");

const api_url =
  "https://api.allorigins.win/get?url=" +
  encodeURIComponent("https://zenquotes.io/api/random");

function calling() {
  const api_url =
    "https://api.allorigins.win/get?url=" +
    encodeURIComponent("https://zenquotes.io/api/random") +
    "&timestamp=" + new Date().getTime(); 

  fetch(api_url)
    .then((res) => res.json())
    .then((data) => {
      let quoteData = JSON.parse(data.contents);
      setdata(quoteData[0].q, quoteData[0].a);
    })
    .catch((err) => {
      setdata("Oops! Could not fetch a quote.", "");
      console.error(err);
    });
}


function setdata(quote, author) {
  showquote.textContent = quote;
  showauthor.textContent = author;
}

Next.addEventListener("click", () => {
    Next.textContent = "Next";
    calling();
});
