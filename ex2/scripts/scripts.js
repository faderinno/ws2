function repeatingText() {
   
    const container = document.getElementById("container");

    
    container.textContent = "";

    // Toistuva teksti
    const text = "This is the repeated line.";

    // Loop 50 
    for (let i = 0; i < 50; i++) {
        const p = document.createElement("p");
        p.textContent = text;
        container.appendChild(p);
    }
}