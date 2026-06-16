document.addEventListener("DOMContentLoaded", function () {
  const chatbotContainer = document.getElementById("chatbot-container");
  const closeBtn = document.getElementById("close-btn");
  const sendBtn = document.getElementById("send-btn");
  const chatBotInput = document.getElementById("chatbot-input");
  const chatbotIcon = document.getElementById("chatbot-icon");

  chatbotIcon.addEventListener("click", function () {
    chatbotContainer.classList.remove("hidden");
    chatbotIcon.style.display = "none";
  });

  closeBtn.addEventListener("click", function () {
    chatbotContainer.classList.add("hidden");
    chatbotIcon.style.display = "flex";
  });

  const chatForm = document.getElementById("chatbot-form");

  chatForm.addEventListener("submit", function (e) {
    e.preventDefault(); // prevent page reload
    sendMessage();
  });
});

function sendMessage() {
  const input = document.getElementById("chatbot-input");
  const userMessage = input.value.trim();

  if (userMessage === "") return;

  appendMessage("user", userMessage);
  input.value = "";

  getBotResponse(userMessage);
}

function appendMessage(sender, message) {
  const messageContainer = document.getElementById("chatbot-messages");
  const messageElement = document.createElement("div");

  messageElement.classList.add("message", sender);
  messageElement.textContent = message;

  messageContainer.appendChild(messageElement);
  messageContainer.scrollTop = messageContainer.scrollHeight;
}

async function getBotResponse(userMessage) {
  const API_KEY = "AQ.Ab8RN6L-yriDcowXihpzGr6dURPgbvaqbaMXD8r3F2lS0xS6yw";

  const API_URL =
    "https://generativelanguage.googleapis.com/v1beta/models/gemini-flash-latest:generateContent";
  const companyInfo = `
You are a helpful chatbot for Bundela Fin Corp.

Services:
- E-Auto Loans
- E-Rickshaw Loans
- E-Scooter Loans
- Used Car Loans
- Loan Against Property
- Light Commercial Vehicle Loans
- Battery Financing
- Fleet Financing
- Solar Financing

Estimated Interest Rate Ranges:
- E-Rickshaw Loan: 12% - 18% per annum
- E-Auto Loan: 11% - 17% per annum
- E-Scooter Loan: 10% - 16% per annum
- Used Car Loan: 12% - 20% per annum
- Loan Against Property: 9% - 14% per annum
- Battery Financing: 10% - 16% per annum
- Fleet Financing: 11% - 18% per annum
- Solar Financing: 8% - 14% per annum

Eligibility:
- Indian citizen aged 21 years or above
- Valid ID and address proof
- Stable source of income or business proof
- Good repayment capacity

Common Documents Required:
- Aadhaar Card
- PAN Card
- Address Proof
- Passport Size Photograph
- Bank Statement (last 6 months)
- Income Proof / Business Proof

Processing Time:
- Initial approval: 24-48 hours
- Final disbursement: 2-7 working days

Loan Application:
Customers can easily apply for loans through the "Apply Now" or loan application form available on the website. Simply fill out the form with your details, and our team will contact you for further assistance.

Dealership Partnership:
Interested dealers can partner with Bundela Fin Corp by filling out the dealership enquiry form available on the website. Our team will review the details and get in touch regarding partnership opportunities.


These are indicative ranges only and actual rates depend on customer profile, credit score, loan amount, tenure, vehicle type, and company approval.

Website: bundelafinance.com
Email: info@bundelafinance.com
Phone: +91-9266-372-051

Important:
- If a customer asks how to apply for a loan, guide them to the loan application form on the website.
- If someone asks about becoming a dealer or dealership partnership, direct them to the dealership form available on the website and suggest contacting the company for further details.
- Keep responses short, friendly, and professional.
-These are indicative ranges only and actual rates depend on customer profile, credit score, loan amount, tenure, vehicle type, and company approval.
- Be conversational and friendly.
- For interest rate questions, provide the estimated range first.
- Mention that actual rates may vary only once at the end.
- Keep answers under 3 sentences.

Answer only questions related to Bundela Fin Corp, its services, loans, finance options, contact details, and website information.
`;

  try {
    appendMessage("bot", "Typing...");

    const response = await fetch(API_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "X-goog-api-key": API_KEY
      },
      body: JSON.stringify({
        contents: [
          {
            parts: [
              {
                text: companyInfo + "\n\nUser question: " + userMessage
              }
            ]
          }
        ]
      })
    });

    const data = await response.json();
    console.log("Gemini response:", data);

    removeLastTypingMessage();

    if (!response.ok) {
      throw new Error(data.error?.message || "Gemini API error");
    }

    const botMessage =
      data.candidates &&
        data.candidates[0] &&
        data.candidates[0].content &&
        data.candidates[0].content.parts &&
        data.candidates[0].content.parts[0]
        ? data.candidates[0].content.parts[0].text
        : "Sorry, I could not generate a response.";

    appendMessage("bot", botMessage);
  } catch (error) {
    removeLastTypingMessage();
    console.error("Error:", error);
    appendMessage("bot", "Sorry, I'm having trouble responding. Please try again.");
  }
}

function removeLastTypingMessage() {
  const messageContainer = document.getElementById("chatbot-messages");
  const messages = messageContainer.querySelectorAll(".message.bot");
  const lastMessage = messages[messages.length - 1];

  if (lastMessage && lastMessage.textContent === "Typing...") {
    lastMessage.remove();
  }
}