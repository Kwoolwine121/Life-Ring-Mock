
function openDonate() {
  document.getElementById('donateModal').style.display = 'block';
}
function closeDonate() {
  document.getElementById('donateModal').style.display = 'none';
}
window.onclick = function(event) {
  var modal = document.getElementById('donateModal');
  if (event.target == modal) {
    modal.style.display = 'none';
  }
}
