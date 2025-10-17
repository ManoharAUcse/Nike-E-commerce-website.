document.addEventListener('DOMContentLoaded', () => {
  console.log("Nike Storefront page loaded. Scripts are running.");

  const searchForm = document.querySelector('.search-bar');
  const searchInput = searchForm.querySelector('input[type="search"]');

  if (searchForm) {
    searchForm.addEventListener('submit', (event) => {
      
      event.preventDefault();
      
      const query = searchInput.value.trim(); .

      if (query) {
        
        console.log(`User searched for: "${query}"`);
        
      } else {
       
        console.log("Search form submitted with no query.");
      }
    });
  }

 
  const joinUsButton = document.querySelector('.btn-outline'); // Targets "Join Us"
  const signInButton = document.querySelector('.btn-primary'); // Targets "Sign In"

  if (joinUsButton) {
    joinUsButton.addEventListener('click', (event) => {
      event.preventDefault(); 
      console.log("Action: User clicked 'Join Us'. Opening registration modal...");
        });
  }

  if (signInButton) {
    signInButton.addEventListener('click', (event) => {
      event.preventDefault(); // Prevent the link from navigating.
      console.log("Action: User clicked 'Sign In'. Opening login modal...");
        });
  }

  const findStoreLink = document.querySelector('a[href="/stores"]');
  const helpLink = document.querySelector('a[href="/help"]');

  if (findStoreLink) {
    findStoreLink.addEventListener('click', (event) => {
      event.preventDefault();
      console.log("Navigation: User wants to 'Find a Store'. Redirecting...");
   });
  }

  if (helpLink) {
    helpLink.addEventListener('click', (event) => {
      event.preventDefault();
      console.log("Navigation: User needs 'Help'. Redirecting to help center...");
   });
  }
});
  