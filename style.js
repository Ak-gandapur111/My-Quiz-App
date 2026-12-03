console.log("helo world");
const inputq = document.querySelector("#input-qid")
const count = document.querySelector(".count")
const button = document.querySelector(".btn")
const restart = document.querySelector(".restart")
console.log(restart)
const inputtext = document.querySelectorAll(".input-text")
let lock = false;
console.log(inputtext)
const id1 = document.querySelector("#id1")
const id2 = document.querySelector("#id2")
const id3 = document.querySelector("#id3")
const id4 = document.querySelector("#id4")
let string = 0;
let count1 = 0;
count.textContent = count1;
const textq = `Click Next To start Game`
const text1 = `----`
const text2 = `----`
const text3 = `----`
const text4 = `----`
inputq.textContent = textq;
id1.textContent = text1;
id2.textContent = text2;
id3.textContent = text3;
id4.textContent = text4
button.addEventListener("click", (e) => {
    lock = false;
    inputtext.forEach((color) => {
        color.style.backgroundColor = "white"
    })
    if (string === 0) {
        string++
        const textq = `what is the national animal of pakistan`
        const text1 = `cat`
        const text2 = `dog`
        const text3 = `cow`
        const text4 = `markhor`

        inputq.textContent = textq;
        id1.textContent = text1;
        id2.textContent = text2;
        id3.textContent = text3;
        id4.textContent = text4

    }
    else if (string === 1) {
        string++;
        console.log(string)
        const textq = `The large province of pakistan is!`
        const text1 = `kyber-pakhtunkwa`
        const text2 = `sindh`
        const text3 = `punjab`
        const text4 = `Balochistan`

        inputq.textContent = textq;
        id1.textContent = text1;
        id2.textContent = text2;
        id3.textContent = text3;
        id4.textContent = text4
    }
    else if (string === 2) {
        string++;
        console.log(string)
        const textq = `what is the largest city of pakistan?`
        const text1 = `Islamabad`
        const text2 = `Dikhan`
        const text3 = `karachi`
        const text4 = `Peshawar`

        inputq.textContent = textq;
        id1.textContent = text1;
        id2.textContent = text2;
        id3.textContent = text3;
        id4.textContent = text4
    }
    else if (string === 3) {
        string++;
        const textq = `what is the national game of pak?`
        const text1 = `Hockey`
        const text2 = `cricket`
        const text3 = `Volleyball`
        const text4 = `Football`

        inputq.textContent = textq;
        id1.textContent = text1;
        id2.textContent = text2;
        id3.textContent = text3;
        id4.textContent = text4
    }
    else if (string === 4) {
        string++;
        const textq = `When the pakistan separate fron india`
        const text1 = `14 October`
        const text2 = `15 September`
        const text3 = `22 Dec`
        const text4 = `14 August`

        inputq.textContent = textq;
        id1.textContent = text1;
        id2.textContent = text2;
        id3.textContent = text3;
        id4.textContent = text4
    }
    else if (string === 5) {
        string++;
        const textq = `What is the value of 2+5*5?`
        const text1 = `35`
        const text2 = `27`
        const text3 = `23`
        const text4 = `17`

        inputq.textContent = textq;
        id1.textContent = text1;
        id2.textContent = text2;
        id3.textContent = text3;
        id4.textContent = text4
    }
    else if (string === 6) {
        string++
        const textq = `You finish the match by ${count.textContent}    scores`;
        const text1 = `----`
        const text2 = `----`
        const text3 = `----`
        const text4 = `----`
        inputq.textContent = textq;
        id1.textContent = text1;
        id2.textContent = text2;
        id3.textContent = text3;
        id4.textContent = text4
    }
})
inputtext.forEach((e) => {
    e.addEventListener("click", (e) => {
        console.log("i was click", e.target)
        if (lock === false) {
            if (string === 1) {

                if (e.target.textContent === "markhor") {
                    e.target.style.backgroundColor = "yellow"

                }
                else {
                    e.target.style.backgroundColor = "red"
                }
                lock = true }
        }
        if (lock === false) {
            if (string === 2) {
                if (e.target.textContent === "punjab") {
                    e.target.style.backgroundColor = "yellow"
                }

                else {
                    e.target.style.backgroundColor = "red"
                }
                lock = true
            }

        }
        if (lock === false) {
            if (string === 3) {
                if (e.target.textContent === "karachi") {
                    e.target.style.backgroundColor = "yellow"
                }
                else {
                    e.target.style.backgroundColor = "red"
                }
                lock = true;
            }
        }
        if (lock === false) {
            if (string === 4) {
                if (e.target.textContent === "cricket") {
                    e.target.style.backgroundColor = "yellow"
                }
                else {
                    e.target.style.backgroundColor = "red"
                }
                lock = true;
            }
        }
        if (lock === false) {
            if (string === 5) {
                if (e.target.textContent === "14 August") {
                    e.target.style.backgroundColor = "yellow"
                }
                else {
                    e.target.style.backgroundColor = "red"
                }
                lock = true;
            }
        }
        if (lock === false) {
            if (string === 6) {
                if (e.target.textContent === "27") {
                    e.target.style.backgroundColor = "yellow"
                }
                else {
                    e.target.style.backgroundColor = "red"
                }
                lock = true;
            }
        }
        if (e.target.style.backgroundColor === "yellow") {
            count1++;
            count.textContent = count1;
        }
    })
})

restart.addEventListener("click", () => {
    let textq = `Click Next To start Game`
    let text1 = `----`
    let text2 = `----`
    let text3 = `----`
    let text4 = `----`
    inputq.textContent = textq;
    id1.textContent = text1;
    id2.textContent = text2;
    id3.textContent = text3;
    id4.textContent = text4;
    string = 0;
    count1 = 0;
    count.textContent = count1;

    id1.style.backgroundColor ="white";
    id2.style.backgroundColor ="white";
    id3.style.backgroundColor ="white";
    id4.style.backgroundColor ="white";
    inputq.style.backgroundColor ="blue";


})