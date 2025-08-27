function buyProduct(name, price) {
    const phone = "5599999999999"; // Substitua pelo seu número com DDD
    const message = `Olá! Tenho interesse no produto: ${name} (R$ ${price.toFixed(2)})`;
    const url = `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
    window.open(url, "_blank");
}
