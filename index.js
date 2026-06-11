const listaHtml = document.getElementById('contenedor-list');
for (let i = 1; i <= 100; i++) {
    const item = document.createElement('li');
    item.textContent = `Numero ${i}`;
    listaHtml.appendChild(item);
    console.log(i);
}
const listaParesHtml = document.getElementById('contenedor-list-pares');
for (let i = 2; i <= 100; i += 2) {
    const item = document.createElement('li');
    item.textContent = `Numero ${i}`;
    listaParesHtml.appendChild(item);
}