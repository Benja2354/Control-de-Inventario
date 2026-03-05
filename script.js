const inventario = new Map();

const productForm = document.getElementById('product-form');
const notificationContainer = document.getElementById('notification-container');

productForm.addEventListener('submit', (e) => {
    e.preventDefault();

    const code = document.getElementById('prod-code').value.trim();
    const name = document.getElementById('prod-name').value.trim();
    const category = document.getElementById('prod-category').value;
    const qty = parseInt(document.getElementById('prod-qty').value);
    const cost = parseFloat(document.getElementById('prod-cost').value);

    if (qty <= 0 || cost <= 0) {
        showNotification("La cantidad y el costo deben ser mayores a 0", "error");
        return;
    }

    if (inventario.has(code)) {
        showNotification(`Error: El código "${code}" ya está registrado`, "error");
    } else {
       
        inventario.set(code, {
            nombre: name,
            categoria: category,
            cantidad: qty,
            costo: cost
        });

        showNotification("Producto agregado correctamente", "success");
        productForm.reset(); 
        console.log("Estado actual del Inventario (Map):", inventario);
    }
});

function showNotification(message, type) {
    const toast = document.createElement('div');
    toast.className = `notification ${type}`;
    toast.innerText = message;

    notificationContainer.appendChild(toast);

    setTimeout(() => {
        toast.style.opacity = '0';
        setTimeout(() => toast.remove(), 500); 
    }, 3000);
}