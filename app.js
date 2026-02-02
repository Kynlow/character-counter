const characters = document.querySelector("#characters");
const textarea = document.querySelector("textarea");
const words = document.querySelector("#words");
const sentences = document.querySelector("#sentences");
const spaces = document.querySelector("#checkbox1");

function countCharacter() {
    // let total = "";
    // if (textarea.value.length < 1) {
    //     total += 0;
    //     characters.textContent = "0" + total;
    // }
    // if (spaces.checked) {
    //     for (let i = 0; i < textarea.value.length; i++) {
    //         if (textarea.value[i] != " " && total <= 10) {
    //             total++;
    //             characters.textContent = "0" + total;
    //         } else if (textarea.value[i] != " ") {
    //             total++;
    //             characters.textContent = total;
    //         }
    //     }
    // } else {
    //     for (let i = 0; i < textarea.value.length; i++) {
    //         total++;
    //         characters.textContent = total;
    //     }
    // }
    characters.textContent = (
        spaces.checked ? textarea.value.replaceAll(/\s/g, "") : textarea.value
    ).length;
    //console.log(`Lettres ${total}`);
}

function countWord() {
    /*let total = "";
    if (textarea.value.length == 0) {
        total += 0;
        words.textContent = "0" + total;
    }*/

    // for (let i = 0; i < textarea.value.length; i++) {
    //     if (textarea.value[i] == " " && textarea.value[i - 1] != " ") {
    //         total++;
    //     }
    // }
    // if (total < 10) {
    //     words.textContent = "0" + total;
    // } else {
    //     words.textContent = total;
    // }
    //console.log(`Mots ${total}`);

    words.textContent = textarea.value
        .replaceAll(/\s+/g, " ")
        .split(" ")
        .filter((sentence) => sentence.trim().length > 0).length;
}

function countSentences() {
    /*let total = 1;
    if (textarea.value.length < 1) {
        total += 0;
        sentences.textContent = "0" + total;
    }
    for (let i = 0; i < textarea.value.length; i++) {
        if (textarea.value[i - 1] == ".") {
            total++;
        }
    }
    if (total < 10) {
        sentences.textContent = "0" + total;
    } else {
        sentences.textContent = total;
    }
    //console.log(`Mots ${total}`);*/
    sentences.textContent = textarea.value
        .split(/[.!?]/)
        .filter((sentence) => sentence.trim().length > 0).length;
}

textarea.addEventListener("input", () => {
    countCharacter();
    countWord();
    countSentences();
});
