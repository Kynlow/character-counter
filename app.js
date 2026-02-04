const characters = document.querySelector("#characters");
const textarea = document.querySelector("textarea");
const words = document.querySelector("#words");
const sentences = document.querySelector("#sentences");
const spaces = document.querySelector("#checkbox1");
const charLimit = document.querySelector("#checkbox2");
const checkboxId = document.querySelector("#checkboxId");
const textform = document.querySelector(".textform");
let numberCharLimit = Infinity;

function countCharacter() {
    characters.textContent = (
        spaces.checked ? textarea.value.replaceAll(/\s/g, "") : textarea.value
    ).length;
}

function countWord() {
    words.textContent = textarea.value
        .replaceAll(/\s+/g, " ")
        .split(" ")
        .filter((sentence) => sentence.trim().length > 0).length;
}

function countSentences() {
    sentences.textContent = textarea.value
        .split(/[.!?]/)
        .filter((sentence) => sentence.trim().length > 0).length;
}

spaces.addEventListener("change", () => {
    checkLimit();
    countCharacter();
});

function checkLimit() {
    const currentLength = (
        spaces.checked ? textarea.value.replaceAll(/\s/g, "") : textarea.value
    ).length;

    if (charLimit.checked && currentLength > numberCharLimit) {
        let count = 0;
        let maxIndex = 0;

        for (let i = 0; i < textarea.value.length; i++) {
            if (!spaces.checked || textarea.value[i] !== " ") {
                count++;
            }
            if (count >= numberCharLimit) {
                maxIndex = i + 1;
                break;
            }
        }
        textarea.value = textarea.value.slice(0, maxIndex);
    }

    const $img = document.createElement("img");
    $img.setAttribute("src", "assets/info-circle.svg");

    if (charLimit.checked) {
        if (currentLength > parseInt(newInput.value)) {
            const $label = document.createElement("label");
            $label.textContent = `Limit reached! Your text exceeds ${parseInt(newInput.value)} characters.`;
            $label.classList.add("label");
            textarea.classList.add("error");
            textform.innerHTML = "";
            textform.appendChild($img);
            textform.appendChild($label);
        }
        if (currentLength < parseInt(newInput.value)) {
            textarea.classList.remove("error");
            textform.innerHTML = "";
        }
    }
}

let newInput = 0;
charLimit.addEventListener("change", () => {
    if (charLimit.checked) {
        newInput = document.createElement("input");
        newInput.classList.add("newinput");
        newInput.type = "number";
        newInput.placeholder = "---";
        checkboxId.appendChild(newInput);
        newInput.addEventListener("input", () => {
            numberCharLimit = parseInt(newInput.value) || Infinity;
        });
    } else {
        if (newInput) {
            newInput.remove();
            newInput = 0;
            numberCharLimit = Infinity;
        }
    }
});

function calculateLetterStats() {
    const text = spaces.checked
        ? textarea.value.replaceAll(/\s/g, "")
        : textarea.value;

    if (text.length === 0) {
        return [];
    }

    const letterCount = {};
    for (let char of text) {
        const letter = char.toLowerCase();
        letterCount[letter] = (letterCount[letter] || 0) + 1;
    }

    const stats = Object.entries(letterCount)
        .map(([letter, count]) => ({
            letter,
            count,
            percentage: ((count / text.length) * 100).toFixed(2),
        }))
        .sort((a, b) => b.count - a.count);

    return stats;
}

function showStats() {
    const stats = calculateLetterStats();
    console.log(stats);
}

textarea.addEventListener("input", () => {
    checkLimit();
    countCharacter();
    countWord();
    countSentences();
    showStats();
});
