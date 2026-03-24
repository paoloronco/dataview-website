const items = [
  { name: "Item 1",  category: "Category 1", type: "Type 1", location: "local"  },
  { name: "Item 2",  category: "Category 2", type: "Type 1", location: "local"  },
  { name: "Item 3",  category: "Category 3", type: "Type 2", location: "remote" },
  { name: "Item 4",  category: "Category 4", type: "Type 2", location: "remote" },
  { name: "Item 5",  category: "Category 1", type: "Type 1", location: "local"  },
  { name: "Item 6",  category: "Category 2", type: "Type 1", location: "local"  },
  { name: "Item 7",  category: "Category 3", type: "Type 2", location: "remote" },
  { name: "Item 8",  category: "Category 4", type: "Type 2", location: "remote" },
  { name: "Item 9",  category: "Category 1", type: "Type 1", location: "local"  },
  { name: "Item 10", category: "Category 2", type: "Type 1", location: "local"  },
];

// Active filters
const filters = { category: "all", type: "all", location: "all" };

function getFiltered(){
  const q = document.getElementById('search').value.toLowerCase();
  return items.filter(item =>
    (filters.category === 'all' || item.category === filters.category) &&
    (filters.type     === 'all' || item.type     === filters.type)     &&
    (filters.location === 'all' || item.location === filters.location) &&
    (!q || item.name.toLowerCase().includes(q))
  );
}

function render(){
  const filtered = getFiltered();
  const tbody = document.getElementById('item-list');
  tbody.innerHTML = '';
  filtered.forEach(item => {
    const tr = document.createElement('tr');
    ['name','category','type'].forEach(key => {
      const td = document.createElement('td');
      td.textContent = item[key];
      tr.appendChild(td);
    });
    const tdLoc = document.createElement('td');
    tdLoc.textContent = item.location === 'local' ? 'Local' : 'Remote';
    const badge = document.createElement('span');
    badge.className = 'loc-badge ' + item.location;
    badge.textContent = item.location === 'local' ? 'Local' : 'Remote';
    tdLoc.textContent = '';
    tdLoc.appendChild(badge);
    tr.appendChild(tdLoc);
    tbody.appendChild(tr);
  });
  document.getElementById('count').textContent = `${filtered.length} of ${items.length} items`;
}

// Filter buttons
document.querySelectorAll('.filter-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    const group = btn.dataset.filter;
    filters[group] = btn.dataset.value;
    document.querySelectorAll(`[data-filter="${group}"]`).forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    render();
  });
});

document.getElementById('search').addEventListener('input', render);

render();
