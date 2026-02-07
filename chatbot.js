// chatbot.js

// Basic chatbot logic
class Chatbot {
    constructor() {
        this.greeting = 'Hello! How can I assist you today?';
        this.farewell = 'Goodbye! Have a great day!';
    }

    respondToGreeting() {
        return this.greeting;
    }

    respondToFarewell() {
        return this.farewell;
    }

    handleUserInput(input) {
        // Simple predefined responses
        const responses = {
            'hi': this.greeting,
            'bye': this.farewell,
        };
        return responses[input.toLowerCase()] || 'I am not sure how to respond to that.';
    }
}

// Export the Chatbot class
module.exports = Chatbot;