const griddisplay=document.querySelector('#grid');
const resultdisplay=document.querySelector('#score');

const cardarray=[
    {
        name:"aheart",
        img:"images/a heart.png"
    },
    {
         name:"ace dia",
        img:"images/ace diamond.png"

    },

    {
         name:"aflower",
        img:"images/ace flower.jpg"

    },

    {
         name:"acespade",
        img:"images/ace-of-spades-.jpg"

    },

    {
         name:"k spade",
        img:"images/k spade.png"

    },

    {
         name:"kdia",
        img:"images/kdiamond.jpg"

    },
    {
         name:"kf",
        img:"images/kf.jpg"

    },
    {
         name:"kheart",
        img:"images/kheart.webp"

    },
    {
         name:"qdia",
        img:"images/qdia.webp"

    },
    
    {
         name:"qfl",
        img:"images/qfl.webp"

    },
    
    {
         name:"qh",
        img:"images/qh.png"

    },
    
    {
         name:"qspa",
        img:"images/qspa.jpg"

    },
     {
        name:"aheart",
        img:"images/a heart.png"
    },
    {
         name:"ace dia",
        img:"images/ace diamond.png"

    },

    {
         name:"aflower",
        img:"images/ace flower.jpg"

    },

    {
         name:"acespade",
        img:"images/ace-of-spades-.jpg"

    },

    {
         name:"k spade",
        img:"images/k spade.png"

    },

    {
         name:"kdia",
        img:"images/kdiamond.jpg"

    },
    {
         name:"kf",
        img:"images/kf.jpg"

    },
    {
         name:"kheart",
        img:"images/kheart.webp"

    },
    {
         name:"qdia",
        img:"images/qdia.webp"

    },
    
    {
         name:"qfl",
        img:"images/qfl.webp"

    },
    
    {
         name:"qh",
        img:"images/qh.png"

    },
    
    {
         name:"qspa",
        img:"images/qspa.jpg"

    }
    



]

cardarray.sort(()=> 0.5 - Math.random())


board();


function board(){
    for(let i=0;i<cardarray.length;i++)
    {
        const card= document.createElement('img');
        card.setAttribute('src','images/bg.webp');
        card.setAttribute('data-id',i);
        card.addEventListener('click',flipcard);
        griddisplay.appendChild(card);
    }
    console.log(cardarray);
}

let card_chosen = [];
let card_chosen_id = [];
let score = 0;
function flipcard()
{
    const  card_id= this.getAttribute("data-id");
    this.setAttribute('src',cardarray[card_id].img);
    card_chosen_id.push(card_id);
    card_chosen.push(cardarray[card_id].name);


    if(card_chosen.length==2){
        setTimeout(checkmatch,500);
    }
   
}



function checkmatch() {
    const cards = document.querySelectorAll('#grid img');

    // if same card clicked twice
    if (card_chosen_id[0] === card_chosen_id[1]) {
        cards[card_chosen_id[0]].setAttribute('src', 'images/bg.webp');
        cards[card_chosen_id[1]].setAttribute('src', 'images/bg.webp');
    }
    // if cards match
    else if (card_chosen[0] === card_chosen[1]) {
        score++;
        resultdisplay.textContent = score;

        cards[card_chosen_id[0]].setAttribute('src', 'images/done.jpeg');
        cards[card_chosen_id[1]].setAttribute('src', 'images/done.jpeg');

        cards[card_chosen_id[0]].removeEventListener('click', flipcard);
        cards[card_chosen_id[1]].removeEventListener('click', flipcard);
    }
    // if not match
    else {
        cards[card_chosen_id[0]].setAttribute('src', 'images/bg.webp');
        cards[card_chosen_id[1]].setAttribute('src', 'images/bg.webp');
    }

    // reset arrays
    card_chosen = [];
    card_chosen_id = [];

    // game complete
    if (score === cardarray.length / 2) {
        resultdisplay.textContent = "🎉 You won!";
    }
}
