 /**
         * Uses async/await to fetch the user list
         * and parses the specific JSON structure provided.
         */
        async function loadUsers() {
            const container = document.getElementById('user-container');
            const API_URL = 'https://jsonplaceholder.typicode.com/users';

            try {
                // Fetching the data asynchronously
                const response = await fetch(API_URL);
                
                if (!response.ok) {
                    throw new Error(`Connection failed: ${response.status}`);
                }

                const users = await response.json();

                // Build the UI
                container.innerHTML = users.map(user => `
                    <div class="user-card">
                        <h3>${user.name}</h3>
                        <div class="info-row">
                            <span class="label">Email</span>
                            <span>${user.email.toLowerCase()}</span>
                        </div>
                        <div class="info-row">
                            <span class="label">City</span>
                            <span>${user.address.city}</span>
                        </div>
                    </div>
                `).join('');

            } catch (err) {
                container.innerHTML = `
                    <div class="error-box">
                        <strong>Fetch Error:</strong> ${err.message}
                    </div>
                `;
            }
        }

        // Run the function
        loadUsers();