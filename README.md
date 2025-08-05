Image Summarizer
This is a mini-project designed to demonstrate the power of multimodal AI models by providing a simple web application that summarizes the content of an uploaded image. It serves as a foundational component that can be easily integrated into larger projects to enhance workflows with image-understanding capabilities.

Features
Image Upload: A user-friendly interface to upload an image file (PNG, JPG, GIF).

AI-Powered Summarization: Uses the Gemini 2.5 Flash API to analyze the image and generate a concise summary of its contents.

Responsive Design: Built with Tailwind CSS to ensure the application looks great and is fully functional on all device sizes.

Loading Indicator: A visual cue to let the user know when the AI is processing the image.

Error Handling: Provides clear messages for common issues such as file size limits or API errors.

Technologies Used
HTML5: For the core structure of the web page.

Tailwind CSS: A utility-first CSS framework for rapid and responsive styling.

JavaScript (ES6+): For handling user interactions, API calls, and dynamic content updates.

Gemini 2.5 Flash API: The core AI model used for the multimodal image analysis and summarization.

How to Run
To get this project running, follow these simple steps:

Save the file: Save the provided code as an HTML file (e.g., index.html).

Add your API Key: Open index.html in a text editor and locate the const apiKey = ""; line. Replace the empty string with your Gemini API key. Without this, the application will not be able to generate summaries.

Open in Browser: Open the index.html file in your web browser. There is no need for a local server.

Upload and Summarize: Click on the "Upload a file" button to select an image from your device, then click "Summarize Image" to see the AI-generated description.

