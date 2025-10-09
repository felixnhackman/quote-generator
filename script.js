function generate(){
    
    var quotes = {
        "Eleanor Roosevelt": '"Yesterday is history, tomorrow is a mystery, today is a gift of God, which is why we call it the present."',
        "Earl Nightingale" : '"We become what we think about."',
        "Wayne Gretzky":'"You miss 100% of the shots you do not take."',
        "Rober Frost":'"Freedom lies in being bold"'

    }

    var authors = Object.keys(quotes);

    var author = authors[Math.floor(Math.random() * authors.length)];
    console.log(authors);

    var quote =  quotes[author];

    document.getElementsByClassName("quote")[0].innerHTML = quote;

    document.getElementsByClassName("author")[0].innerHTML = author;
 }


 