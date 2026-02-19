function change() {
   
    const para = document.querySelector("p");

    
    while (para.firstChild) {
        para.removeChild(para.firstChild);
    }

    
    const em = document.createElement("em");
    em.textContent = "\"If I had nine hours to chop down a tree, I'd spend the first six sharpening my ax.\"";

    
    const br = document.createElement("br");

    
    const strong = document.createElement("strong");
    strong.textContent = "-- Abraham Lincoln";

    
    para.appendChild(em);
    para.appendChild(br);
    para.appendChild(strong);
}