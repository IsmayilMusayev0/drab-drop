document.addEventListener('DOMContentLoaded', () => {
    const items = document.querySelectorAll('.item');
    const boxes = document.querySelectorAll('.box');
  
    items.forEach((item, index) => {
      if (!item.id) item.id = 'item-auto-' + index;
      item.setAttribute('draggable', 'true');
  
      item.addEventListener('dragstart', (e) => {
        e.dataTransfer.setData('text/plain', e.target.id);
        e.target.classList.add('dragging');
        setTimeout(() => { e.target.style.visibility = 'hidden'; }, 0);
      });
  
      item.addEventListener('dragend', (e) => {
        e.target.style.visibility = '';
        e.target.classList.remove('dragging');
      });
    });
  
    boxes.forEach(box => {
      box.addEventListener('dragover', (e) => {
        e.preventDefault();
        box.classList.add('over');
      });
  
      box.addEventListener('dragleave', () => {
        box.classList.remove('over');
      });
  
      box.addEventListener('drop', (e) => {
        e.preventDefault();
        box.classList.remove('over');
  
        const id = e.dataTransfer.getData('text/plain');
        let dragged = id ? document.getElementById(id) : null;
        if (!dragged) dragged = document.querySelector('.dragging');
  
        if (!dragged) return;
  
        box.appendChild(dragged);
        dragged.style.visibility = '';
        dragged.classList.remove('dragging');
        sortItems(box);
      });
    });
    function sortItems(box) {
      let items = Array.from(box.querySelectorAll('.item'));
  
      items.sort((a, b) => {
        return parseInt(a.textContent) - parseInt(b.textContent);
      });
  
      items.forEach(item => box.appendChild(item));
    }
  });
  