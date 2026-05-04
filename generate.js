// PowerPoint Presentation Generator Code

// Color Palette Configuration
const colorPalette = {
    primaryColor: '#3498db',
    secondaryColor: '#2ecc71',
    accentColor: '#e74c3c',
    neutralColor: '#ecf0f1',
};

// Utility Functions
function createSlide(title, content) {
    return {
        title: title,
        content: content,
    };
}

function addSlideToPresentation(presentation, slide) {
    presentation.slides.push(slide);
}

function generateSlideContent(slideNumber) {
    switch (slideNumber) {
        case 1:
            return "Welcome to the Presentation!";
        case 2:
            return "Introduction to the Topic";
        case 3:
            return "The Problem Statement";
        case 4:
            return "Our Solution Approach";
        case 5:
            return "Market Analysis";
        case 6:
            return "Business Model";
        case 7:
            return "Implementation Plan";
        case 8:
            return "Financial Projections";
        case 9:
            return "Team Overview";
        case 10:
            return "Conclusion";
        case 11:
            return "Q&A Session";
        case 12:
            return "Thank You!";
        default:
            return "Invalid Slide";
    }
}

// Main Function to Generate Presentation
function generatePresentation() {
    const presentation = { slides: [] };
    const slideCount = 12;

    for (let i = 1; i <= slideCount; i++) {
        const content = generateSlideContent(i);
        const slide = createSlide(`Slide ${i}`, content);
        addSlideToPresentation(presentation, slide);
    }

    return presentation;
}

// Error Handling
try {
    const ppt = generatePresentation();
    console.log("Presentation generated successfully:", ppt);
} catch (error) {
    console.error("An error occurred while generating the presentation:", error);
}