let NewQuote= document.querySelector("button")[0];




const quotes=[
    {
        quote:"It is never too late to be what you might have been.",



        author:"~ George Eliot "
    },

    {
        quote:"Keep your face always toward the sunshine—and shadows will fall behind you.",
        author:"~ Walt Whitman "
    },
    {
        quote:"The only journey is the one within.",
        author:"~ Rainer Maria Rilke "
    },
    {
        quote:"Do not go where the path may lead; go instead where there is no path and leave a trail.",
        author:"~ Ralph Waldo Emerson "
    }
]
function newQuote() {
    let randomIndex = Math.floor(Math.random() * quotes.length);

    document.getElementById("Quote").innerText =
        quotes[randomIndex].quote;

    document.getElementById("Author name").innerText =
        quotes[randomIndex].author;
}

// Show a quote when page loads
newQuote();
