// Select the ul using querySelector and the button
const ul = document.querySelector('#itemsList');
const addBtn = document.querySelector('#addBtn');

// Helper function: apply style to a list item based on its 1-based index
function styleListItem(liElement, indexOneBased) {
  // Reset style first (in case it was previously set)
  liElement.style.fontWeight = '';
  liElement.style.fontStyle = '';
  liElement.style.color = '';

  if (indexOneBased % 2 === 1) {
    // odd -> bold & blue
    liElement.style.fontWeight = '700';
    liElement.style.color = 'blue';
    liElement.style.fontStyle = 'normal';
  } else {
    // even -> italic & red
    liElement.style.fontStyle = 'italic';
    liElement.style.color = 'red';
    liElement.style.fontWeight = '400';
  }
}

// Function to style all existing list items (useful on load)
function styleAllListItems() {
  const allLis = ul.getElementsByTagName('li');
  for (let i = 0; i < allLis.length; i++) {
    styleListItem(allLis[i], i + 1); // i+1 for 1-based index
  }
}

// On page load, style the three initial items
styleAllListItems();

// Add click listener to button to append a new li
addBtn.addEventListener('click', () => {
  const newLi = document.createElement('li');
  newLi.textContent = 'New Item';

  // Append new li
  ul.appendChild(newLi);

  // Determine its 1-based sequence number and style it
  const index = ul.getElementsByTagName('li').length; // 1-based
  styleListItem(newLi, index);
});