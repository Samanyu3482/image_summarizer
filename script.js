
        // Get references to all the necessary DOM elements
        const fileInput = document.getElementById('file-upload');
        const imagePreview = document.getElementById('image-preview');
        const summarizeBtn = document.getElementById('summarize-btn');
        const summaryOutput = document.getElementById('summary-output');
        const loadingSpinner = document.getElementById('loading-spinner');
        const messageBox = document.getElementById('message-box');

        let imageData = null; // Store the base64 image data

        // Function to show messages in the message box
        function showMessage(text, type = 'error') {
            messageBox.textContent = text;
            messageBox.className = `p-4 rounded-lg text-sm border ${type === 'error' ? 'bg-red-100 text-red-700 border-red-300' : 'bg-green-100 text-green-700 border-green-300'}`;
            messageBox.classList.remove('hidden');
        }

        // Event listener for when a file is selected
        fileInput.addEventListener('change', function(event) {
            const file = event.target.files[0];
            if (!file) return;

            // Check file size (max 10MB)
            if (file.size > 10 * 1024 * 1024) {
                showMessage('File size exceeds 10MB. Please choose a smaller file.');
                fileInput.value = '';
                imagePreview.classList.add('hidden');
                imageData = null;
                return;
            }

            // Hide any previous messages
            messageBox.classList.add('hidden');

            const reader = new FileReader();
            reader.onload = function(e) {
                // Display the image preview
                imagePreview.src = e.target.result;
                imagePreview.classList.remove('hidden');

                // Extract the base64 data part (remove the data:image/... part)
                imageData = e.target.result.split(',')[1];
            };
            reader.readAsDataURL(file);
        });

        // Event listener for the summarize button
        summarizeBtn.addEventListener('click', async function() {
            if (!imageData) {
                showMessage('Please upload an image first.');
                return;
            }

            // Disable button, show loading spinner, and clear previous summary
            summarizeBtn.disabled = true;
            loadingSpinner.classList.remove('hidden');
            summaryOutput.textContent = '';
            messageBox.classList.add('hidden');

            try {
                // Define the API endpoint and key
                const apiKey = "AIzaSyDIJ1Xr8dh5iveR8nCwoqZsKOimAmikTSw";
                const apiUrl = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash-preview-05-20:generateContent?key=${apiKey}`;

                // Create the prompt and image payload
                const payload = {
                    contents: [{
                        parts: [
                            { text: "Briefly and concisely summarize the key elements and subject of this image. Describe what is happening in the image." },
                            {
                                inlineData: {
                                    mimeType: fileInput.files[0].type,
                                    data: imageData
                                }
                            }
                        ]
                    }],
                };

                // Fetch the response from the API with exponential backoff for retries
                let response;
                let attempt = 0;
                const maxAttempts = 5;
                while (attempt < maxAttempts) {
                    try {
                        response = await fetch(apiUrl, {
                            method: 'POST',
                            headers: { 'Content-Type': 'application/json' },
                            body: JSON.stringify(payload)
                        });
                        if (response.ok) {
                            break; // Success, exit the loop
                        } else {
                            throw new Error(`API error: ${response.statusText}`);
                        }
                    } catch (error) {
                        attempt++;
                        if (attempt < maxAttempts) {
                            const delay = Math.pow(2, attempt) * 1000; // Exponential backoff
                            await new Promise(res => setTimeout(res, delay));
                        } else {
                            throw error; // Max retries reached
                        }
                    }
                }

                if (!response.ok) {
                    throw new Error('Failed to get a successful response from the API after multiple retries.');
                }

                const result = await response.json();

                // Process the API response
                if (result.candidates && result.candidates.length > 0 &&
                    result.candidates[0].content && result.candidates[0].content.parts &&
                    result.candidates[0].content.parts.length > 0) {
                    
                    const summary = result.candidates[0].content.parts[0].text;
                    summaryOutput.textContent = summary;
                    showMessage('Summary generated successfully!', 'success');

                } else {
                    // Handle cases where the response structure is unexpected or content is missing
                    summaryOutput.textContent = "Could not generate a summary. The API response was empty or malformed.";
                    showMessage('Failed to generate summary.', 'error');
                }

            } catch (error) {
                console.error('Error during summarization:', error);
                summaryOutput.textContent = "An error occurred while processing the image. Please try again.";
                showMessage('An unexpected error occurred.', 'error');
            } finally {
                // Re-enable button and hide loading spinner
                summarizeBtn.disabled = false;
                loadingSpinner.classList.add('hidden');
            }
        });
 