// const images is a list which contains multiple image elements
const images = [
    { src: "https://imgs.search.brave.com/K8kFSBddKJ7i9668AVTM8QtokKqezEhzunEAZM4_hBI/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9pbWFn/ZXMuc2F5bWVkaWEt/Y29udGVudC5jb20v/LmltYWdlL2NfbGlt/aXQsY3Nfc3JnYixm/bF9wcm9ncmVzc2l2/ZSxxX2F1dG86ZWNv/LHdfNzAwL01UZzFN/alU0TWpBMk16azJO/amc0TURFNS8yMC1n/cmVhdGVzdC1wYWlu/dGluZ3Mtb2YtbW9k/ZXJuLWFydC5qcGc", caption: "La Remontada" },

    { src: "https://imgs.search.brave.com/mGUoccgwXLQkkJFdrh6C6VBNZmsgBjFOlE-bZdaR8Xw/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly93YWxs/cGFwZXJjYXQuY29t/L3cvZnVsbC84L2Iv/NC81NTgyOS0yNjAw/eDE2NTMtZGVza3Rv/cC1oZC1kYy12cy1t/YXJ2ZWwtd2FsbHBh/cGVyLmpwZw", caption: "The Gang" },

    { src: "https://imgs.search.brave.com/inFj_EgSY_zsGwwUA6wn6vFrZnOH0nxOwjwvmcG3aZ8/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly93YWxs/cGFwZXJzLmNvbS9p/bWFnZXMvaGQvYmVh/dXRpZnVsLWFydC1w/aWN0dXJlcy0yODgw/LXgtMTgwMC1ucXUz/bHJjODltajg5ZjNn/LmpwZw", caption: "The Dream" },

    { src: "https://imgs.search.brave.com/tu2FqclMUSbbwzGakEbS07EpT3GeMSabeNDIgCIOFbU/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly93YWxs/cGFwZXJzLmNvbS9p/bWFnZXMvaGQvYmVh/dXRpZnVsLWFydC1w/aWN0dXJlcy0xMDAw/LXgtNTYzLW5tamRv/ZnNtbzEzbnZxOWEu/anBn", caption: "Euphoria" },

    { src: "https://imgs.search.brave.com/koJHSaU0jWtGkOTCsBDuFOEtPOWPZXrUmG6YYvqmhFw/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly93YWxs/cGFwZXJzLmNvbS9p/bWFnZXMvaGQvYmVh/dXRpZnVsLWFydC1w/aWN0dXJlcy12dmxu/ZDJoYWJrN3BmNTA4/LmpwZw", caption: "Fujikowa" }
];

let index = 0; // Initial value of indec is 0

const imgElement = document.getElementById("painting"); // Getting element by id to store image in imgElement
const captionElement = document.getElementById("caption"); // Getting caption by id and store in captionElement

document.getElementById("nextBtn").onclick = () => {
    index = (index + 1) % images.length; // index of image is chosen and incremented until last index if last index is encountered index becomes 0 since n%n=0
    updateImage(); // Updating image
};

document.getElementById("prevBtn").onclick = () => {
    index = (index - 1 + images.length) % images.length; // index of image is decremented until first index,if first index is encountered index becomes 2
    updateImage(); // Updating image
};

function updateImage() {
    imgElement.src = images[index].src; // Updates the source of image 
    captionElement.textContent = images[index].caption; // Updates the caption of image 
}
// The logic behind finding index is cycle or loop logic,i.e 1.index becomes 0 when encounter last index in nxtbtn 2.index becomes 2 when encounter first index prevbtn