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

	// console.log(`Lettres ${total}`);
	characters.textContent = (
		spaces.checked ? textarea.value.replaceAll(/\s/g, "") : textarea.value
	).length;
}

function countWord() {
	// let total = "";
    // if (textarea.value.length == 0) {
    //     total += 0;
    //     words.textContent = "0" + total;
    // }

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
	// console.log(`Mots ${total}`);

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

textarea.addEventListener("input", () => {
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
	textarea.classList.add("error");

	const $img = document.createElement("img");
	$img.setAttribute("src", "assets/info-circle.svg");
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

	countCharacter();
	countWord();
	countSentences();
});
