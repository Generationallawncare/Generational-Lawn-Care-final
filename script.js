document.getElementById('quoteForm').addEventListener('submit', function (e) {
  e.preventDefault();
  alert('Quote request submitted!');
});

function initAutocomplete() {
  var input = document.getElementById('address');
  if (window.google) {
    new google.maps.places.Autocomplete(input);
  }
}

window.onload = initAutocomplete;
