function updateTime() {
  const now = new Date();
  document.getElementById('time').textContent =
    now.toLocaleTimeString('en-US', {hour:'2-digit', minute:'2-digit'});
  document.getElementById('date').textContent =
    now.toLocaleDateString('en-US', {weekday:'long', month:'long', day:'numeric'});
}
setInterval(updateTime, 1000);
updateTime();

function doSearch() {
  const q = document.getElementById('search').value;
  if (q.startsWith('http')) window.location.href = q;
  else window.location.href = 'https://google.com/search?q=' + encodeURIComponent(q);
}

document.getElementById('searchBtn').addEventListener('click', doSearch);
document.getElementById('search').addEventListener('keydown', e => {
  if (e.key === 'Enter') doSearch();
});
