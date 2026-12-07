(function () {
  "use strict";

  const css = `
    #chatbot-widget {
      width: 350px;
      height: 550px;
      border-radius: 20px;
      overflow: hidden;
      border: 1px solid #ccc;
      position: fixed;
      bottom: 155px;
      left: 20px;
      font-family: Arial, sans-serif;
      display: none;
      flex-direction: column;
      box-shadow: 0 4px 10px rgba(0, 0, 0, 0.2);
      opacity: 0;
      transition: opacity 0.3s ease-in-out;
      z-index: 999;
    }
    #chatbot-header {
      background-color: #e63946;
      color: white;
      text-align: center;
      padding: 15px;
      font-size: 18px;
      position: relative;
    }
    #chatbot-header .title {
      margin: 5px 0;
      font-weight: bold;
    }
    #chatbot-header .subtitle {
      font-size: 12px;
    }
    #chatbot-header .close-btn {
      position: absolute;
      top: 10px;
      right: 15px;
      background-color: white;
      border: none;
      color: #e63946;
      font-size: 20px;
      border-radius: 50%;
      cursor: pointer;
      width: 26px;
      height: 26px;
      display: flex;
      align-items: center;
      justify-content: center;
      line-height: 1;
      padding: 0;
    }
    #chatbot-header .close-btn:hover {
      background-color: #ffd6d6;
    }
    #chatbot-messages {
      flex: 1;
      padding: 15px;
      overflow-y: auto;
      background-color: #f9f9f9;
    }
    #chatbot-input-container {
      display: flex;
      border-top: 1px solid #ccc;
      padding: 10px;
      background-color: white;
    }
    #chatbot-input {
      flex: 1;
      border: 1px solid #ccc;
      border-radius: 10px;
      padding: 10px;
      font-size: 14px;
      outline: none;
    }
    #chatbot-send {
      background-color: #e63946;
      color: white;
      border: none;
      padding: 10px 15px;
      margin-left: 10px;
      border-radius: 10px;
      font-size: 14px;
      cursor: pointer;
    }
    #chatbot-send:hover {
      background-color: #d62839;
    }
    #chatbot-footer {
      text-align: center;
      font-size: 10px;
      padding: 5px;
      background-color: #fff;
      color: #777;
    }
    @keyframes boonsbot-bounce {
      0%, 100% { transform: translateY(0); }
      50% { transform: translateY(-10px); }
    }
  `;

  const html = `
    <div id="chatbot-widget">
      <div id="chatbot-header">
        <div class="title">BoonsBot</div>
        <div class="subtitle">Ask Us Anything</div>
        <button class="close-btn" aria-label="Close chat">&times;</button>
      </div>
      <div id="chatbot-messages">
        <div style="text-align: center; margin-top: 20px; color: #777;">Hi, How Can I Assist You!</div>
      </div>
      <div id="chatbot-input-container">
        <input type="text" id="chatbot-input" placeholder="Send a message">
        <button id="chatbot-send">Send</button>
      </div>
      <div id="chatbot-footer">&copy; 2024 Choula Startup Private Limited</div>
    </div>
  `;

  function init() {
    if (document.getElementById("chatbot-widget")) return;

    const style = document.createElement("style");
    style.textContent = css;
    document.head.appendChild(style);

    const container = document.createElement("div");
    container.innerHTML = html;
    document.body.appendChild(container);

    const script = {
      welcome: "⚡Welcome to Frenvi Support! 💬Our friendly BoonsBot are here to assist you😊,\n Select a category from the options below by typing the number:\n1. Account Management\n2. Payment Issues\n3. Using Frenvi\n4. Boons Management\n5. Technical Support\n6. Security\n7. Feedback and Support\n8. Enquire Now | Request Call",
      categories: {
        1: {
          title: "Account Management",
          questions: {
            "1.1": "How do I log in to my account?",
            "1.2": "What should I do if I do not receive an OTP during login?",
            "1.3": "How can I update my profile information?"
          },
          answers: {
            "1.1": "To log in, enter your registered mobile number. You’ll receive an OTP. Enter the OTP to access your account.",
            "1.2": "Ensure your phone has a stable network connection and that your mobile number is correct. If the problem continues, restart your phone or use a different network.",
            "1.3": "Go to Account Settings in the app and select the details you want to update, such as your name or profile picture."
          }
        },
        2: {
          title: "Payment Issues",
          questions: {
            "2.1": "How do I check my payment history?",
            "2.2": "What should I do if I have not received a payment?",
            "2.3": "Can I change my payment method?"
          },
          answers: {
            "2.1": "To view your payment history, go to the Payments section in the app. All completed and pending transactions will be listed there.",
            "2.2": "Ensure your bank details are correctly linked. If everything is correct and you still haven’t received the payment, contact support via the Report an Issue section.",
            "2.3": "Yes, go to Payment Settings in the app to add or change your preferred payment method."
          }
        },
        3: {
          title: "Using Frenvi",
          questions: {
            "3.1": "How do I post a task?",
            "3.2": "What is the Instant Payout feature?",
            "3.3": "How can I search for jobs?"
          },
          answers: {
            "3.1": "To post a task, go to the Tasks section, click on 'Post Task,' fill in the details, and submit.",
            "3.2": "The Instant Payout feature allows you to withdraw earnings immediately after task completion.",
            "3.3": "Use the 'Search Jobs' feature in the app to filter and find jobs matching your preferences."
          }
        },
        4: {
          title: "Boons Management",
          questions: {
            "4.1": "What are boons in Frenvi?",
            "4.2": "How can I redeem boons?",
            "4.3": "Where can I view my boon balance?"
          },
          answers: {
            "4.1": "Boons are reward points earned for completing tasks and activities in the app.",
            "4.2": "Go to the Boons section and select 'Redeem' to use your boons.",
            "4.3": "Your boon balance is visible on the Dashboard under the 'Boons' tab."
          }
        },
        5: {
          title: "Technical Support",
          questions: {
            "5.1": "Why is the app not loading?",
            "5.2": "How do I report a bug?",
            "5.3": "Why am I experiencing app crashes?"
          },
          answers: {
            "5.1": "Ensure you have a stable internet connection and that the app is updated to the latest version.",
            "5.2": "Go to Help and Support, select Report a Problem, and describe the issue you are facing.",
            "5.3": "Clear the app cache or reinstall the app if crashes persist."
          }
        },
        6: {
          title: "Security",
          questions: {
            "6.1": "How secure is my data on Frenvi?",
            "6.2": "What should I do if I suspect unauthorized access?",
            "6.3": "How do I enable two-factor authentication?"
          },
          answers: {
            "6.1": "Frenvi uses industry-standard encryption to secure your data.",
            "6.2": "Immediately change your password and contact support.",
            "6.3": "Go to Account Settings and enable Two-Factor Authentication under Security Settings."
          }
        },
        7: {
          title: "Feedback and Support",
          questions: {
            "7.1": "How can I provide feedback?",
            "7.2": "Where can I view FAQs?",
            "7.3": "How do I contact customer support?"
          },
          answers: {
            "7.1": "Use the 'Feedback' option in the app to submit your suggestions.",
            "7.2": "FAQs are available under the Help section in the app.",
            "7.3": "You can contact support through the app’s 'Chat with us' section."
          }
        },
        8: {
          title: "Enquire Now | Request Call",
          questions: {
            "8.1": "How can I request a callback?",
            "8.2": "What is the response time for enquiries?",
            "8.3": "How do I track my enquiry status?"
          },
          answers: {
            "8.1": "Use the 'Chat with us' option in the Support Section to schedule a callback.",
            "8.2": "Our support team typically responds within 24 hours.",
            "8.3": "Track your enquiry status under the 'My Enquiries' section in the app."
          }
        }
      }
    };

    const widget = document.getElementById("chatbot-widget");
    const chatbotMessages = document.getElementById("chatbot-messages");
    const chatbotInput = document.getElementById("chatbot-input");
    const chatbotSend = document.getElementById("chatbot-send");

    let currentCategory = null;

    function addMessage(text, sender = "bot") {
      const messageDiv = document.createElement("div");
      messageDiv.style.marginBottom = "10px";
      messageDiv.style.textAlign = sender === "bot" ? "left" : "right";
      messageDiv.innerHTML = `<div style="display: inline-block; background-color: ${sender === "bot" ? "#f1f1f1" : "red"}; color: black; padding: 10px; border-radius: 10px; max-width: 70%;">${text.replace(/\n/g, "<br>")}</div>`;
      chatbotMessages.appendChild(messageDiv);
      chatbotMessages.scrollTop = chatbotMessages.scrollHeight;
    }

    function handleMessage() {
      const userMessage = chatbotInput.value.trim();
      if (!userMessage) return;

      addMessage(userMessage, "user");
      chatbotInput.value = "";

      if (!currentCategory) {
        if (script.categories[userMessage]) {
          currentCategory = script.categories[userMessage];
          const questionList = Object.keys(currentCategory.questions)
            .map((key) => `${key}. ${currentCategory.questions[key]}`)
            .join("\n");
          addMessage(`You've selected ${currentCategory.title}. Here are the top questions:\n${questionList}\nType the sub-question number (e.g., 1.1).\nTo go back, type 'exit'.`);
        } else {
          addMessage("Please select a valid category by typing a number from 1 to 8.");
        }
      } else {
        if (userMessage.toLowerCase() === "exit") {
          currentCategory = null;
          addMessage(script.welcome);
        } else if (currentCategory.answers[userMessage]) {
          addMessage(currentCategory.answers[userMessage]);
        } else {
          addMessage("Please select a valid sub-question number or type 'exit' to go back.");
        }
      }
    }

    chatbotSend.addEventListener("click", handleMessage);
    chatbotInput.addEventListener("keydown", (e) => {
      if (e.key === "Enter") handleMessage();
    });
    document.querySelector(".close-btn").addEventListener("click", function () {
      widget.style.opacity = 0;
      setTimeout(() => { widget.style.display = "none"; }, 300);
    });

    addMessage(script.welcome);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
