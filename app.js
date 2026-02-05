const characters = document.querySelector("#characters");
const textarea = document.querySelector("textarea");
const words = document.querySelector("#words");
const sentences = document.querySelector("#sentences");
const spaces = document.querySelector("#checkbox1");
const charLimit = document.querySelector("#checkbox2");
const checkboxId = document.querySelector("#checkboxId");
const textform = document.querySelector(".textform");
const $statsp = document.querySelector(".statsp");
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
	calculateLetterStats();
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
	} else {
		textarea.classList.remove("error");
		textform.innerHTML = "";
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
	checkLimit();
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

		if (spaces.checked && letter === " ") continue;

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

	const isPExist = $statsp.querySelector("p");
	const currentLength = (
		spaces.checked ? textarea.value.replaceAll(/\s/g, "") : textarea.value
	).length;

	if (currentLength == 0 && !isPExist) {
		const $p = document.createElement("p");
		$p.textContent =
			"No characters found. Start typing to see letter density.";
		$statsp.appendChild($p);

		const existingStats = $statsp.querySelectorAll(".dataStats");
		existingStats.forEach((stat) => stat.remove());
		const existingDetails = $statsp.querySelector("details");
		if (existingDetails) existingDetails.remove();
	} else {
		if (isPExist) {
			isPExist.remove();
		}

		const existingStats = $statsp.querySelectorAll(".dataStats");
		existingStats.forEach((stat) => stat.remove());

		const existingDetails = $statsp.querySelector("details");
		if (existingDetails) existingDetails.remove();

		for (let i = 0; i < Math.min(5, stats.length); i++) {
			const stat = stats[i];
			const $div = document.createElement("div");
			$div.classList.add("dataStats");
			$div.innerHTML = `
				<p>${stat.letter.toUpperCase()}</p>
				<div class="progressbar">
					<div class="progressbarContent" style="width: ${stat.percentage}%"></div>
				</div>
				<p><span class="quantity">${stat.count}</span> (<span class="percentage">${stat.percentage}</span>%)</p>
			`;
			$statsp.appendChild($div);
		}

		if (stats.length > 5) {
			const $details = document.createElement("details");
			const $summary = document.createElement("summary");
			$details.appendChild($summary);

			const $hiddenDiv = document.createElement("div");
			$hiddenDiv.classList.add("hidden-items");

			for (let i = 5; i < stats.length; i++) {
				const stat = stats[i];
				const $div = document.createElement("div");
				$div.classList.add("dataStats");
				$div.innerHTML = `
					<p>${stat.letter.toUpperCase()}</p>
					<div class="progressbar">
						<div class="progressbarContent" style="width: ${stat.percentage}%"></div>
					</div>
					<p><span class="quantity">${stat.count}</span> (<span class="percentage">${stat.percentage}</span>%)</p>
				`;
				$hiddenDiv.appendChild($div);
			}

			$details.appendChild($hiddenDiv);
			$statsp.appendChild($details);
		}
	}
}

textarea.addEventListener("input", () => {
	checkLimit();
	countCharacter();
	countWord();
	countSentences();
	showStats();
});
document.addEventListener("DOMContentLoaded", () => {
	showStats();
});
